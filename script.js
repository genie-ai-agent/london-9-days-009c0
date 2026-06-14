// ----- Render cards -----
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function renderBreakfastDinner(list, mountId) {
  const mount = document.getElementById(mountId);
  mount.innerHTML = list.map((item, i) => `
    <article class="card">
      <span class="card-num">${String(i + 1).padStart(2, '0')}</span>
      <span class="card-tag">${esc(item.tag)}</span>
      <h3 class="card-name">${esc(item.name)}</h3>
      <p class="card-hood">${esc(item.neighborhood)}</p>
      <p class="card-why">${esc(item.why)}</p>
      <p class="card-must">${esc(item.must)}</p>
      <div class="card-foot">
        <span class="card-price">${esc(item.price)}</span>
        <span>${esc(item.address.split(',').slice(-1)[0].trim())}</span>
      </div>
    </article>
  `).join('');
}

function renderSights(list, mountId) {
  const mount = document.getElementById(mountId);
  mount.innerHTML = list.map((item, i) => `
    <article class="sight-card">
      <span class="sight-num">No. ${String(i + 1).padStart(2, '0')}</span>
      <h3 class="sight-name">${esc(item.name)}</h3>
      <p class="sight-why">${esc(item.why)}</p>
      <p class="sight-tip">${esc(item.tip)}</p>
    </article>
  `).join('');
}

renderBreakfastDinner(BREAKFASTS, 'breakfast-grid');
renderBreakfastDinner(DINNERS, 'dinner-grid');
renderSights(SIGHTS, 'sights-grid');

// ----- Map -----
const map = L.map('map', {
  zoomControl: true,
  scrollWheelZoom: false
}).setView([51.5121, -0.1100], 12);

// CartoDB Positron — clean, light, lets the pins pop
L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
  attribution: '&copy; OpenStreetMap &copy; CARTO',
  subdomains: 'abcd',
  maxZoom: 19
}).addTo(map);

function makePin(label, type) {
  return L.divIcon({
    className: '',
    html: `<div class="pin pin-${type}"><span class="pin-inner">${label}</span></div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -28]
  });
}

function popupHtml(item, kind) {
  const tag = item.tag || (kind === 'sight' ? 'Sight' : '');
  const meta = item.address || item.tip || '';
  const extra = item.must ? `<div style="font-family:'Space Mono',monospace;font-size:.7rem;text-transform:uppercase;letter-spacing:.08em;margin-top:.4rem;"><strong style="color:var(--red)">Order →</strong> ${esc(item.must)}</div>` : '';
  return `
    <span class="pop-tag">${esc(tag)}</span>
    <h3>${esc(item.name)}</h3>
    <div>${esc(item.why || '')}</div>
    ${extra}
    <div class="pop-addr">${esc(meta)}</div>
  `;
}

const layers = {
  breakfast: L.layerGroup(),
  dinner: L.layerGroup(),
  sight: L.layerGroup()
};

BREAKFASTS.forEach((b, i) => {
  L.marker(b.coords, { icon: makePin(i + 1, 'bf') })
    .bindPopup(popupHtml(b, 'breakfast'), { maxWidth: 280 })
    .addTo(layers.breakfast);
});
DINNERS.forEach((d, i) => {
  L.marker(d.coords, { icon: makePin(i + 1, 'dn') })
    .bindPopup(popupHtml(d, 'dinner'), { maxWidth: 280 })
    .addTo(layers.dinner);
});
SIGHTS.forEach((s, i) => {
  L.marker(s.coords, { icon: makePin(i + 1, 'st') })
    .bindPopup(popupHtml(s, 'sight'), { maxWidth: 280 })
    .addTo(layers.sight);
});

Object.values(layers).forEach(l => l.addTo(map));

// Fit bounds to show all
const allCoords = [
  ...BREAKFASTS.map(x => x.coords),
  ...DINNERS.map(x => x.coords),
  ...SIGHTS.map(x => x.coords)
];
map.fitBounds(allCoords, { padding: [40, 40] });

// Toggle controls
document.querySelectorAll('.map-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.layer;
    const isActive = btn.classList.toggle('active');
    if (isActive) layers[key].addTo(map);
    else map.removeLayer(layers[key]);
  });
});

// Enable scroll-wheel zoom only after the user clicks the map (so scrolling the page doesn't fight the map)
map.on('focus', () => map.scrollWheelZoom.enable());
map.on('blur', () => map.scrollWheelZoom.disable());
map.getContainer().addEventListener('click', () => map.scrollWheelZoom.enable());
map.getContainer().addEventListener('mouseleave', () => map.scrollWheelZoom.disable());
