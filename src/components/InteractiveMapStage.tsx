import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { geoGraticule10, geoMercator, geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import { Topology, GeometryCollection } from 'topojson-specification';
import worldAtlasData from 'world-atlas/countries-50m.json';
import { RotateCcw, ZoomIn, ZoomOut, Compass, Maximize2, ArrowDown } from 'lucide-react';
import { getCountryMeta } from '../data/countriesAr';
import {
  MapConfig,
  getCityMarker,
  getMapCountryDisplayName,
  getMapItemColor,
  resolveCanonicalCountryId,
} from '../data/mapsConfig';
import { splitGermanyFeature } from '../utils/germanySplit';
import {
  CountryFeature,
  LabelInput,
  computeCountryAnchor,
  solveLabelPlacements,
} from '../utils/labelPlacement';

export type LearningMode = 'training' | 'recall';

export interface FocusCountryRequest {
  countryId: string;
  nonce: number;
}

interface InteractiveMapStageProps {
  mapConfig: MapConfig;
  mode: LearningMode;
  onModeChange: (mode: LearningMode) => void;
  requiredIds: string[];
  solvedIds: Set<string>;
  recallRevealedIds: Set<string>;
  selectedCountryId: string | null;
  flashWrongId: string | null;
  focusRequest: FocusCountryRequest | null;
  showDividingLine?: boolean;
  onToggleDividingLine?: () => void;
  onCountryClick: (countryId: string) => void;
  onMarkerClick?: (markerId: string) => void;
}

const SVG_WIDTH = 960;
const SVG_HEIGHT = 600;

export function InteractiveMapStage({
  mapConfig,
  mode,
  onModeChange,
  requiredIds,
  solvedIds,
  recallRevealedIds,
  selectedCountryId,
  flashWrongId,
  focusRequest,
  showDividingLine = false,
  onToggleDividingLine,
  onCountryClick,
  onMarkerClick,
}: InteractiveMapStageProps) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [hoveredCanonicalId, setHoveredCanonicalId] = useState<string | null>(null);
  const [hoveredMarkerId, setHoveredMarkerId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const zoomRef = useRef(zoom);
  const panRef = useRef(pan);
  zoomRef.current = zoom;
  panRef.current = pan;

  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startY: number;
    origPanX: number;
    origPanY: number;
    moved: boolean;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    origPanX: 0,
    origPanY: 0,
    moved: false,
  });

  const pinchStateRef = useRef<{
    active: boolean;
    startDist: number;
    startZoom: number;
    startPanX: number;
    startPanY: number;
    startMidSvgX: number;
    startMidSvgY: number;
  }>({
    active: false,
    startDist: 0,
    startZoom: 1,
    startPanX: 0,
    startPanY: 0,
    startMidSvgX: SVG_WIDTH / 2,
    startMidSvgY: SVG_HEIGHT / 2,
  });

  // Reset zoom/pan when map changes
  const prevMapIdRef = useRef(mapConfig.id);
  useEffect(() => {
    if (prevMapIdRef.current !== mapConfig.id) {
      prevMapIdRef.current = mapConfig.id;
      setZoom(1);
      setPan({ x: 0, y: 0 });
      setHoveredCanonicalId(null);
      setHoveredMarkerId(null);
    }
  }, [mapConfig.id]);

  // Reset zoom/pan when entering Training mode so student sees the full map clearly
  const prevModeRef = useRef(mode);
  useEffect(() => {
    if (prevModeRef.current !== mode) {
      prevModeRef.current = mode;
      if (mode === 'training') {
        setZoom(1);
        setPan({ x: 0, y: 0 });
      }
    }
  }, [mode]);

  // Extract GeoJSON features once from bundled world-atlas TopoJSON
  const allCountries = useMemo<CountryFeature[]>(() => {
    const topology = worldAtlasData as unknown as Topology<{
      countries: GeometryCollection<{ name: string }>;
    }>;
    const fc = feature(topology, topology.objects.countries);
    return (fc.features as unknown as CountryFeature[]).filter(
      (f) => f.properties && f.properties.name && f.properties.name !== 'Antarctica'
    );
  }, []);

  // Build geographic projection for the active map
  const { projection, pathGenerator, graticulePath } = useMemo(() => {
    const proj =
      mapConfig.projectionType === 'naturalEarth1'
        ? geoNaturalEarth1()
        : geoMercator();

    proj
      .center(mapConfig.center)
      .scale(mapConfig.scale)
      .translate([SVG_WIDTH / 2, SVG_HEIGHT / 2]);

    const pg = geoPath(proj);
    const grat = pg(geoGraticule10()) || '';
    return { projection: proj, pathGenerator: pg, graticulePath: grat };
  }, [mapConfig]);

  // Precompute SVG paths and canonical IDs for all countries (with historical Germany split when enabled)
  const countryPaths = useMemo(() => {
    const expandedFeatures = mapConfig.splitGermany
      ? allCountries.flatMap((f) =>
          f.properties.name === 'Germany' ? splitGermanyFeature(f) : [f]
        )
      : allCountries;

    return expandedFeatures.map((f) => {
      const rawId = f.properties.name;
      const canonicalId = resolveCanonicalCountryId(mapConfig, rawId);
      return {
        rawId,
        canonicalId,
        feature: f,
        d: pathGenerator(f) || '',
        meta: getCountryMeta(rawId),
      };
    });
  }, [allCountries, pathGenerator, mapConfig]);

  // Project dividing line (Brandt Line) when configured
  const dividingLineGeo = useMemo(() => {
    if (!mapConfig.dividingLine) return null;
    const d = pathGenerator({
      type: 'Feature',
      properties: {},
      geometry: {
        type: 'LineString',
        coordinates: mapConfig.dividingLine.coordinates,
      },
    });
    const labelPt = projection(mapConfig.dividingLine.labelCoordinates);
    if (!d) return null;
    return {
      d,
      labelAr: mapConfig.dividingLine.labelAr,
      labelX: labelPt?.[0] ?? 420,
      labelY: (labelPt?.[1] ?? 220) - 10,
    };
  }, [mapConfig.dividingLine, pathGenerator, projection]);

  // Project city markers when configured
  const projectedMarkers = useMemo(() => {
    if (!mapConfig.cityMarkers) return [];
    return mapConfig.cityMarkers
      .map((m) => {
        const pt = projection(m.coordinates);
        if (!pt || !Number.isFinite(pt[0]) || !Number.isFinite(pt[1])) return null;
        return {
          ...m,
          x: pt[0],
          y: pt[1],
        };
      })
      .filter((m): m is NonNullable<typeof m> => m !== null);
  }, [mapConfig.cityMarkers, projection]);

  const requiredSet = useMemo(() => new Set(requiredIds), [requiredIds]);
  const requiredIndexMap = useMemo(() => {
    const map = new Map<string, number>();
    requiredIds.forEach((id, idx) => map.set(id, idx));
    return map;
  }, [requiredIds]);

  // Highlight host countries subtly when their city marker is solved/revealed
  const activeCountryColorsFromMarkers = useMemo(() => {
    const map = new Map<string, { fill: string; stroke: string }>();
    if (!mapConfig.cityMarkers) return map;
    for (const marker of mapConfig.cityMarkers) {
      const isSolved = mode === 'training' && solvedIds.has(marker.id);
      const isRevealed = mode === 'recall' && recallRevealedIds.has(marker.id);
      if (isSolved) {
        map.set(marker.countryId, { fill: '#A7F3D0', stroke: '#065F46' });
      } else if (isRevealed && !map.has(marker.countryId)) {
        const idx = requiredIndexMap.get(marker.id) ?? 0;
        const c = getMapItemColor(mapConfig, marker.id, idx);
        map.set(marker.countryId, { fill: c.fill, stroke: c.stroke });
      }
    }
    return map;
  }, [mapConfig, mode, solvedIds, recallRevealedIds, requiredIndexMap]);

  // Determine which countries & city markers should display labels on the map
  const visibleLabelInputs = useMemo<LabelInput[]>(() => {
    const seenCanonical = new Set<string>();
    const inputs: LabelInput[] = [];

    // 1. Country / Composite region labels
    for (const c of countryPaths) {
      const id = c.canonicalId;
      if (seenCanonical.has(id)) continue;

      const composite = mapConfig.compositeRegions?.[id];
      if (composite && c.rawId !== composite.primaryMemberId) {
        continue;
      }

      const isRequired = requiredSet.has(id);
      const isSolved = solvedIds.has(id);
      const isRecallRevealed = recallRevealedIds.has(id);
      const isSelected = selectedCountryId === id;
      const isFlashWrong = flashWrongId === id;

      const shouldShow =
        mode === 'recall' ? isRecallRevealed : isSolved || isFlashWrong;

      if (!shouldShow) continue;

      seenCanonical.add(id);
      inputs.push({
        id,
        feature: c.feature,
        arName: getMapCountryDisplayName(mapConfig, id),
        isRequired,
        isRevealed: isSolved || isRecallRevealed || isFlashWrong,
        isSelected: isSelected || isFlashWrong,
        isSovereign: composite ? true : c.meta.isSovereign,
        priorityBoost: isFlashWrong
          ? 3
          : isSelected
            ? 2
            : isSolved || isRecallRevealed
              ? 1
              : 0,
        anchorOverride: composite?.anchor,
      });
    }

    // 2. City markers (stock exchanges, international orgs)
    if (mapConfig.cityMarkers) {
      for (const m of mapConfig.cityMarkers) {
        const isSolved = solvedIds.has(m.id);
        const isRecallRevealed = recallRevealedIds.has(m.id);
        const isSelected = selectedCountryId === m.id;
        const isFlashWrong = flashWrongId === m.id;

        const shouldShow =
          mode === 'recall' ? isRecallRevealed : isSolved || isFlashWrong;

        if (!shouldShow) continue;

        inputs.push({
          id: m.id,
          feature: {
            type: 'Feature',
            properties: { name: m.id },
            geometry: { type: 'Point', coordinates: m.coordinates },
          },
          arName: m.shortMapLabel,
          isRequired: requiredSet.has(m.id),
          isRevealed: true,
          isSelected: isSelected || isFlashWrong,
          isSovereign: true,
          priorityBoost: isFlashWrong ? 4 : isSelected ? 3 : 2,
          anchorOverride: m.coordinates,
        });
      }
    }

    return inputs;
  }, [
    countryPaths,
    mapConfig,
    requiredSet,
    solvedIds,
    recallRevealedIds,
    selectedCountryId,
    flashWrongId,
    mode,
  ]);

  // Solve non-overlapping label positions dynamically in screen space
  const placedLabels = useMemo(() => {
    if (visibleLabelInputs.length === 0) return [];
    return solveLabelPlacements({
      items: visibleLabelInputs,
      projection,
      pathGenerator,
      svgWidth: SVG_WIDTH,
      svgHeight: SVG_HEIGHT,
      zoom,
      panX: pan.x,
      panY: pan.y,
      isWorldScale: Boolean(mapConfig.isWorldScale),
    });
  }, [
    visibleLabelInputs,
    projection,
    pathGenerator,
    zoom,
    pan.x,
    pan.y,
    mapConfig.isWorldScale,
  ]);

  const clampPan = useCallback((x: number, y: number, k: number) => {
    if (k <= 1) {
      return { x: 0, y: 0 };
    }
    const maxOffsetX = SVG_WIDTH * (k - 1) + 180;
    const maxOffsetY = SVG_HEIGHT * (k - 1) + 140;
    return {
      x: Math.min(180, Math.max(-maxOffsetX, x)),
      y: Math.min(140, Math.max(-maxOffsetY, y)),
    };
  }, []);

  const applyZoom = useCallback(
    (nextZoomRaw: number, focalX = SVG_WIDTH / 2, focalY = SVG_HEIGHT / 2) => {
      const currentZoom = zoomRef.current;
      const currentPan = panRef.current;
      const nextZoom = Math.min(6, Math.max(1, Number(nextZoomRaw.toFixed(2))));
      if (nextZoom === currentZoom) return;

      if (nextZoom === 1) {
        setZoom(1);
        setPan({ x: 0, y: 0 });
        return;
      }

      const scaleRatio = nextZoom / currentZoom;
      const nextPanX = focalX - (focalX - currentPan.x) * scaleRatio;
      const nextPanY = focalY - (focalY - currentPan.y) * scaleRatio;
      setZoom(nextZoom);
      setPan(clampPan(nextPanX, nextPanY, nextZoom));
    },
    [clampPan]
  );

  // Gently zoom in on a requested country or city marker in Recall mode
  useEffect(() => {
    if (!focusRequest) return;

    const marker = getCityMarker(mapConfig, focusRequest.countryId);
    if (marker) {
      const pt = projection(marker.coordinates);
      if (!pt || !Number.isFinite(pt[0]) || !Number.isFinite(pt[1])) return;
      const targetZoom = 2.6;
      const nextPanX = SVG_WIDTH / 2 - pt[0] * targetZoom;
      const nextPanY = SVG_HEIGHT / 2 - pt[1] * targetZoom;
      setZoom(targetZoom);
      setPan(clampPan(nextPanX, nextPanY, targetZoom));
      return;
    }

    const composite = mapConfig.compositeRegions?.[focusRequest.countryId];
    const targetRawId = composite?.primaryMemberId ?? focusRequest.countryId;
    const target = countryPaths.find((c) => c.rawId === targetRawId);
    if (!target) return;

    let anchor: [number, number] | null = null;
    if (composite?.anchor) {
      const projected = projection(composite.anchor);
      if (projected && Number.isFinite(projected[0]) && Number.isFinite(projected[1])) {
        anchor = [projected[0], projected[1]];
      }
    }
    if (!anchor) {
      anchor = computeCountryAnchor(target.feature, projection, pathGenerator);
    }
    if (!anchor) return;

    const area = composite
      ? countryPaths
          .filter((c) => c.canonicalId === focusRequest.countryId)
          .reduce((sum, c) => sum + (pathGenerator.area(c.feature) || 0), 0)
      : pathGenerator.area(target.feature) || 500;

    const targetZoom = area < 260 ? 2.8 : area < 1500 ? 2.2 : 1.8;
    const nextPanX = SVG_WIDTH / 2 - anchor[0] * targetZoom;
    const nextPanY = SVG_HEIGHT / 2 - anchor[1] * targetZoom;

    setZoom(targetZoom);
    setPan(clampPan(nextPanX, nextPanY, targetZoom));
  }, [focusRequest, countryPaths, mapConfig, projection, pathGenerator, clampPan]);

  const handleResetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  // Native non-passive wheel & two-finger pinch listeners for smooth desktop and touch zooming
  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const getTouchMetrics = (t1: Touch, t2: Touch) => {
      const rect = svgEl.getBoundingClientRect();
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      const midClientX = (t1.clientX + t2.clientX) / 2;
      const midClientY = (t1.clientY + t2.clientY) / 2;
      const midSvgX = ((midClientX - rect.left) / (rect.width || 1)) * SVG_WIDTH;
      const midSvgY = ((midClientY - rect.top) / (rect.height || 1)) * SVG_HEIGHT;
      return { dist, midSvgX, midSvgY };
    };

    const onNativeWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = svgEl.getBoundingClientRect();
      const focalX = ((e.clientX - rect.left) / rect.width) * SVG_WIDTH;
      const focalY = ((e.clientY - rect.top) / rect.height) * SVG_HEIGHT;
      const factor = e.deltaY < 0 ? 1.25 : 0.8;
      applyZoom(zoomRef.current * factor, focalX, focalY);
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        e.preventDefault();
        dragStateRef.current.active = false;
        dragStateRef.current.pointerId = null;
        dragStateRef.current.moved = true;

        const { dist, midSvgX, midSvgY } = getTouchMetrics(e.touches[0], e.touches[1]);
        pinchStateRef.current = {
          active: true,
          startDist: Math.max(dist, 1),
          startZoom: zoomRef.current,
          startPanX: panRef.current.x,
          startPanY: panRef.current.y,
          startMidSvgX: midSvgX,
          startMidSvgY: midSvgY,
        };
        setIsDragging(true);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2 && pinchStateRef.current.active) {
        e.preventDefault();
        const { dist, midSvgX, midSvgY } = getTouchMetrics(e.touches[0], e.touches[1]);
        const ps = pinchStateRef.current;
        const nextZoom = Math.min(
          6,
          Math.max(1, Number((ps.startZoom * (dist / ps.startDist)).toFixed(2)))
        );

        if (nextZoom <= 1) {
          setZoom(1);
          setPan({ x: 0, y: 0 });
          return;
        }

        const mapX = (ps.startMidSvgX - ps.startPanX) / ps.startZoom;
        const mapY = (ps.startMidSvgY - ps.startPanY) / ps.startZoom;
        const nextPanX = midSvgX - mapX * nextZoom;
        const nextPanY = midSvgY - mapY * nextZoom;
        setZoom(nextZoom);
        setPan(clampPan(nextPanX, nextPanY, nextZoom));
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (pinchStateRef.current.active && e.touches.length < 2) {
        pinchStateRef.current.active = false;
        setIsDragging(false);
        if (e.touches.length === 0) {
          setTimeout(() => {
            dragStateRef.current.moved = false;
          }, 0);
        }
      }
    };

    svgEl.addEventListener('wheel', onNativeWheel, { passive: false });
    svgEl.addEventListener('touchstart', onTouchStart, { passive: false });
    svgEl.addEventListener('touchmove', onTouchMove, { passive: false });
    svgEl.addEventListener('touchend', onTouchEnd);
    svgEl.addEventListener('touchcancel', onTouchEnd);

    return () => {
      svgEl.removeEventListener('wheel', onNativeWheel);
      svgEl.removeEventListener('touchstart', onTouchStart);
      svgEl.removeEventListener('touchmove', onTouchMove);
      svgEl.removeEventListener('touchend', onTouchEnd);
      svgEl.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [applyZoom, clampPan]);

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.button !== 0 || zoomRef.current <= 1 || pinchStateRef.current.active) return;
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      origPanX: panRef.current.x,
      origPanY: panRef.current.y,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (
      !dragStateRef.current.active ||
      pinchStateRef.current.active ||
      dragStateRef.current.pointerId !== e.pointerId
    ) {
      return;
    }
    const dx = e.clientX - dragStateRef.current.startX;
    const dy = e.clientY - dragStateRef.current.startY;
    if (!dragStateRef.current.moved && Math.hypot(dx, dy) > 5) {
      dragStateRef.current.moved = true;
      setIsDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unavailable
      }
    }
    if (dragStateRef.current.moved) {
      const svg = svgRef.current;
      const scaleX = svg ? SVG_WIDTH / svg.getBoundingClientRect().width : 1;
      const scaleY = svg ? SVG_HEIGHT / svg.getBoundingClientRect().height : 1;
      setPan(
        clampPan(
          dragStateRef.current.origPanX + dx * scaleX,
          dragStateRef.current.origPanY + dy * scaleY,
          zoomRef.current
        )
      );
    }
  };

  const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    if (
      dragStateRef.current.pointerId !== null &&
      dragStateRef.current.pointerId !== e.pointerId
    ) {
      return;
    }
    if (dragStateRef.current.moved && dragStateRef.current.pointerId !== null) {
      try {
        if (e.currentTarget.hasPointerCapture(dragStateRef.current.pointerId)) {
          e.currentTarget.releasePointerCapture(dragStateRef.current.pointerId);
        }
      } catch {
        // Ignore release errors
      }
    }
    dragStateRef.current.active = false;
    dragStateRef.current.pointerId = null;
    if (!pinchStateRef.current.active) {
      setTimeout(() => {
        dragStateRef.current.moved = false;
        setIsDragging(false);
      }, 0);
    }
  };

  const handleCountryActivate = (canonicalId: string) => {
    if (dragStateRef.current.moved) return;
    onCountryClick(canonicalId);
  };

  const handleMarkerActivate = (e: React.MouseEvent, markerId: string) => {
    e.stopPropagation();
    if (dragStateRef.current.moved) return;
    if (onMarkerClick) {
      onMarkerClick(markerId);
    } else {
      onCountryClick(markerId);
    }
  };

  // Safe hover text (never leaks unattempted answers in silent Training mode!)
  const hoverStatusText = useMemo(() => {
    if (hoveredMarkerId) {
      const isVisible =
        (mode === 'recall' && recallRevealedIds.has(hoveredMarkerId)) ||
        (mode === 'training' &&
          (solvedIds.has(hoveredMarkerId) || flashWrongId === hoveredMarkerId));
      if (isVisible) {
        const m = getCityMarker(mapConfig, hoveredMarkerId);
        return m ? `${m.labelAr} (${m.cityAr})` : '';
      }
      return mode === 'recall'
        ? 'اضغط على النقطة لإظهار الموقع'
        : 'اضغط لتعيين هذا الموقع';
    }

    if (!hoveredCanonicalId) return null;
    const isLabelVisible =
      (mode === 'recall' && recallRevealedIds.has(hoveredCanonicalId)) ||
      (mode === 'training' &&
        (solvedIds.has(hoveredCanonicalId) || flashWrongId === hoveredCanonicalId));

    if (isLabelVisible) {
      return getMapCountryDisplayName(mapConfig, hoveredCanonicalId);
    }
    return mode === 'recall'
      ? 'اضغط على الدولة لإظهار اسمها'
      : 'اضغط لتعيين هذه الدولة';
  }, [
    hoveredMarkerId,
    hoveredCanonicalId,
    mode,
    recallRevealedIds,
    solvedIds,
    flashWrongId,
    mapConfig,
  ]);

  const strokeWidthBase = 1.0 / Math.pow(zoom, 0.72);
  const isViewZoomed = zoom > 1 || pan.x !== 0 || pan.y !== 0;

  const handleJumpToDeck = () => {
    const el = document.getElementById('exercise-deck');
    if (!el) return;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <section
      id="map-stage"
      aria-label="منصة الخريطة التفاعلية"
      className="scroll-mt-3 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col shadow-xs"
    >
      {/* Workspace Toolbar */}
      <div className="px-4 py-3 border-b border-slate-200 bg-slate-50/90 flex flex-wrap items-center justify-between gap-3">
        {/* Mode Switcher: Recall first, then Training */}
        <div
          role="tablist"
          aria-label="وضع التعلم"
          className="inline-flex items-center p-1 bg-slate-200/80 rounded-lg"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'recall'}
            onClick={() => onModeChange('recall')}
            className={`px-3.5 py-1.5 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
              mode === 'recall'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            وضع الاستذكار
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'training'}
            onClick={() => onModeChange('training')}
            className={`px-3.5 py-1.5 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
              mode === 'training'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            وضع التدريب
          </button>
        </div>

        {/* Dividing Line Toggle (only on maps with Brandt Line) + Zoom Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          {mapConfig.dividingLine && onToggleDividingLine && (
            <button
              type="button"
              onClick={onToggleDividingLine}
              aria-pressed={showDividingLine}
              className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                showDividingLine
                  ? 'bg-red-50 text-red-700 border-red-300'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <span
                className="w-4 border-t-2 border-dashed border-red-600 inline-block"
                aria-hidden="true"
              />
              <span>{showDividingLine ? 'إخفاء الخط الفاصل' : 'إظهار الخط الفاصل'}</span>
            </button>
          )}

          {isViewZoomed && (
            <button
              type="button"
              onClick={handleResetView}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>عرض كامل الخريطة</span>
            </button>
          )}

          <div
            className="inline-flex items-center bg-white border border-slate-200 rounded-lg p-0.5"
            aria-label="أدوات التكبير والتصغير"
          >
            <button
              type="button"
              onClick={() => applyZoom(zoom * 1.35)}
              disabled={zoom >= 6}
              title="تكبير الخريطة"
              aria-label="تكبير الخريطة"
              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md disabled:opacity-40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <span className="px-2 text-xs font-medium text-slate-600 tabular-nums select-none">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => applyZoom(zoom / 1.35)}
              disabled={zoom <= 1}
              title="تصغير الخريطة"
              aria-label="تصغير الخريطة"
              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md disabled:opacity-40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleResetView}
              disabled={!isViewZoomed}
              title="إعادة ضبط العرض"
              aria-label="إعادة ضبط العرض"
              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md disabled:opacity-40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Cartographic SVG Canvas */}
      <div className="relative bg-[#DFEEFA] select-none overflow-hidden">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`w-full h-auto block max-h-[680px] ${
            zoom > 1 ? 'touch-none' : 'touch-pan-y'
          } ${
            isDragging ? 'cursor-grabbing' : zoom > 1 ? 'cursor-grab' : 'cursor-pointer'
          }`}
          role="img"
          aria-label={mapConfig.title}
        >
          <g
            transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}
            style={{
              transition: isDragging
                ? 'none'
                : 'transform 350ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Geographic Graticule */}
            <path
              d={graticulePath}
              fill="none"
              stroke="#C2DCF2"
              strokeWidth={0.5 / zoom}
            />

            {/* Country Polygons: Silent colorless landmass with sharp borders; vibrant only when revealed/solved/selected */}
            <g>
              {countryPaths.map(({ rawId, canonicalId, d }) => {
                if (!d) return null;
                const isHovered = hoveredCanonicalId === canonicalId;
                const isSelected = selectedCountryId === canonicalId;
                const isSolved = mode === 'training' && solvedIds.has(canonicalId);
                const isWrong = mode === 'training' && flashWrongId === canonicalId;
                const isRecallRevealed =
                  mode === 'recall' && recallRevealedIds.has(canonicalId);
                const reqIdx = requiredIndexMap.get(canonicalId);
                const itemColor =
                  reqIdx !== undefined
                    ? getMapItemColor(mapConfig, canonicalId, reqIdx)
                    : null;
                const markerCountryHighlight =
                  activeCountryColorsFromMarkers.get(canonicalId);

                let fill = '#FAF9F5';
                let stroke = '#334155';
                let strokeW = strokeWidthBase;

                if (isWrong) {
                  fill = '#FCA5A5';
                  stroke = '#B91C1C';
                  strokeW = strokeWidthBase * 2.0;
                } else if (isSolved) {
                  fill = itemColor && mapConfig.itemGroups ? itemColor.fill : '#34D399';
                  stroke = itemColor && mapConfig.itemGroups ? itemColor.stroke : '#065F46';
                  strokeW = strokeWidthBase * 1.8;
                } else if (isRecallRevealed && itemColor) {
                  fill = itemColor.fill;
                  stroke = itemColor.stroke;
                  strokeW = isSelected ? strokeWidthBase * 2.2 : strokeWidthBase * 1.7;
                } else if (isRecallRevealed) {
                  fill = '#7DD3FC';
                  stroke = '#0369A1';
                  strokeW = isSelected ? strokeWidthBase * 2.0 : strokeWidthBase * 1.6;
                } else if (markerCountryHighlight) {
                  fill = markerCountryHighlight.fill;
                  stroke = markerCountryHighlight.stroke;
                  strokeW = strokeWidthBase * 1.5;
                } else if (mode === 'recall' && isSelected) {
                  fill = '#FDE047';
                  stroke = '#B45309';
                  strokeW = strokeWidthBase * 2.0;
                } else if (isHovered) {
                  fill = '#EDE9DB';
                  stroke = '#0F172A';
                  strokeW = strokeWidthBase * 1.6;
                }

                return (
                  <path
                    key={rawId}
                    d={d}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={strokeW}
                    strokeLinejoin="round"
                    onMouseEnter={() => setHoveredCanonicalId(canonicalId)}
                    onMouseLeave={() =>
                      setHoveredCanonicalId((prev) =>
                        prev === canonicalId ? null : prev
                      )
                    }
                    onClick={() => handleCountryActivate(canonicalId)}
                    className="transition-colors duration-100"
                  />
                );
              })}
            </g>

            {/* Brandt Dividing Line (الخط الفاصل بين الشمال المتقدم والجنوب المتخلف) */}
            {dividingLineGeo && showDividingLine && (
              <g pointerEvents="none">
                <path
                  d={dividingLineGeo.d}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeOpacity={0.9}
                  strokeWidth={4 / zoom}
                  strokeLinecap="round"
                />
                <path
                  d={dividingLineGeo.d}
                  fill="none"
                  stroke="#DC2626"
                  strokeWidth={2.2 / zoom}
                  strokeDasharray={`${7 / zoom} ${4.5 / zoom}`}
                  strokeLinecap="round"
                />
                <text
                  x={dividingLineGeo.labelX}
                  y={dividingLineGeo.labelY}
                  textAnchor="middle"
                  fill="#B91C1C"
                  fontSize={11.5 / zoom}
                  fontWeight={700}
                  className="map-label-halo-strong select-none"
                >
                  {dividingLineGeo.labelAr}
                </text>
              </g>
            )}

            {/* City / Exchange / Organization Markers */}
            {projectedMarkers.length > 0 && (
              <g>
                {projectedMarkers.map((m) => {
                  const isSolved = mode === 'training' && solvedIds.has(m.id);
                  const isRecallRevealed = mode === 'recall' && recallRevealedIds.has(m.id);
                  const isSelected = selectedCountryId === m.id;
                  const isHovered = hoveredMarkerId === m.id;
                  const reqIdx = requiredIndexMap.get(m.id) ?? 0;
                  const itemColor = getMapItemColor(mapConfig, m.id, reqIdx);

                  const pinFill = isSolved
                    ? '#059669'
                    : isRecallRevealed
                      ? itemColor.swatchBg
                      : isSelected
                        ? '#D97706'
                        : isHovered
                          ? '#2563EB'
                          : '#FFFFFF';
                  const pinStroke = isSolved
                    ? '#064E3B'
                    : isRecallRevealed
                      ? '#FFFFFF'
                      : '#1E293B';

                  return (
                    <g
                      key={m.id}
                      onMouseEnter={() => setHoveredMarkerId(m.id)}
                      onMouseLeave={() =>
                        setHoveredMarkerId((prev) => (prev === m.id ? null : prev))
                      }
                      onClick={(e) => handleMarkerActivate(e, m.id)}
                      className="cursor-pointer"
                    >
                      {/* Generous invisible hit area for effortless clicking */}
                      <circle cx={m.x} cy={m.y} r={10 / zoom} fill="transparent" />
                      <circle
                        cx={m.x}
                        cy={m.y}
                        r={(isSelected || isHovered ? 5.6 : 4.4) / zoom}
                        fill={pinFill}
                        stroke={pinStroke}
                        strokeWidth={1.6 / zoom}
                      />
                    </g>
                  );
                })}
              </g>
            )}

            {/* Anchor Dots & Leader Lines for Revealed / Solved Items */}
            <g pointerEvents="none">
              {placedLabels.map((lbl) => {
                const reqIdx = requiredIndexMap.get(lbl.id);
                const itemColor =
                  reqIdx !== undefined ? getMapItemColor(mapConfig, lbl.id, reqIdx) : null;
                const lineColor =
                  mode === 'recall' && itemColor
                    ? itemColor.stroke
                    : mode === 'training' && solvedIds.has(lbl.id)
                      ? itemColor && mapConfig.itemGroups
                        ? itemColor.stroke
                        : '#065F46'
                      : mode === 'training' && flashWrongId === lbl.id
                        ? '#B91C1C'
                        : '#0369A1';
                return (
                  <g key={`leader-${lbl.id}`}>
                    {lbl.hasLeaderLine && (
                      <line
                        x1={lbl.anchorX}
                        y1={lbl.anchorY}
                        x2={lbl.labelX}
                        y2={lbl.labelY}
                        stroke={lineColor}
                        strokeWidth={1.15 / zoom}
                        strokeOpacity={0.9}
                      />
                    )}
                    <circle
                      cx={lbl.anchorX}
                      cy={lbl.anchorY}
                      r={2.6 / zoom}
                      fill={lineColor}
                      stroke="#FFFFFF"
                      strokeWidth={0.85 / zoom}
                    />
                  </g>
                );
              })}
            </g>

            {/* Non-Overlapping Labels */}
            <g pointerEvents="none">
              {placedLabels.map((lbl) => {
                const reqIdx = requiredIndexMap.get(lbl.id);
                const itemColor =
                  reqIdx !== undefined ? getMapItemColor(mapConfig, lbl.id, reqIdx) : null;
                const fill =
                  mode === 'recall' && itemColor
                    ? itemColor.text
                    : mode === 'training' && solvedIds.has(lbl.id)
                      ? itemColor && mapConfig.itemGroups
                        ? itemColor.text
                        : '#047857'
                      : mode === 'training' && flashWrongId === lbl.id
                        ? '#B91C1C'
                        : '#0369A1';

                return (
                  <text
                    key={`label-${lbl.id}`}
                    x={lbl.labelX}
                    y={lbl.labelY}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={fill}
                    fontSize={lbl.fontSize}
                    fontWeight={700}
                    className="map-label-halo-strong select-none"
                  >
                    {lbl.arName}
                  </text>
                );
              })}
            </g>
          </g>
        </svg>
      </div>

      {/* Minimal Status Footer Bar */}
      <div className="px-4 py-2.5 border-t border-slate-200 bg-white flex items-center justify-between gap-3 text-xs text-slate-600">
        <div className="flex items-center gap-2 min-w-0">
          <Compass className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
          <span className="truncate">
            {placedLabels.length === 0 && !showDividingLine
              ? 'الخريطة في الوضع الصامت'
              : `التسميات الظاهرة: ${placedLabels.length.toLocaleString('en-US')}`}
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {hoverStatusText && (
            <span className="text-slate-700 font-medium hidden sm:inline">
              {hoverStatusText}
            </span>
          )}
          <button
            type="button"
            onClick={handleJumpToDeck}
            className="lg:hidden inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-md hover:bg-blue-100 transition-colors whitespace-nowrap shrink-0"
          >
            <span>{mode === 'recall' ? 'المفتاح' : 'القائمة'}</span>
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
