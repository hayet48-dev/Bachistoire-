import { GeoPath, GeoProjection } from 'd3-geo';
import { Feature, Geometry, MultiPolygon, Polygon } from 'geojson';
import { getCountryMeta } from '../data/countriesAr';

export interface CountryFeature extends Feature<Geometry> {
  id?: string | number;
  properties: {
    name: string;
  };
}

export interface LabelInput {
  id: string;
  feature: CountryFeature;
  arName: string;
  isRequired: boolean;
  isRevealed: boolean;
  isSelected: boolean;
  isSovereign: boolean;
  priorityBoost: number;
  anchorOverride?: [number, number];
}

export interface PlacedLabel {
  id: string;
  arName: string;
  /** Original country anchor in SVG base coordinates */
  anchorX: number;
  anchorY: number;
  /** Resolved label position in SVG base coordinates */
  labelX: number;
  labelY: number;
  /** True if label was displaced enough to warrant a leader line */
  hasLeaderLine: boolean;
  /** Font size in SVG base units */
  fontSize: number;
  /** Visual styling tier */
  tier: 'selected' | 'required' | 'normal';
  /** Bounding width in SVG base units (for optional debug/layout) */
  boxWidth: number;
}

interface ScreenBox {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

function boxesOverlap(a: ScreenBox, b: ScreenBox): number {
  const overlapX = Math.max(0, Math.min(a.maxX, b.maxX) - Math.max(a.minX, b.minX));
  const overlapY = Math.max(0, Math.min(a.maxY, b.maxY) - Math.max(a.minY, b.minY));
  return overlapX * overlapY;
}

/**
 * Extracts the largest polygon of a MultiPolygon so distant islands don't skew centroids.
 */
function getLargestPolygonFeature(feature: CountryFeature): Feature<Polygon> | CountryFeature {
  const geom = feature.geometry;
  if (!geom || geom.type !== 'MultiPolygon') {
    return feature;
  }
  const multi = geom as MultiPolygon;
  let bestPoly = multi.coordinates[0];
  let bestSpan = -1;
  for (const rings of multi.coordinates) {
    const outer = rings[0];
    if (!outer || outer.length === 0) continue;
    let minLon = Infinity;
    let maxLon = -Infinity;
    let minLat = Infinity;
    let maxLat = -Infinity;
    for (const pt of outer) {
      if (pt[0] < minLon) minLon = pt[0];
      if (pt[0] > maxLon) maxLon = pt[0];
      if (pt[1] < minLat) minLat = pt[1];
      if (pt[1] > maxLat) maxLat = pt[1];
    }
    const span = (maxLon - minLon) * (maxLat - minLat) + outer.length * 0.01;
    if (span > bestSpan) {
      bestSpan = span;
      bestPoly = rings;
    }
  }
  return {
    type: 'Feature',
    properties: feature.properties,
    geometry: {
      type: 'Polygon',
      coordinates: bestPoly,
    },
  };
}

export function computeCountryAnchor(
  feature: CountryFeature,
  projection: GeoProjection,
  pathGenerator: GeoPath
): [number, number] | null {
  const meta = getCountryMeta(feature.properties.name);
  if (meta.anchor) {
    const projected = projection(meta.anchor);
    if (projected && Number.isFinite(projected[0]) && Number.isFinite(projected[1])) {
      return [projected[0], projected[1]];
    }
  }
  const mainFeature = getLargestPolygonFeature(feature);
  const centroid = pathGenerator.centroid(mainFeature);
  if (!centroid || !Number.isFinite(centroid[0]) || !Number.isFinite(centroid[1])) {
    return null;
  }
  return [centroid[0], centroid[1]];
}

const MAJOR_TERRITORIES = new Set([
  'Greenland',
  'W. Sahara',
  'Puerto Rico',
  'Falkland Is.',
  'New Caledonia',
  'Somaliland',
  'N. Cyprus',
  'Taiwan',
  'Palestine',
  'Kosovo',
]);

export function solveLabelPlacements(params: {
  items: LabelInput[];
  projection: GeoProjection;
  pathGenerator: GeoPath;
  svgWidth: number;
  svgHeight: number;
  zoom: number;
  panX: number;
  panY: number;
  isWorldScale: boolean;
}): PlacedLabel[] {
  const { items, projection, pathGenerator, svgWidth, svgHeight, zoom, panX, panY, isWorldScale } = params;

  interface CandidateItem {
    item: LabelInput;
    anchorX: number;
    anchorY: number;
    anchorSx: number;
    anchorSy: number;
    areaSvg: number;
    screenFontSize: number;
    screenWidth: number;
    screenHeight: number;
    sortScore: number;
  }

  const candidates: CandidateItem[] = [];

  for (const item of items) {
    const name = item.feature.properties.name;
    if (name === 'Antarctica') continue;
    // Skip tiny uninhabited overseas reefs unless explicitly revealed/selected/required
    if (
      !item.isSovereign &&
      !MAJOR_TERRITORIES.has(name) &&
      !item.isRequired &&
      !item.isRevealed &&
      !item.isSelected
    ) {
      continue;
    }

    let anchor: [number, number] | null = null;
    if (item.anchorOverride) {
      const projected = projection(item.anchorOverride);
      if (projected && Number.isFinite(projected[0]) && Number.isFinite(projected[1])) {
        anchor = [projected[0], projected[1]];
      }
    }
    if (!anchor) {
      anchor = computeCountryAnchor(item.feature, projection, pathGenerator);
    }
    if (!anchor) continue;

    const [anchorX, anchorY] = anchor;
    const anchorSx = anchorX * zoom + panX;
    const anchorSy = anchorY * zoom + panY;

    // Check if country anchor is within the visible canvas (with small margin for border neighbors)
    if (
      anchorSx < -28 ||
      anchorSx > svgWidth + 28 ||
      anchorSy < -20 ||
      anchorSy > svgHeight + 20
    ) {
      continue;
    }

    const areaSvg = pathGenerator.area(item.feature) || 1;
    const areaScreen = areaSvg * zoom * zoom;

    // Adaptive screen font size: slightly larger for major countries, compact for micro-states
    let screenFontSize = 10.5;
    if (item.isSelected) {
      screenFontSize = 12.5;
    } else if (areaScreen > 5500) {
      screenFontSize = 12;
    } else if (areaScreen > 1400) {
      screenFontSize = 11;
    } else if (areaScreen < 220) {
      screenFontSize = 9.5;
    }

    if (isWorldScale && zoom < 1.35 && !item.isSelected && !item.isRequired) {
      screenFontSize = Math.min(screenFontSize, areaScreen > 2000 ? 10.5 : 9);
    }

    // Estimate Arabic text width carefully
    const charWidth = screenFontSize * 0.56;
    const screenWidth = Math.max(26, item.arName.length * charWidth + 8);
    const screenHeight = screenFontSize * 1.4 + 4;

    const sortScore =
      (item.isSelected ? 1_000_000 : 0) +
      (item.priorityBoost * 100_000) +
      (item.isRequired ? 50_000 : 0) +
      (item.isRevealed ? 10_000 : 0) +
      Math.min(9_999, areaScreen);

    candidates.push({
      item,
      anchorX,
      anchorY,
      anchorSx,
      anchorSy,
      areaSvg,
      screenFontSize,
      screenWidth,
      screenHeight,
      sortScore,
    });
  }

  // Sort high-priority and larger countries first so they anchor cleanly inside their borders
  candidates.sort((a, b) => b.sortScore - a.sortScore);

  const placedBoxes: ScreenBox[] = [];
  const results: PlacedLabel[] = [];

  // 16 directions around anchor (cardinals & diagonals)
  const angles: number[] = [];
  for (let i = 0; i < 16; i++) {
    angles.push((i * Math.PI * 2) / 16);
  }
  const radii = isWorldScale ? [16, 28, 42, 56, 72] : [16, 28, 42, 58, 76, 94];

  for (const c of candidates) {
    const halfW = c.screenWidth / 2;
    const halfH = c.screenHeight / 2;

    const makeBox = (cx: number, cy: number): ScreenBox => ({
      minX: cx - halfW,
      maxX: cx + halfW,
      minY: cy - halfH,
      maxY: cy + halfH,
    });

    const totalOverlap = (box: ScreenBox): number => {
      // Penalize going outside viewport
      let penalty = 0;
      if (box.minX < 4) penalty += (4 - box.minX) * 40;
      if (box.maxX > svgWidth - 4) penalty += (box.maxX - (svgWidth - 4)) * 40;
      if (box.minY < 4) penalty += (4 - box.minY) * 40;
      if (box.maxY > svgHeight - 4) penalty += (box.maxY - (svgHeight - 4)) * 40;

      for (const existing of placedBoxes) {
        penalty += boxesOverlap(box, existing);
      }
      return penalty;
    };

    let bestSx = c.anchorSx;
    let bestSy = c.anchorSy;
    let bestBox = makeBox(bestSx, bestSy);
    let bestOverlap = totalOverlap(bestBox);

    if (bestOverlap > 0) {
      outer: for (const r of radii) {
        for (const angle of angles) {
          const candSx = c.anchorSx + Math.cos(angle) * (r + halfW * 0.25);
          const candSy = c.anchorSy + Math.sin(angle) * r;
          const candBox = makeBox(candSx, candSy);
          const ov = totalOverlap(candBox);
          if (ov < bestOverlap) {
            bestOverlap = ov;
            bestSx = candSx;
            bestSy = candSy;
            bestBox = candBox;
            if (ov === 0) break outer;
          }
        }
      }
    }

    // On dense zoomed-out World Map, if a tiny non-required territory still heavily collides
    // (> 45% of its box area), skip only that micro-collision to keep the map legible;
    // zooming in automatically unlocks all micro-labels cleanly.
    const boxArea = c.screenWidth * c.screenHeight;
    const isCritical = c.item.isSelected || c.item.isRequired || c.item.isRevealed;
    if (
      isWorldScale &&
      zoom < 1.5 &&
      !isCritical &&
      bestOverlap > boxArea * 0.45
    ) {
      continue;
    }

    placedBoxes.push(bestBox);

    const labelX = (bestSx - panX) / zoom;
    const labelY = (bestSy - panY) / zoom;
    const screenDist = Math.hypot(bestSx - c.anchorSx, bestSy - c.anchorSy);

    results.push({
      id: c.item.id,
      arName: c.item.arName,
      anchorX: c.anchorX,
      anchorY: c.anchorY,
      labelX,
      labelY,
      hasLeaderLine: screenDist > 15,
      fontSize: c.screenFontSize / zoom,
      tier: c.item.isSelected
        ? 'selected'
        : c.item.isRequired
          ? 'required'
          : 'normal',
      boxWidth: c.screenWidth / zoom,
    });
  }

  return results;
}
