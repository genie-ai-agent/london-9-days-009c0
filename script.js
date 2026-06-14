// ----- Render cards -----
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function renderFoodCards(list, mountId, startIndex) {
  const mount = document.getElementById(mountId);
  if (!mount) return;
  mount.innerHTML = list.map((item, i) => {
    const num = startIndex + i + 1;
    return `
      <article class="card card-${esc(item.tier)}">
        <span class="card-num">${String(num).padStart(2, '0')}</span>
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
    `;
  }).join('');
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

const bfCheap = BREAKFASTS.filter(b => b.tier === 'cheap');
const bfMid = BREAKFASTS.filter(b => b.tier === 'mid');
const bfSplurge = BREAKFASTS.filter(b => b.tier === 'splurge');
const dnCheap = DINNERS.filter(d => d.tier === 'cheap');
const dnMid = DINNERS.filter(d => d.tier === 'mid');
const dnSplurge = DINNERS.filter(d => d.tier === 'splurge');

renderFoodCards(bfCheap, 'breakfast-grid-cheap', 0);
renderFoodCards(bfMid, 'breakfast-grid-mid', bfCheap.length);
renderFoodCards(bfSplurge, 'breakfast-grid-splurge', bfCheap.length + bfMid.length);
renderFoodCards(dnCheap, 'dinner-grid-cheap', 0);
renderFoodCards(dnMid, 'dinner-grid-mid', dnCheap.length);
renderFoodCards(dnSplurge, 'dinner-grid-splurge', dnCheap.length + dnMid.length);
renderSights(SIGHTS, 'sights-grid');

// ----- Map -----
const map = L.map('map', {
  zoomControl: true,
  scrollWheelZoom: false
}).setView([51.5121, -0.1100], 12);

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

function makeHotelPin() {
  return L.divIcon({
    className: '',
    html: `<div class="pin-hotel"><span class="pin-hotel-inner">★</span></div>`,
    iconSize: [42, 42],
    iconAnchor: [21, 42],
    popupAnchor: [0, -38]
  });
}

function popupHtml(item, kind) {
  const tag = item.tag || (kind === 'sight' ? 'Sight' : '');
  const meta = item.address || item.tip || '';
  const tierLabel = item.tier ? `<span class="pop-tier pop-tier-${item.tier}">${item.tier === 'cheap' ? 'Cheap' : item.tier === 'mid' ? 'Mid-range' : 'Splurge'}</span>` : '';
  const extra = item.must ? `<div style="font-family:'Space Mono',monospace;font-size:.7rem;text-transform:uppercase;letter-spacing:.08em;margin-top:.4rem;"><strong style="color:var(--red)">Order →</strong> ${esc(item.must)}</div>` : '';
  return `
    <span class="pop-tag">${esc(tag)}</span>
    ${tierLabel}
    <h3>${esc(item.name)}</h3>
    <div>${esc(item.why || '')}</div>
    ${extra}
    <div class="pop-addr">${esc(meta)}</div>
  `;
}

function hotelPopupHtml(h) {
  return `
    <span class="pop-tag" style="color:var(--green)">${esc(h.tag)}</span>
    <h3>${esc(h.name)}</h3>
    <div>${esc(h.why)}</div>
    <div class="pop-addr">${esc(h.address)}</div>
  `;
}

const layers = {
  hotel: L.layerGroup(),
  breakfast: L.layerGroup(),
  dinner: L.layerGroup(),
  sight: L.layerGroup()
};

// Hotel — special pin
L.marker(HOTEL.coords, { icon: makeHotelPin(), zIndexOffset: 1000 })
  .bindPopup(hotelPopupHtml(HOTEL), { maxWidth: 280 })
  .addTo(layers.hotel);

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
  HOTEL.coords,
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

map.on('focus', () => map.scrollWheelZoom.enable());
map.on('blur', () => map.scrollWheelZoom.disable());
map.getContainer().addEventListener('click', () => map.scrollWheelZoom.enable());
map.getContainer().addEventListener('mouseleave', () => map.scrollWheelZoom.disable());
