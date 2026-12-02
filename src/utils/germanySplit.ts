import { MultiPolygon, Position } from 'geojson';
import { CountryFeature } from './labelPlacement';

/**
 * Splits the modern `Germany` GeoJSON MultiPolygon from world-atlas/countries-50m.json
 * into historical West Germany (FRG) and East Germany (GDR) along the 1949-1990
 * Inner German Border (Travemünde / Lübeck Bay -> Elbe -> Harz -> Hesse -> Bavaria/Saxony tripoint).
 */
export function splitGermanyFeature(feature: CountryFeature): CountryFeature[] {
  if (
    feature.properties?.name !== 'Germany' ||
    !feature.geometry ||
    feature.geometry.type !== 'MultiPolygon'
  ) {
    return [feature];
  }

  const coords = (feature.geometry as MultiPolygon).coordinates;
  if (coords.length === 0 || !coords[0]?.[0] || coords[0][0].length < 400) {
    return [feature];
  }

  const mainlandRing = coords[0][0];

  // Locate Lübeck Bay (Travemünde ~ [10.856, 54.009]) and Hof tripoint (~ [12.098, 50.312])
  let northIdx = -1;
  let southIdx = -1;
  let bestNorthDist = Infinity;
  let bestSouthDist = Infinity;

  for (let i = 0; i < mainlandRing.length - 1; i++) {
    const [lon, lat] = mainlandRing[i];
    const dNorth = Math.hypot(lon - 10.856, lat - 54.009);
    if (dNorth < bestNorthDist) {
      bestNorthDist = dNorth;
      northIdx = i;
    }
    const dSouth = Math.hypot(lon - 12.098, lat - 50.312);
    if (dSouth < bestSouthDist) {
      bestSouthDist = dSouth;
      southIdx = i;
    }
  }

  if (
    northIdx === -1 ||
    southIdx === -1 ||
    northIdx >= southIdx ||
    bestNorthDist > 0.25 ||
    bestSouthDist > 0.25
  ) {
    return [feature];
  }

  const innerGermanBorder: Position[] = [
    mainlandRing[northIdx],
    [10.78, 53.83],
    [10.68, 53.62],
    [10.75, 53.37],
    [11.58, 53.02],
    [10.95, 52.84],
    [11.02, 52.45],
    [10.58, 51.8],
    [10.22, 51.5],
    [9.92, 51.35],
    [10.2, 50.95],
    [9.88, 50.7],
    [10.05, 50.48],
    [10.42, 50.3],
    [10.88, 50.28],
    [11.35, 50.48],
    [11.82, 50.42],
    mainlandRing[southIdx],
  ];

  const eastMainRing: Position[] = [
    ...mainlandRing.slice(northIdx, southIdx + 1),
    ...innerGermanBorder.slice(1, -1).reverse(),
    mainlandRing[northIdx],
  ];

  const westMainRing: Position[] = [
    ...mainlandRing.slice(southIdx, mainlandRing.length - 1),
    ...mainlandRing.slice(0, northIdx + 1),
    ...innerGermanBorder.slice(1, -1),
    mainlandRing[southIdx],
  ];

  const westPolygons: Position[][][] = [[westMainRing]];
  const eastPolygons: Position[][][] = [[eastMainRing]];

  // Assign German islands (Rügen, Usedom -> East; Fehmarn, North Frisian -> West)
  for (let pIdx = 1; pIdx < coords.length; pIdx++) {
    const island = coords[pIdx];
    const outer = island[0];
    if (!outer || outer.length === 0) continue;
    const avgLon = outer.reduce((sum, pt) => sum + pt[0], 0) / outer.length;
    if (avgLon > 12.2) {
      eastPolygons.push(island);
    } else {
      westPolygons.push(island);
    }
  }

  const westFeature: CountryFeature = {
    type: 'Feature',
    id: 'West Germany',
    properties: { name: 'West Germany' },
    geometry: {
      type: 'MultiPolygon',
      coordinates: westPolygons,
    },
  };

  const eastFeature: CountryFeature = {
    type: 'Feature',
    id: 'East Germany',
    properties: { name: 'East Germany' },
    geometry: {
      type: 'MultiPolygon',
      coordinates: eastPolygons,
    },
  };

  return [westFeature, eastFeature];
}
