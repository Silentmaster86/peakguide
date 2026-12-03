export const JOURNEY_TRAIL_SLUG = 'rysy-palenica-czerwony-wejscie';
export const JOURNEY_PEAK_SLUG = 'rysy';

// Reviewed ascents whose endpoints are the named summits.
const summits = [
  [JOURNEY_PEAK_SLUG, JOURNEY_TRAIL_SLUG],
  ['snieznica', 'snieznica-gruszowiec-wejscie'],
  ['leskowiec', 'leskowiec-rzyki-mydlarze-wejscie'],
  ['sokolica', 'sokolica-przeprawa-dunajec-wejscie'],
];

export function chooseJourney(trails, draw) {
  const available = summits.map(([peak, slug]) =>
    trails.find(trail => trail.peak_slug === peak && trail.slug === slug)).filter(Boolean);
  return available[Math.floor(draw * available.length)] ?? null;
}

// `at` is the share of the route distance in the reviewed Rysy profile
// (Morskie Oko ≈ 7.3 km, Czarny Staw ≈ 9.4 km of 12.16 km).
export const CHECKPOINTS = [
  { id: 'start', at: 0, elevation: null },
  { id: 'morskieOko', at: 0.6, elevation: 1395 },
  { id: 'czarnyStaw', at: 0.776, elevation: 1583 },
  { id: 'rysy', at: 1, elevation: 2499 },
];

export const SUMMIT_AT = 0.99;

export function progressFor(rect, viewportHeight, compact = false) {
  if (!rect) return 0;
  // A compact card completes its climb as it moves into the upper viewport.
  if (compact && viewportHeight > 0) return Math.min(1, Math.max(0, (0.85 - rect.top / viewportHeight) / 0.7));
  const span = rect.height - viewportHeight;
  if (span <= 0) return rect.top <= 0 ? 1 : 0;
  return Math.min(1, Math.max(0, -rect.top / span));
}

export function isReached(checkpoint, progress) {
  return progress + 1e-6 >= checkpoint.at;
}

export function profileElevationAt(profile, progress) {
  if (!profile || !Array.isArray(profile.segments) || !(profile.distance_m > 0)) return null;
  const distance = progress * profile.distance_m;
  let elevation = null;
  for (const segment of profile.segments) {
    for (const sample of segment) {
      if (sample[3] > distance) return elevation;
      if (sample[2] !== null) elevation = sample[2];
    }
  }
  return elevation;
}

export function checkpointElevationAt(progress) {
  let elevation = null;
  for (const checkpoint of CHECKPOINTS) {
    if (isReached(checkpoint, progress) && checkpoint.elevation !== null) elevation = checkpoint.elevation;
  }
  return elevation;
}

export function elevationAt(progress, profile) {
  const value = profile ? profileElevationAt(profile, progress) : checkpointElevationAt(progress);
  return value === null ? null : Math.round(value);
}
