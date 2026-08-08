import { norm, horizontalCoordinates } from './coords.js';
const $ = (id) => document.getElementById(id);
const sky = $('sky'), starsLayer = $('stars');
let stars = [], latitude = 0, longitude = 0, heading = 0, altitude = 45, northOffset = 0;

const formatDeg = (v) => `${Math.round(norm(v))}°`;
function angleDiff(a, b) { return norm(a - b + 180) - 180; }
function render() {
  const width = sky.clientWidth, height = sky.clientHeight;
  let nearest, nearestDistance = Infinity;
  starsLayer.replaceChildren();
  for (const star of stars) {
    const c = horizontalCoordinates(star, latitude, longitude);
    const dx = angleDiff(c.azimuth, heading + northOffset), dy = c.altitude - altitude;
    if (Math.abs(dx) > 56 || Math.abs(dy) > 48) continue;
    const x = width / 2 + (dx / 56) * width / 2, y = height * .45 - (dy / 48) * height * .45;
    const node = document.createElement('i'); node.className = `star ${star.mag > 1.1 ? 'dim' : ''}`;
    node.style.cssText = `left:${x}px;top:${y}px;width:${Math.max(2, 7 - star.mag * 2)}px;height:${Math.max(2, 7 - star.mag * 2)}px`;
    node.title = star.name; starsLayer.append(node);
    const distance = Math.hypot(dx, dy); if (distance < nearestDistance) { nearest = star; nearestDistance = distance; }
  }
  $('azimuth').textContent = formatDeg(heading + northOffset);
  $('altitude').textContent = `${Math.round(altitude)}°`;
  $('target').textContent = nearest && nearestDistance < 13 ? `${nearest.name} · magnitude ${nearest.mag}` : 'Aim the centre reticle at a star';
}
function onOrientation(event) {
  const compass = event.webkitCompassHeading ?? (event.absolute ? event.alpha : null);
  if (Number.isFinite(compass)) heading = norm(compass);
  if (Number.isFinite(event.beta)) altitude = Math.max(-15, Math.min(90, 90 - Math.abs(event.beta)));
  $('status').textContent = 'Sensors active'; render();
}
async function enableSensors() {
  try {
    if (typeof DeviceOrientationEvent?.requestPermission === 'function') {
      const response = await DeviceOrientationEvent.requestPermission(); if (response !== 'granted') throw new Error('Permission denied');
    }
    window.addEventListener('deviceorientation', onOrientation, true);
    $('sensorButton').textContent = 'Sensors enabled'; $('status').textContent = 'Move phone to aim';
  } catch (err) { $('status').textContent = 'Sensor permission was not granted'; }
}
function useLocation() {
  if (!navigator.geolocation) return $('status').textContent = 'Location is unavailable';
  navigator.geolocation.getCurrentPosition(({coords}) => {
    latitude = coords.latitude; longitude = coords.longitude;
    $('position').textContent = `${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°`; $('status').textContent = 'Location set locally'; render();
  }, () => $('status').textContent = 'Location permission was not granted', { enableHighAccuracy: false, maximumAge: 3600000 });
}
async function loadCatalogue() {
  stars = JSON.parse(localStorage.getItem('star-atlas-catalogue') || await (await fetch('data/bright-stars.json')).text());
  $('catalogueCount').textContent = stars.length; render();
}
$('sensorButton').addEventListener('click', enableSensors);
$('locationButton').addEventListener('click', useLocation);
$('northButton').addEventListener('click', () => { northOffset = -heading; $('status').textContent = 'Current direction set as north'; render(); });
$('catalogueFile').addEventListener('change', async (e) => {
  try { const imported = JSON.parse(await e.target.files[0].text()); if (!Array.isArray(imported) || !imported.every(s => Number.isFinite(s.ra) && Number.isFinite(s.dec))) throw Error(); localStorage.setItem('star-atlas-catalogue', JSON.stringify(imported)); await loadCatalogue(); $('status').textContent = 'Offline catalogue imported'; } catch { $('status').textContent = 'Invalid catalogue JSON'; }
});
$('resetCatalogue').addEventListener('click', async () => { localStorage.removeItem('star-atlas-catalogue'); await loadCatalogue(); $('status').textContent = 'Bundled catalogue restored'; });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
loadCatalogue(); setInterval(render, 15000);
