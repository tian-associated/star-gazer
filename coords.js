export const deg = Math.PI / 180;
export const norm = (v) => ((v % 360) + 360) % 360;
export function julianDate(date = new Date()) { return date.getTime() / 86400000 + 2440587.5; }
export function siderealDegrees(date, lon) {
  const d = julianDate(date) - 2451545.0;
  return norm(280.46061837 + 360.98564736629 * d + lon);
}
export function horizontalCoordinates({ ra, dec }, lat, lon, date = new Date()) {
  const hourAngle = norm(siderealDegrees(date, lon) - ra * 15) * deg;
  const phi = lat * deg, delta = dec * deg;
  const alt = Math.asin(Math.sin(phi) * Math.sin(delta) + Math.cos(phi) * Math.cos(delta) * Math.cos(hourAngle));
  const az = Math.atan2(-Math.sin(hourAngle), Math.tan(delta) * Math.cos(phi) - Math.sin(phi) * Math.cos(hourAngle));
  return { azimuth: norm(az / deg), altitude: alt / deg };
}
