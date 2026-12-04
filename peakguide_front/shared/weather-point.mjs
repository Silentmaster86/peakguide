// Only a rounded grid point is carried into the forecast request and link.
export function parseWeatherPoint(value) {
  if (typeof value !== 'string' || !/^-?\d{1,2}\.\d{2},-?\d{1,3}\.\d{2}$/.test(value)) return null;
  const [latitude, longitude] = value.split(',').map(Number);
  if (Math.abs(latitude) > 90 || Math.abs(longitude) > 180) return null;
  return { latitude, longitude };
}
