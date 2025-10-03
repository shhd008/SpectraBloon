// بيانات الماركورات التجريبية — ربط كل ماركر باسم النبات والموسم
const markersData = [
  {lat:35.68, lon:139.69, title:'Tokyo — Cherry Blossom', plant:'زهرة الكرز', season:'spring'},
  {lat:38.89, lon:-77.04, title:'Washington DC — Cherry', plant:'زهرة الكرز', season:'spring'},
  {lat:23.63, lon:-102.55, title:'Mexico — Poinsettia', plant:'البوينسيتيا', season:'winter'},
  {lat:31.23, lon:121.47, title:'Shanghai — Camellia', plant:'الكاميليا', season:'winter'},
  {lat:9.08, lon:38.74, title:'Ethiopia — Lotus areas', plant:'اللوتس', season:'summer'},
  {lat:51.50, lon:-0.12, title:'London — Primrose', plant:'زهرة الربيع', season:'spring'},
  {lat:25.20, lon:55.27, title:'Dubai — Chrysanthemum (greenhouse)', plant:'الأقحوان', season:'autumn'},
  {lat:19.43, lon:-99.13, title:'Mexico City — Algae study sites', plant:'طحالب', season:'summer'}
];

function initMap(){
  const map = L.map('mapContainer').setView([20, 0], 2);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
    maxZoom:19, attribution:'© OpenStreetMap'
  }).addTo(map);

  markersData.forEach(m => {
    const color = seasonColor(m.season);
    const marker = L.circleMarker([m.lat, m.lon], {radius:8, fillColor: color, color:'#fff', weight:1, fillOpacity:0.9}).addTo(map);
    marker.bindPopup(`<b>${m.title}</b><br><i>${m.plant}</i>`);
  });

  // locate
  document.getElementById('locateBtn').addEventListener('click', () => {
    map.locate({setView:true, maxZoom:8});
    map.on('locationfound', e => {
      L.marker(e.latlng).addTo(map).bindPopup('موقعك').openPopup();
    });
  });

  // search
  document.getElementById('searchBtn').addEventListener('click', onSearch);
  document.getElementById('searchInput').addEventListener('keypress', function(e){
    if(e.key === 'Enter') onSearch();
  });

  function onSearch(){
    const q = document.getElementById('searchInput').value.trim().toLowerCase();
    if(!q) { alert('اكتب اسم نبات أو مكان للبحث'); return; }
    // ابحث في الماركورات
    const found = markersData.find(m => m.plant.toLowerCase().includes(q) || m.title.toLowerCase().includes(q) || m.title.toLowerCase().includes(q));
    if(found){
      map.setView([found.lat, found.lon], 7);
      L.popup().setLatLng([found.lat, found.lon]).setContent(`<b>${found.title}</b><br><i>${found.plant}</i>`).openOn(map);
    } else {
      alert('مافيش نتيجة — جرّب اسم تاني (مثل: cherry, lotus, Egypt)');
    }
  }
}

function seasonColor(season){
  if(season === 'spring') return '#ff7fbf';
  if(season === 'summer') return '#ffb84d';
  if(season === 'autumn') return '#ff8c42';
  if(season === 'winter') return '#6fc3ff';
  return '#999';
}

// init
document.addEventListener('DOMContentLoaded', () => {
  initMap();
});