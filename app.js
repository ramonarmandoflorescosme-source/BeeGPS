const I18N = {
    es: {
      btnMoreMenu: '☰ Menú', btnHistory: '📜 Historial', btnSpeeds: '🎨 Velocidades', btnGeofences: '⭕ Geocercas',
      btnAlarms: '🔔 Alarmas', btnAddGps: '+ GPS', btnServer: 'Servidor', btnAbout: 'ℹ️ Acerca de', btnSilence: 'Silenciar',
      footerSub: 'Interfaz BeeGPS • Compatible con Traccar API REST',
      aboutTitle: 'ℹ️ Acerca de BeeGPS',
      aboutAuthorLabel: 'Autoría:', aboutAuthorText: 'BeeGPS — Interfaz de monitoreo GPS desarrollada por RAFC (2026).',
      aboutBackendLabel: 'Backend / Enlace:', aboutBackendText: 'Compatible con Traccar API REST (servidor configurable; no afiliado ni confundible con la marca Traccar).',
      aboutMapsLabel: 'Mapas y librerías:', aboutMapsText: 'Leaflet para visualización cartográfica y proveedores de teselas según configuración.',
      aboutNoticeLabel: 'Nota operativa:', aboutNoticeText: 'Para uso continuo o clientes, utiliza un VPS propio con Traccar en lugar del servidor demo público.',
      activeUnits: 'Unidades Activas', lblSpeed: 'Velocidad', lblIgnition: 'Ignición / ACC',
      lblProtocol: 'Protocolo', lblBattery: 'Batería', lblOdometer: 'Odómetro total',
      lblLastLink: 'Último enlace / Coordenadas', lblAssignment: 'Asignación / Propietario',
      btnStopEngine: '🛑 Apagar Motor', btnRestoreEngine: '🔑 Restaurar', btnEditOwner: '👤 Asignación',
      btnCenter: '🎯 Centrar', legendTitle: 'Velocidad por tramo', lblVehicleName: 'Nombre del Vehículo',
      lblOwner: 'Propietario / Conductor', lblPhone: 'Teléfono', lblPlate: 'Placa / Ruta', lblNotes: 'Notas',
      btnCancel: 'Cancelar', btnSaveGps: 'Guardar GPS', btnSave: 'Guardar', btnClose: 'Cerrar',
      btnApply: 'Aplicar', lblMode: 'Modo de Operación', lblInterval: 'Intervalo de actualización (segundos)',
      lblUser: 'Usuario / Correo de Traccar', lblPass: 'Contraseña',
      lblFirebaseSync: 'Sincronizar metadatos/geocercas con Firebase (opcional)',
      hintFirebase: 'Si defines window.BEEGpsFirebaseConfig, guarda asignaciones y geocercas sin saturar el mapa.',
      lblUnit: 'Unidad', lblFrom: 'Desde', lblTo: 'Hasta', lblColorBySpeed: 'Colorear cada tramo según su velocidad',
      btnRemoveMap: 'Quitar del mapa', btnLoadHistory: 'Ver Trayectoria', btnReset: 'Restaurar',
      btnSaveRepaint: 'Guardar y repintar', lblName: 'Nombre', lblRadius: 'Radio (metros)',
      lblRule: 'Alerta', lblAlarmSound: 'Activar alertas y sonido', lblMaxSpeed: 'Exceso de velocidad (km/h, 0 = off)',
      btnClear: 'Limpiar', btnTestSound: 'Probar sonido', alarmTest: 'Prueba de alarma sonora de BeeGPS.',
      searchPlaceholder: 'Buscar unidad, IMEI o propietario...',
      statusReady: 'Listo. Configura tu servidor Traccar para ver el Sinotrack ST-907L en vivo.',
      ignOn: 'Encendido 🟢', ignOff: 'Apagado 🔴', noUnit: 'Sin unidad', noFix: 'Sin fix',
      modeApi: 'Servidor en Vivo', modeSim: 'Modo Simulador',
      confirmStop: '¿Seguro que deseas APAGAR / CORTAR el motor de "{name}"?',
      confirmResume: '¿Seguro que deseas RESTAURAR / ENCENDER el motor de "{name}"?',
      cmdSending: 'Enviando comando {cmd} a {name}...',
      cmdOk: 'Comando "{cmd}" enviado a {name} correctamente.',
      cmdSimOk: 'Simulador: "{cmd}" aplicado a {name}.',
      cmdErr: 'Error al enviar comando "{cmd}"'
    },
    en: {
      btnMoreMenu: '☰ Menu', btnHistory: '📜 History', btnSpeeds: '🎨 Speeds', btnGeofences: '⭕ Geofences',
      btnAlarms: '🔔 Alarms', btnAddGps: '+ GPS', btnServer: 'Server', btnAbout: 'ℹ️ About', btnSilence: 'Mute',
      footerSub: 'BeeGPS Frontend • Compatible with Traccar API REST',
      aboutTitle: 'ℹ️ About BeeGPS',
      aboutAuthorLabel: 'Authorship:', aboutAuthorText: 'BeeGPS — GPS monitoring frontend developed by RAFC (2026).',
      aboutBackendLabel: 'Backend / Link:', aboutBackendText: 'Compatible with Traccar API REST (configurable server; not affiliated with or confused with the Traccar brand).',
      aboutMapsLabel: 'Maps & libraries:', aboutMapsText: 'Leaflet for mapping and tile providers as configured.',
      aboutNoticeLabel: 'Operational note:', aboutNoticeText: 'For continuous use or clients, use your own Traccar VPS instead of the public demo server.',
      activeUnits: 'Active Units', lblSpeed: 'Speed', lblIgnition: 'Ignition / ACC',
      lblProtocol: 'Protocol', lblBattery: 'Battery', lblOdometer: 'Total odometer',
      lblLastLink: 'Last link / Coordinates', lblAssignment: 'Assignment / Owner',
      btnStopEngine: '🛑 Stop Engine', btnRestoreEngine: '🔑 Restore', btnEditOwner: '👤 Assignment',
      btnCenter: '🎯 Center', legendTitle: 'Speed by segment', lblVehicleName: 'Vehicle Name',
      lblOwner: 'Owner / Driver', lblPhone: 'Phone', lblPlate: 'Plate / Route', lblNotes: 'Notes',
      btnCancel: 'Cancel', btnSaveGps: 'Save GPS', btnSave: 'Save', btnClose: 'Close',
      btnApply: 'Apply', lblMode: 'Connection Mode', lblInterval: 'Refresh interval (seconds)',
      lblUser: 'Traccar User / Email', lblPass: 'Password',
      lblFirebaseSync: 'Sync metadata/geofences with Firebase (optional)',
      hintFirebase: 'If window.BEEGpsFirebaseConfig is set, saves assignments and geofences without overloading the map.',
      lblUnit: 'Unit', lblFrom: 'From', lblTo: 'To', lblColorBySpeed: 'Color each segment by speed',
      btnRemoveMap: 'Remove from map', btnLoadHistory: 'Load Route', btnReset: 'Reset',
      btnSaveRepaint: 'Save & repaint', lblName: 'Name', lblRadius: 'Radius (meters)',
      lblRule: 'Alert', lblAlarmSound: 'Enable alerts & sound', lblMaxSpeed: 'Speed limit (km/h, 0 = off)',
      btnClear: 'Clear', btnTestSound: 'Test sound', alarmTest: 'BeeGPS sound alarm test.',
      searchPlaceholder: 'Search unit, IMEI, or owner...',
      statusReady: 'Ready. Configure your Traccar server to view Sinotrack ST-907L live.',
      ignOn: 'On 🟢', ignOff: 'Off 🔴', noUnit: 'No unit', noFix: 'No fix',
      modeApi: 'Live Server', modeSim: 'Simulator Mode',
      confirmStop: 'Are you sure you want to STOP the engine for "{name}"?',
      confirmResume: 'Are you sure you want to RESTORE the engine for "{name}"?',
      cmdSending: 'Sending {cmd} command to {name}...',
      cmdOk: 'Command "{cmd}" sent to {name} successfully.',
      cmdSimOk: 'Simulator: "{cmd}" applied to {name}.',
      cmdErr: 'Error sending command "{cmd}"'
    }
  };

  let currentLang = localStorage.getItem('beegps_lang') || 'es';
  function t(key) { return (I18N[currentLang] && I18N[currentLang][key]) || I18N.es[key] || key; }

  function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (I18N[currentLang][k]) el.textContent = I18N[currentLang][k];
    });
    document.getElementById('searchInput').placeholder = t('searchPlaceholder');
    document.getElementById('modeBadge').textContent = config.mode === 'sim' ? t('modeSim') : t('modeApi');
    renderDevices();
    updateSelectedPanel();
  }

  function setLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'es';
    localStorage.setItem('beegps_lang', currentLang);
    document.getElementById('langSelector').value = currentLang;
    document.getElementById('mobileLangSelector').value = currentLang;
    applyTranslations();
  }

  function toggleMobileMenu(e) {
    if (e) e.stopPropagation();
    const dd = document.getElementById('mobileMenuDropdown');
    const btn = document.getElementById('mobileMenuBtn');
    const open = dd.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  function closeMobileMenu() {
    document.getElementById('mobileMenuDropdown').classList.remove('open');
    document.getElementById('mobileMenuBtn').setAttribute('aria-expanded', 'false');
  }
  function runMenuAction(fn) {
    closeMobileMenu();
    if (typeof fn === 'function') fn();
  }
  document.addEventListener('click', (e) => {
    const dd = document.getElementById('mobileMenuDropdown');
    const btn = document.getElementById('mobileMenuBtn');
    if (dd && dd.classList.contains('open') && !dd.contains(e.target) && !btn.contains(e.target)) {
      closeMobileMenu();
    }
  });

  const DEFAULT_CONFIG = {
    mode: 'api',
    url: 'https://demo.traccar.org',
    proxyUrl: '',
    user: '',
    pass: '',
    intervalSec: 10,
    firebaseSync: false
  };
  const DEFAULT_SPEED_RANGES = [
    { min: 0, max: 40, color: '#16a34a' },
    { min: 41, max: 60, color: '#2563eb' },
    { min: 61, max: 80, color: '#d97706' },
    { min: 81, max: 100, color: '#ea580c' },
    { min: 101, max: null, color: '#dc2626' }
  ];

  // Seguridad: la contraseña se guarda en sessionStorage (se borra al cerrar la pestaña)
  const savedPass = sessionStorage.getItem('beegps_pass') || '';
  const storedCfg = JSON.parse(localStorage.getItem('beegps_config')) || {};
  let config = { ...DEFAULT_CONFIG, ...storedCfg, pass: savedPass || storedCfg.pass || '' };

  let devices = JSON.parse(localStorage.getItem('beegps_devices')) || [];
  let assignments = JSON.parse(localStorage.getItem('beegps_assignments')) || {};
  let selectedId = devices[0]?.id || null;
  let speedRanges = JSON.parse(localStorage.getItem('beegps_speed_ranges')) || DEFAULT_SPEED_RANGES.map(r => ({ ...r }));
  let geofences = JSON.parse(localStorage.getItem('beegps_geofences')) || [];
  let alarmSettings = { enabled: true, maxSpeed: 80, ...(JSON.parse(localStorage.getItem('beegps_alarm_settings')) || {}) };
  let alarmLogs = JSON.parse(localStorage.getItem('beegps_alarm_logs')) || [];
  let localHistory = JSON.parse(localStorage.getItem('beegps_local_history')) || {};

  const PAGE_SIZE = 30;
  let devicePage = 0;
  let searchQuery = '';

  let markers = {};
  let polylines = {};
  let routeHistory = {};
  let historyLayer = null;
  let lastHistoryPoints = null;
  let geofenceLayers = {};
  let geofenceState = {};
  let currentMapKey = localStorage.getItem('beegps_map_layer') || 'google_streets';
  let syncTimer = null;
  let hasCenteredOnRealFix = false;
  let pickingGeofence = false;
  let pickedCoords = null;
  let audioCtx = null;
  let alarmBeepInterval = null;
  let lastSpeedAlarmTime = {};

  const baseLayers = {
    google_streets: L.tileLayer('https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', { attribution: '&copy; Google Maps', maxZoom: 20 }),
    google_hybrid: L.tileLayer('https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', { attribution: '&copy; Google Maps', maxZoom: 20 }),
    esri_streets: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', { attribution: 'Tiles &copy; Esri', maxZoom: 19 }),
    esri_sat: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { attribution: 'Tiles &copy; Esri', maxZoom: 19 })
  };
  if (!baseLayers[currentMapKey]) currentMapKey = 'google_streets';

  const initialLat = typeof devices[0]?.lat === 'number' ? devices[0].lat : 19.192945;
  const initialLng = typeof devices[0]?.lng === 'number' ? devices[0].lng : -70.32482;

  const map = L.map('map', { center: [initialLat, initialLng], zoom: 10, layers: [baseLayers[currentMapKey]] });
  map.on('click', (e) => {
    if (!pickingGeofence) return;
    pickingGeofence = false;
    pickedCoords = { lat: e.latlng.lat, lng: e.latlng.lng };
    document.getElementById('geoPickedHint').textContent = `${pickedCoords.lat.toFixed(5)}, ${pickedCoords.lng.toFixed(5)}`;
    openModal('geofenceModal');
  });

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    if (id === 'serverModal') {
      document.getElementById('connMode').value = config.mode || 'api';
      document.getElementById('srvUrl').value = config.url || '';
      document.getElementById('srvProxyUrl').value = config.proxyUrl || '';
      document.getElementById('srvUser').value = config.user || '';
      document.getElementById('srvPass').value = config.pass || '';
      document.getElementById('fbSyncEnabled').checked = !!config.firebaseSync;
      const preset = ['3', '5', '10', '15', '30', '60'];
      const secStr = String(config.intervalSec || 10);
      if (preset.includes(secStr)) {
        document.getElementById('srvInterval').value = secStr;
        document.getElementById('srvIntervalCustom').style.display = 'none';
      } else {
        document.getElementById('srvInterval').value = 'custom';
        document.getElementById('srvIntervalCustom').value = secStr;
        document.getElementById('srvIntervalCustom').style.display = 'block';
      }
    }
    el.style.display = 'flex';
  }
  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  }

  function toggleTheme() {
    const root = document.documentElement;
    const isDark = root.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('beegps_theme', next);
    document.getElementById('themeBtn').textContent = next === 'dark' ? '☀️' : '🌙';
    const pane = map.getPane('tilePane');
    if (pane) pane.classList.toggle('dark-filter', next === 'dark');
  }

  function changeMapLayer(key) {
    if (!baseLayers[key]) return;
    Object.values(baseLayers).forEach(layer => { if (map.hasLayer(layer)) map.removeLayer(layer); });
    baseLayers[key].addTo(map);
    currentMapKey = key;
    localStorage.setItem('beegps_map_layer', key);
    document.getElementById('mapSelector').value = key;
    document.getElementById('mobileMapSelector').value = key;
  }

  function toggleCustomInterval() {
    const sel = document.getElementById('srvInterval').value;
    document.getElementById('srvIntervalCustom').style.display = sel === 'custom' ? 'block' : 'none';
  }

  function saveServerConfig() {
    const selInt = document.getElementById('srvInterval').value;
    let intervalSec = selInt === 'custom' ? Number(document.getElementById('srvIntervalCustom').value || 10) : Number(selInt);
    if (!intervalSec || intervalSec < 2) intervalSec = 2;

    config = {
      mode: document.getElementById('connMode').value,
      url: document.getElementById('srvUrl').value.trim(),
      proxyUrl: document.getElementById('srvProxyUrl').value.trim(),
      user: document.getElementById('srvUser').value.trim(),
      pass: document.getElementById('srvPass').value,
      intervalSec,
      firebaseSync: document.getElementById('fbSyncEnabled').checked
    };

    sessionStorage.setItem('beegps_pass', config.pass || '');
    const configToSave = { ...config, pass: '' };
    localStorage.setItem('beegps_config', JSON.stringify(configToSave));

    document.getElementById('modeBadge').textContent = config.mode === 'sim' ? t('modeSim') : t('modeApi');
    closeModal('serverModal');
    restartSyncLoop();
    manualSync();
  }

  async function syncFirebaseMetadata() {
    const fb = window.BEEGpsFirebaseConfig;
    if (!config.firebaseSync || !fb || !fb.databaseURL) return;
    try {
      const payload = { updatedAt: Date.now(), assignments, geofences };
      await fetch(`${fb.databaseURL.replace(/\/+$/, '')}/beegps/meta.json`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (e) {}
  }

  function setStatus(msg, type = '') {
    const bar = document.getElementById('statusBar');
    bar.className = 'status-bar' + (type ? ' ' + type : '');
    document.getElementById('statusText').textContent = msg;
    document.getElementById('lastSync').textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }

  function getAuthHeader() {
    if (!config.user && !config.pass) return '';
    return 'Basic ' + btoa(unescape(encodeURIComponent(`${config.user}:${config.pass}`)));
  }

  function normalizeServerUrl(rawUrl) {
    let clean = (rawUrl || '').trim().replace(/\/+$/, '');
    if (!clean) return '';
    if (window.location.protocol === 'https:' && clean.startsWith('http://')) clean = 'https://' + clean.slice(7);
    return clean;
  }

  function buildApiUrl(path) {
    const cleanPath = path.startsWith('/') ? path : '/' + path;
    const proxy = normalizeServerUrl(config.proxyUrl);
    const target = normalizeServerUrl(config.url);
    if (!target) return cleanPath;
    if (proxy) {
      if (proxy.includes('workers.dev') && !proxy.includes('/api-proxy')) {
        const sep = proxy.includes('?') ? '&' : '?';
        return `${proxy}${sep}url=${encodeURIComponent(target + cleanPath)}`;
      }
      return `${proxy}/api-proxy?target=${encodeURIComponent(target)}&path=${encodeURIComponent(cleanPath)}`;
    }
    return `${target}${cleanPath}`;
  }

  function distanceMeters(lat1, lon1, lat2, lon2) {
    const R = 6371000, toRad = d => d * Math.PI / 180;
    const dLat = toRad(lat2 - lat1), dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function formatAge(isoOrMs) {
    if (!isoOrMs) return '-';
    const tVal = new Date(isoOrMs).getTime();
    if (Number.isNaN(tVal)) return '-';
    const mins = Math.max(0, Math.floor((Date.now() - tVal) / 60000));
    if (mins < 60) return `${mins}m`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 48) return `${hrs}h`;
    return `${Math.floor(hrs / 24)}d`;
  }

  function getAssignKey(dev) { return String(dev.uniqueId || dev.id); }

  function openAddModal() {
    document.getElementById('newName').value = '';
    document.getElementById('newImei').value = '';
    document.getElementById('newIccid').value = '';
    document.getElementById('newOwner').value = '';
    document.getElementById('newPhone').value = '';
    document.getElementById('newPlate').value = '';
    openModal('addModal');
  }

  function openEditAssignmentModal() {
    const dev = devices.find(d => String(d.id) === String(selectedId));
    if (!dev) return alert(t('noUnit'));
    const key = getAssignKey(dev);
    const info = assignments[key] || {};
    document.getElementById('editOwner').value = info.owner || '';
    document.getElementById('editPhone').value = info.phone || '';
    document.getElementById('editPlate').value = info.plate || '';
    document.getElementById('editIccid').value = info.iccid || dev.iccid || '';
    document.getElementById('editNotes').value = info.notes || '';
    openModal('assignModal');
  }

  function saveAssignment() {
    const dev = devices.find(d => String(d.id) === String(selectedId));
    if (!dev) return;
    const key = getAssignKey(dev);
    assignments[key] = {
      owner: document.getElementById('editOwner').value.trim(),
      phone: document.getElementById('editPhone').value.trim(),
      plate: document.getElementById('editPlate').value.trim(),
      iccid: document.getElementById('editIccid').value.trim(),
      notes: document.getElementById('editNotes').value.trim()
    };
    dev.iccid = assignments[key].iccid;
    localStorage.setItem('beegps_assignments', JSON.stringify(assignments));
    localStorage.setItem('beegps_devices', JSON.stringify(devices));
    syncFirebaseMetadata();
    closeModal('assignModal');
    renderDevices();
    updateSelectedPanel();
  }

  function onSearchChange(val) { searchQuery = val.trim().toLowerCase(); devicePage = 0; renderDevices(); }

  function getFilteredDevices() {
    if (!searchQuery) return devices;
    return devices.filter(d => {
      const info = assignments[getAssignKey(d)] || {};
      return [d.name, d.uniqueId, d.id, info.owner, info.plate, info.phone]
        .some(v => String(v || '').toLowerCase().includes(searchQuery));
    });
  }

  function renderDevices() {
    const list = document.getElementById('deviceList');
    const filtered = getFilteredDevices();
    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    if (devicePage >= totalPages) devicePage = totalPages - 1;
    const slice = filtered.slice(devicePage * PAGE_SIZE, (devicePage + 1) * PAGE_SIZE);
    document.getElementById('unitCount').textContent = devices.length;

    const activeIds = new Set(devices.map(d => String(d.id)));
    Object.keys(markers).forEach(id => { if (!activeIds.has(id)) { map.removeLayer(markers[id]); delete markers[id]; } });
    Object.keys(polylines).forEach(id => { if (id !== String(selectedId) || !activeIds.has(id)) { map.removeLayer(polylines[id]); delete polylines[id]; } });

    list.innerHTML = '';
    if (devices.length === 0) {
      list.innerHTML = `<div class="empty-state">${escapeHtml(t('statusReady'))}</div>`;
      updateSelectedPanel();
      return;
    }

    if (!devices.some(d => String(d.id) === String(selectedId))) selectedId = devices[0].id;

    slice.forEach(dev => {
      const isSelected = String(dev.id) === String(selectedId);
      const hasCoords = typeof dev.lat === 'number' && typeof dev.lng === 'number';
      const info = assignments[getAssignKey(dev)] || {};
      const card = document.createElement('div');
      card.className = 'device-card' + (isSelected ? ' active' : '');
      card.onclick = () => selectDevice(dev.id);
      card.innerHTML = `
        <div class="device-top">
          <span class="device-name"><span class="status-dot ${dev.online ? 'online' : 'offline'}"></span>${escapeHtml(dev.name)}</span>
          <strong>${escapeHtml(dev.speed ?? 0)} km/h</strong>
        </div>
        <div class="device-meta">
          <span>ID: ${escapeHtml(dev.uniqueId || dev.id)}</span>
          <span>${hasCoords ? 'GPS OK' : escapeHtml(t('noFix'))}</span>
          <button class="del-btn" onclick="event.stopPropagation(); removeDevice('${escapeHtml(dev.id)}')">✕</button>
        </div>
        ${(info.owner || info.plate) ? `<div class="device-owner">${escapeHtml(info.owner || '')}${info.owner && info.plate ? ' • ' : ''}${escapeHtml(info.plate || '')}</div>` : ''}
      `;
      list.appendChild(card);

      if (hasCoords) {
        recordLocalPoint(dev);
        checkAlarmsForDevice(dev);
        if (!markers[dev.id]) markers[dev.id] = L.marker([dev.lat, dev.lng]).addTo(map);
        else markers[dev.id].setLatLng([dev.lat, dev.lng]);
        if (window.applyVehicleIconToMarker) {
          window.applyVehicleIconToMarker(markers[dev.id], dev);
        }
        markers[dev.id].bindPopup(
          `<strong>${escapeHtml(dev.name)}</strong><br>${escapeHtml(info.owner || '')}<br>${dev.lat.toFixed(5)}, ${dev.lng.toFixed(5)}`
        );

        if (isSelected) {
          routeHistory[dev.id] = routeHistory[dev.id] || [];
          const prev = routeHistory[dev.id][routeHistory[dev.id].length - 1];
          if (!prev || prev[0] !== dev.lat || prev[1] !== dev.lng) routeHistory[dev.id].push([dev.lat, dev.lng]);
          if (!polylines[dev.id]) polylines[dev.id] = L.polyline(routeHistory[dev.id], { color: '#2563eb', weight: 4 }).addTo(map);
          else polylines[dev.id].setLatLngs(routeHistory[dev.id]);
        }
      }
    });

    if (totalPages > 1) {
      const pager = document.createElement('div');
      pager.className = 'pager';
      pager.innerHTML = `<button onclick="devicePage=Math.max(0,devicePage-1);renderDevices()">◀</button><span>${devicePage + 1}/${totalPages}</span><button onclick="devicePage=Math.min(${totalPages - 1},devicePage+1);renderDevices()">▶</button>`;
      list.appendChild(pager);
    }
    updateSelectedPanel();
  }

  function removeDevice(id) {
    const key = String(id);
    devices = devices.filter(d => String(d.id) !== key);
    localStorage.setItem('beegps_devices', JSON.stringify(devices));

    if (markers[id]) {
      map.removeLayer(markers[id]);
      delete markers[id];
    }
    if (polylines[id]) {
      map.removeLayer(polylines[id]);
      delete polylines[id];
    }
    delete routeHistory[id];

    if (String(selectedId) === key) selectedId = devices[0]?.id || null;
    renderDevices();
  }

  function selectDevice(id) { selectedId = id; renderDevices(); centerSelected(); }

  function updateSelectedPanel() {
    const dev = devices.find(d => String(d.id) === String(selectedId));
    if (!dev) {
      ['stSpeed', 'stProto', 'stBat', 'stOdo', 'stIccid', 'stLink', 'stOwner'].forEach(id => document.getElementById(id).textContent = '-');
      document.getElementById('stIgn').textContent = t('noUnit');
      return;
    }
    const info = assignments[getAssignKey(dev)] || {};
    const coords = (typeof dev.lat === 'number' && typeof dev.lng === 'number') ? `${dev.lat.toFixed(5)}, ${dev.lng.toFixed(5)}` : t('noFix');
    document.getElementById('stSpeed').textContent = (dev.speed ?? 0) + ' km/h';
    document.getElementById('stIgn').textContent = dev.ignition ? t('ignOn') : t('ignOff');
    document.getElementById('stProto').textContent = dev.model || 'Tianqin';
    document.getElementById('stBat').textContent = (dev.battery !== undefined && dev.battery !== null && dev.battery !== '-') ? dev.battery + '%' : '-';
    document.getElementById('stOdo').textContent = typeof dev.odometerKm === 'number' ? dev.odometerKm.toFixed(1) + ' km' : '-';
    document.getElementById('stIccid').textContent = info.iccid || dev.iccid || '-';
    document.getElementById('stLink').textContent = `${formatAge(dev.lastUpdate)} • ${coords}`;
    document.getElementById('stOwner').textContent = [info.owner, info.plate, info.phone].filter(Boolean).join(' • ') || '-';
  }

  function centerSelected() {
    const dev = devices.find(d => String(d.id) === String(selectedId));
    if (dev && typeof dev.lat === 'number' && typeof dev.lng === 'number') map.setView([dev.lat, dev.lng], 12);
  }

  async function addDevice() {
    const name = document.getElementById('newName').value.trim();
    const uniqueId = document.getElementById('newImei').value.trim();
    const model = document.getElementById('newModel').value;
    const chosenIcon = document.getElementById('gpsVehicleIcon')?.value || 'moto';
    if (uniqueId) { try { const icMap = JSON.parse(localStorage.getItem('beegps_vehicle_icons') || '{}'); icMap[uniqueId] = chosenIcon; localStorage.setItem('beegps_vehicle_icons', JSON.stringify(icMap)); } catch(e){} }
    const iccid = document.getElementById('newIccid').value.trim();
    const owner = document.getElementById('newOwner').value.trim();
    const phone = document.getElementById('newPhone').value.trim();
    const plate = document.getElementById('newPlate').value.trim();
    if (!name || !uniqueId) return alert('IMEI / Name required.');

    let deviceId = uniqueId;
    const baseUrl = normalizeServerUrl(config.url);
    if (config.mode === 'api' && baseUrl) {
      try {
        const res = await fetchWithTimeout(buildApiUrl('/api/devices'), {
          method: 'POST',
          headers: Object.assign({ 'Content-Type': 'application/json' }, getAuthHeader() ? { 'Authorization': getAuthHeader() } : {}),
          body: JSON.stringify({ name, uniqueId, model })
        });
        if (res.ok) { deviceId = (await res.json()).id; try { const icMap = JSON.parse(localStorage.getItem('beegps_vehicle_icons') || '{}'); icMap[String(deviceId)] = chosenIcon; localStorage.setItem('beegps_vehicle_icons', JSON.stringify(icMap)); } catch(e){} }
      } catch (e) {}
    }

    assignments[uniqueId] = { owner, phone, plate, iccid, notes: '' };
    localStorage.setItem('beegps_assignments', JSON.stringify(assignments));

    const c = map.getCenter();
    devices.push({
      id: deviceId, uniqueId, name, model, iccid,
      lat: config.mode === 'sim' ? c.lat : null, lng: config.mode === 'sim' ? c.lng : null,
      speed: 0, ignition: false, battery: config.mode === 'sim' ? 100 : '-', odometerKm: null, lastUpdate: null,
      online: config.mode === 'sim'
    });
    localStorage.setItem('beegps_devices', JSON.stringify(devices));
    syncFirebaseMetadata();
    selectedId = deviceId;
    closeModal('addModal');
    renderDevices();
    if (config.mode === 'api') syncWithTraccar();
  }

  async function sendCommand(type) {
    const dev = devices.find(d => String(d.id) === String(selectedId));
    if (!dev) return alert(t('noUnit'));

    const isStop = type === 'engineStop';
    const cmdLabel = isStop ? 'Apagar Motor' : 'Restaurar Motor';
    const confirmMsg = (isStop ? t('confirmStop') : t('confirmResume')).replace('{name}', dev.name);
    if (!(await askDynamicCommandConfirm(type, dev))) return;

    if (config.mode === 'sim') {
      dev.ignition = !isStop;
      if (isStop) dev.speed = 0;
      localStorage.setItem('beegps_devices', JSON.stringify(devices));
      renderDevices();
      const simMsg = t('cmdSimOk').replace('{cmd}', cmdLabel).replace('{name}', dev.name);
      setStatus(simMsg, isStop ? 'warn' : 'ok');
      showBeeToast(simMsg);
      return;
    }

    const baseUrl = normalizeServerUrl(config.url);
    if (!baseUrl || !config.user || !config.pass) {
      setStatus('401 / Config required', 'warn');
      alert('Configura primero la URL, usuario y contraseña en el botón Servidor.');
      return;
    }

    const btnStop = document.getElementById('btnStop');
    const btnResume = document.getElementById('btnResume');
    btnStop.disabled = true;
    btnResume.disabled = true;
    setStatus(t('cmdSending').replace('{cmd}', cmdLabel).replace('{name}', dev.name), 'warn');

    try {
      const numericId = Number(dev.id);
      const res = await fetchWithTimeout(buildApiUrl('/api/commands/send'), {
        method: 'POST',
        headers: Object.assign({
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }, getAuthHeader() ? { 'Authorization': getAuthHeader() } : {}),
        body: JSON.stringify({
          deviceId: Number.isNaN(numericId) ? dev.id : numericId,
          type: type,
          description: isStop ? 'Corte de motor BeeGPS' : 'Restauración de motor BeeGPS'
        })
      });

      if (res.ok || res.status === 202) {
        const okMsg = t('cmdOk').replace('{cmd}', cmdLabel).replace('{name}', dev.name);
        setStatus(okMsg, 'ok');
        showBeeToast(okMsg + (res.status === 202 ? ' (En cola)' : ''));
        setTimeout(() => syncWithTraccar(), 2000);
      } else {
        const errText = await res.text().catch(() => '');
        setStatus(`HTTP ${res.status} — ${t('cmdErr').replace('{cmd}', cmdLabel)}`, 'err');
        alert(`Error HTTP ${res.status} al enviar "${cmdLabel}".\n${errText || 'Verifica permisos en Traccar o si el equipo soporta este comando.'}`);
      }
    } catch (e) {
      setStatus('CORS / Network error al enviar comando', 'err');
      alert('Error CORS o de red al enviar "' + cmdLabel + '". Verifica la URL del Proxy CORS en el botón Servidor.');
    } finally {
      btnStop.disabled = false;
      btnResume.disabled = false;
    }
  }

  let isSyncing = false;

  async function fetchWithTimeout(url, options = {}, timeoutMs = 12000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fetch(url, { ...options, signal: controller.signal });
    } finally {
      clearTimeout(timer);
    }
  }

  function recordLocalPoint(dev) {
    if (typeof dev.lat !== 'number' || typeof dev.lng !== 'number') return;
    const key = String(dev.id);
    if (!localHistory[key]) localHistory[key] = [];
    const arr = localHistory[key];
    const last = arr[arr.length - 1];
    if (!last || distanceMeters(last.lat, last.lng, dev.lat, dev.lng) > 5) {
      arr.push({ lat: dev.lat, lng: dev.lng, speed: dev.speed ?? 0, time: Date.now() });
      if (arr.length > 300) arr.shift();
      try {
        localStorage.setItem('beegps_local_history', JSON.stringify(localHistory));
      } catch (e) {
        localHistory[key] = arr.slice(-100);
      }
    }
  }

  function getSpeedRangeFor(speed) {
    const v = Number(speed) || 0;
    for (const r of speedRanges) {
      if (v >= Number(r.min ?? 0) && (r.max === null || r.max === undefined || r.max === '' || v <= Number(r.max))) return r;
    }
    return { min: 0, max: null, color: '#7c3aed' };
  }
  function formatRangeLabel(r) { return (r.max === null || r.max === undefined || r.max === '') ? `${r.min}+ km/h` : `${r.min}–${r.max} km/h`; }
  function renderSpeedLegend(show) {
    const box = document.getElementById('speedLegend');
    if (!show) { box.style.display = 'none'; return; }
    document.getElementById('speedLegendRows').innerHTML = speedRanges.map(r => `<div class="legend-row"><span class="legend-swatch" style="background:${escapeHtml(r.color)};"></span><span>${escapeHtml(formatRangeLabel(r))}</span></div>`).join('');
    box.style.display = 'block';
  }
  function openSpeedModal() { renderSpeedRangesEditor(); openModal('speedModal'); }
  function renderSpeedRangesEditor() {
    document.getElementById('speedRangesEditor').innerHTML = speedRanges.map((r, i) => `
      <div class="range-row">
        <input type="number" min="0" value="${r.min ?? 0}" data-field="min" data-idx="${i}" />
        <input type="number" min="0" value="${r.max ?? ''}" data-field="max" data-idx="${i}" placeholder="∞" />
        <input type="color" value="${escapeHtml(r.color || '#2563eb')}" data-field="color" data-idx="${i}" />
        <button class="del-btn" onclick="speedRanges.splice(${i},1);renderSpeedRangesEditor()">✕</button>
      </div>
    `).join('');
  }
  function addSpeedRangeRow() { const last = speedRanges[speedRanges.length - 1]; const min = last ? (Number(last.max ?? last.min ?? 0) + 1) : 0; speedRanges.push({ min, max: min + 20, color: '#6366f1' }); renderSpeedRangesEditor(); }
  function resetDefaultSpeedRanges() { speedRanges = DEFAULT_SPEED_RANGES.map(r => ({ ...r })); renderSpeedRangesEditor(); }
  function saveSpeedRangesFromUI() {
    const rows = [...document.querySelectorAll('#speedRangesEditor .range-row')];
    speedRanges = rows.map(row => ({
      min: Number(row.querySelector('[data-field="min"]').value || 0),
      max: row.querySelector('[data-field="max"]').value.trim() === '' ? null : Number(row.querySelector('[data-field="max"]').value),
      color: row.querySelector('[data-field="color"]').value || '#2563eb'
    })).sort((a, b) => a.min - b.min);
    localStorage.setItem('beegps_speed_ranges', JSON.stringify(speedRanges));
    closeModal('speedModal');
    if (lastHistoryPoints && lastHistoryPoints.length >= 2) drawHistoryPoints(lastHistoryPoints, true, false);
  }

  function playBeep() {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
      osc.type = 'sawtooth'; osc.frequency.value = 880; gain.gain.value = 0.12;
      osc.connect(gain); gain.connect(audioCtx.destination); osc.start(); setTimeout(() => osc.stop(), 220);
    } catch (e) {}
  }
  function triggerAlarm(msg) {
    alarmLogs.unshift({ msg, time: new Date().toLocaleString() });
    if (alarmLogs.length > 40) alarmLogs.pop();
    localStorage.setItem('beegps_alarm_logs', JSON.stringify(alarmLogs));
    renderAlarmLogs();
    if (!alarmSettings.enabled) return;
    document.getElementById('alarmBannerText').textContent = '🚨 ' + msg;
    document.getElementById('alarmBanner').style.display = 'flex';
    if (navigator.vibrate) navigator.vibrate([300, 150, 300]);
    if (!alarmBeepInterval) { playBeep(); alarmBeepInterval = setInterval(playBeep, 900); }
  }
  function silenceAlarm() { document.getElementById('alarmBanner').style.display = 'none'; if (alarmBeepInterval) { clearInterval(alarmBeepInterval); alarmBeepInterval = null; } }

  function checkAlarmsForDevice(dev) {
    if (typeof dev.lat !== 'number' || typeof dev.lng !== 'number') return;
    geofences.forEach(geo => {
      const inside = distanceMeters(dev.lat, dev.lng, geo.lat, geo.lng) <= geo.radius;
      const stateKey = `${dev.id}_${geo.id}`;
      const prev = geofenceState[stateKey];
      if (prev !== undefined && prev !== inside) {
        if (!inside && (geo.rule === 'exit' || geo.rule === 'both')) {
          triggerAlarm(`${dev.name} salió de geocerca "${geo.name}"`);
        } else if (inside && (geo.rule === 'enter' || geo.rule === 'both')) {
          triggerAlarm(`${dev.name} entró a geocerca "${geo.name}"`);
        }
      }
      geofenceState[stateKey] = inside;
    });

    const maxSpd = Number(alarmSettings.maxSpeed || 0);
    if (maxSpd > 0 && Number(dev.speed || 0) > maxSpd) {
      const now = Date.now();
      if (!lastSpeedAlarmTime[dev.id] || now - lastSpeedAlarmTime[dev.id] > 60000) {
        lastSpeedAlarmTime[dev.id] = now;
        triggerAlarm(`${dev.name} excedió ${maxSpd} km/h (${dev.speed} km/h)`);
      }
    }
  }

  function openAlarmModal() {
    document.getElementById('alarmEnabled').checked = !!alarmSettings.enabled;
    document.getElementById('alarmMaxSpeed').value = alarmSettings.maxSpeed ?? 80;
    renderAlarmLogs();
    openModal('alarmModal');
  }
  function saveAlarmSettings() {
    alarmSettings = {
      enabled: document.getElementById('alarmEnabled').checked,
      maxSpeed: Number(document.getElementById('alarmMaxSpeed').value || 0)
    };
    localStorage.setItem('beegps_alarm_settings', JSON.stringify(alarmSettings));
    closeModal('alarmModal');
  }
  function renderAlarmLogs() {
    const el = document.getElementById('alarmLogList');
    if (!el) return;
    if (alarmLogs.length === 0) {
      el.innerHTML = '<div class="hint" style="padding:8px 0;">Sin alertas registradas.</div>';
      return;
    }
    el.innerHTML = alarmLogs.map(l => `<div class="list-item"><div><strong>${escapeHtml(l.msg)}</strong><small>${escapeHtml(l.time)}</small></div></div>`).join('');
  }
  function clearAlarmLog() {
    alarmLogs = [];
    localStorage.setItem('beegps_alarm_logs', JSON.stringify(alarmLogs));
    renderAlarmLogs();
  }

  function openGeofenceModal() {
    renderGeofences();
    openModal('geofenceModal');
  }
  function startMapPickForGeofence() {
    closeModal('geofenceModal');
    pickingGeofence = true;
    setStatus('Haz clic en el mapa para fijar el centro de la geocerca.', 'warn');
  }
  function createGeofenceFromGPS() {
    const name = document.getElementById('geoName').value.trim();
    const radius = Number(document.getElementById('geoRadius').value || 200);
    const rule = document.getElementById('geoRule').value;
    if (!name) return alert('Escribe un nombre para la geocerca.');
    const dev = devices.find(d => String(d.id) === String(selectedId));
    const lat = pickedCoords ? pickedCoords.lat : (dev && typeof dev.lat === 'number' ? dev.lat : map.getCenter().lat);
    const lng = pickedCoords ? pickedCoords.lng : (dev && typeof dev.lng === 'number' ? dev.lng : map.getCenter().lng);
    geofences.push({ id: 'g_' + Date.now(), name, lat, lng, radius, rule });
    pickedCoords = null;
    document.getElementById('geoName').value = '';
    document.getElementById('geoPickedHint').textContent = '';
    localStorage.setItem('beegps_geofences', JSON.stringify(geofences));
    syncFirebaseMetadata();
    renderGeofences();
  }
  function removeGeofence(id) {
    geofences = geofences.filter(g => g.id !== id);
    if (geofenceLayers[id]) { map.removeLayer(geofenceLayers[id]); delete geofenceLayers[id]; }
    localStorage.setItem('beegps_geofences', JSON.stringify(geofences));
    syncFirebaseMetadata();
    renderGeofences();
  }
  function renderGeofences() {
    const list = document.getElementById('geofenceList');
    const activeIds = new Set(geofences.map(g => g.id));
    Object.keys(geofenceLayers).forEach(id => { if (!activeIds.has(id)) { map.removeLayer(geofenceLayers[id]); delete geofenceLayers[id]; } });
    if (list) {
      list.innerHTML = geofences.map(g => `
        <div class="list-item">
          <div><strong>${escapeHtml(g.name)}</strong><small>${escapeHtml(g.radius)} m • ${escapeHtml(g.rule)}</small></div>
          <button class="del-btn" onclick="removeGeofence('${escapeHtml(g.id)}')">✕</button>
        </div>
      `).join('') || '<div class="hint">Sin geocercas creadas.</div>';
    }
    geofences.forEach(g => {
      if (!geofenceLayers[g.id]) {
        geofenceLayers[g.id] = L.circle([g.lat, g.lng], { radius: g.radius, color: '#2563eb', fillOpacity: 0.12 }).addTo(map);
        geofenceLayers[g.id].bindPopup(`<strong>${escapeHtml(g.name)}</strong> (${escapeHtml(g.radius)} m)`);
      }
    });
  }

  function toDatetimeLocal(d) {
    const pad = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }
  function openHistoryModal() {
    const dev = devices.find(d => String(d.id) === String(selectedId));
    document.getElementById('histDeviceName').value = dev ? `${dev.name} (${dev.uniqueId || dev.id})` : t('noUnit');
    const now = new Date();
    const start = new Date(now.getTime() - 6 * 3600 * 1000);
    if (!document.getElementById('histFrom').value) document.getElementById('histFrom').value = toDatetimeLocal(start);
    if (!document.getElementById('histTo').value) document.getElementById('histTo').value = toDatetimeLocal(now);
    openModal('historyModal');
  }
   let histPlayTimer = null;
  let histPlayIndex = 0;
  let histIsPlaying = false;
  let histLoop = false;
  let histGhostMarker = null;

  function clearHistoryOverlay() {
    stopHistoryPlay();
    const player = document.getElementById('histPlayer');
    if (player) player.classList.remove('show');
    if (histGhostMarker) { try { map.removeLayer(histGhostMarker); } catch (e) {} histGhostMarker = null; }
    if (window.historyStopsLayer) { try { map.removeLayer(window.historyStopsLayer); } catch (e) {} }
    if (historyLayer) { map.removeLayer(historyLayer); historyLayer = null; }
    lastHistoryPoints = null;
    renderSpeedLegend(false);
    document.getElementById('histSummary').textContent = '';
  }

  function closeHistoryPlayer() {
    stopHistoryPlay();
    const player = document.getElementById('histPlayer');
    if (player) player.classList.remove('show');
    if (histGhostMarker) { try { map.removeLayer(histGhostMarker); } catch (e) {} histGhostMarker = null; }
  }

  function initHistoryPlayer(pts) {
    stopHistoryPlay();
    histPlayIndex = 0;
    const player = document.getElementById('histPlayer');
    const slider = document.getElementById('histSlider');
    if (!player || !slider || !pts || pts.length < 2) return;

    slider.max = pts.length - 1;
    slider.value = 0;
    player.classList.add('show');

    const dev = devices.find(d => String(d.id) === String(selectedId));
    const emoji = window.getSavedVehicleIcon ? window.getSavedVehicleIcon(dev) : '🚗';
    const icon = L.divIcon({
      className: 'beegps-emoji-divicon',
      html: `<div class="park-emoji-marker" style="font-size:28px;">${emoji}</div>`,
      iconSize: [34, 34],
      iconAnchor: [17, 17]
    });

    if (histGhostMarker) { try { map.removeLayer(histGhostMarker); } catch (e) {} }
    histGhostMarker = L.marker([pts[0].lat, pts[0].lng], { icon, zIndexOffset: 1000 }).addTo(map);
    updateHistoryPlayerUI(0);
  }

  function updateHistoryPlayerUI(idx) {
    if (!lastHistoryPoints || !lastHistoryPoints[idx]) return;
    const p = lastHistoryPoints[idx];
    const slider = document.getElementById('histSlider');
    const timeEl = document.getElementById('histPlayTime');
    const spdEl = document.getElementById('histPlaySpeed');

    if (slider) slider.value = idx;
    if (timeEl) {
      const tStr = p.time ? new Date(p.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : `Punto ${idx + 1}`;
      timeEl.textContent = `🕒 ${tStr}`;
    }
    if (spdEl) spdEl.textContent = `${p.speed ?? 0} km/h`;

    if (histGhostMarker) {
      histGhostMarker.setLatLng([p.lat, p.lng]);
      if (histIsPlaying) map.panTo([p.lat, p.lng], { animate: true, duration: 0.25 });
    }
  }

  function toggleHistoryPlay() {
    if (!lastHistoryPoints || lastHistoryPoints.length < 2) return;
    if (histIsPlaying) {
      pauseHistoryPlay();
    } else {
      if (histPlayIndex >= lastHistoryPoints.length - 1) histPlayIndex = 0;
      histIsPlaying = true;
      const btn = document.getElementById('histPlayBtn');
      if (btn) btn.textContent = '⏸️';
      scheduleNextHistoryStep();
    }
  }

  function pauseHistoryPlay() {
    histIsPlaying = false;
    clearTimeout(histPlayTimer);
    const btn = document.getElementById('histPlayBtn');
    if (btn) btn.textContent = '▶️';
  }

  function stopHistoryPlay() {
    pauseHistoryPlay();
    histPlayIndex = 0;
    if (lastHistoryPoints && lastHistoryPoints.length > 0) updateHistoryPlayerUI(0);
  }

  function toggleHistoryLoop() {
    histLoop = !histLoop;
    const btn = document.getElementById('histLoopBtn');
    if (btn) btn.classList.toggle('active', histLoop);
  }

  function scrubHistoryPlay(val) {
    pauseHistoryPlay();
    histPlayIndex = Number(val) || 0;
    updateHistoryPlayerUI(histPlayIndex);
  }

  function scheduleNextHistoryStep() {
    if (!histIsPlaying || !lastHistoryPoints) return;
    if (histPlayIndex >= lastHistoryPoints.length - 1) {
      if (histLoop) {
        histPlayIndex = 0;
        updateHistoryPlayerUI(0);
      } else {
        pauseHistoryPlay();
        return;
      }
    }

    const curr = lastHistoryPoints[histPlayIndex];
    const next = lastHistoryPoints[histPlayIndex + 1];
    const mult = Number(document.getElementById('histSpeedMult')?.value || 1);

    let realDeltaMs = 1000;
    if (curr.time && next.time) {
      const diff = new Date(next.time).getTime() - new Date(curr.time).getTime();
      if (diff > 0) realDeltaMs = diff;
    }

    const maxWait = mult === 1 ? 4000 : 1200;
    const delay = Math.max(60, Math.min(maxWait, Math.round(realDeltaMs / mult)));

    histPlayTimer = setTimeout(() => {
      histPlayIndex++;
      updateHistoryPlayerUI(histPlayIndex);
      scheduleNextHistoryStep();
    }, delay);
  }

  function drawHistoryPoints(pts, colorBySpeed, fit) {
    if (window.historyStopsLayer) {
      try { map.removeLayer(window.historyStopsLayer); } catch (e) {}
    }
    window.historyStopsLayer = L.layerGroup().addTo(map);

    const formatStopDur = (ms) => {
      const mins = Math.round(ms / 60000);
      if (mins < 60) return `${mins} min`;
      const hrs = Math.floor(mins / 60);
      const rem = mins % 60;
      return rem > 0 ? `${hrs} h ${rem} min` : `${hrs} h`;
    };

    let stopStart = null;
    let totalStopMs = 0;
    let stopCount = 0;

    if (Array.isArray(pts)) {
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        const t = p.time ? new Date(p.time).getTime() : null;
        const isStopped = (p.speed || 0) <= 2;

        if (isStopped && t) {
          if (!stopStart) stopStart = { p, t };
        } else if (!isStopped && stopStart && t) {
          const dur = t - stopStart.t;
          if (dur >= 120000) {
            stopCount++;
            totalStopMs += dur;
            const arrStr = new Date(stopStart.t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            const depStr = new Date(t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            const icon = L.divIcon({
              className: 'beegps-stop-pin',
              html: `<div style="background:#1e293b;color:#fbbf24;border:2px solid #f59e0b;border-radius:12px;padding:2px 6px;font-size:11px;font-weight:bold;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,0.5);">🅿️ ${formatStopDur(dur)}</div>`,
              iconSize: [34, 34],
              iconAnchor: [37, 11]
            });
            L.marker([stopStart.p.lat, stopStart.p.lng], { icon })
              .bindPopup(`<b>🅿️ Parada #${stopCount}</b><br>⏱️ Duración: <b>${formatStopDur(dur)}</b><br>📥 Llegada: ${arrStr}<br>📤 Salida: ${depStr}`)
              .addTo(window.historyStopsLayer);
          }
          stopStart = null;
        }
      }

      if (stopStart && pts.length > 0) {
        const lastT = pts[pts.length - 1].time ? new Date(pts[pts.length - 1].time).getTime() : null;
        if (lastT && (lastT - stopStart.t) >= 120000) {
          const dur = lastT - stopStart.t;
          stopCount++;
          totalStopMs += dur;
          const arrStr = new Date(stopStart.t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          const icon = L.divIcon({
            className: 'beegps-stop-pin',
            html: `<div style="background:#1e293b;color:#fbbf24;border:2px solid #f59e0b;border-radius:12px;padding:2px 6px;font-size:11px;font-weight:bold;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,0.5);">🅿️ ${formatStopDur(dur)}</div>`,
            iconSize: [34, 34],
            iconAnchor: [37, 11]
          });
          L.marker([stopStart.p.lat, stopStart.p.lng], { icon })
            .bindPopup(`<b>🅿️ Parada #${stopCount} (En curso)</b><br>⏱️ Duración: <b>${formatStopDur(dur)}</b><br>📥 Llegada: ${arrStr}`)
            .addTo(window.historyStopsLayer);
        }
      }
    }

    window.lastHistoryStopsInfo = stopCount > 0 ? ` • 🅿️ ${stopCount} parada(s) (${formatStopDur(totalStopMs)})` : '';
    if (historyLayer) { map.removeLayer(historyLayer); historyLayer = null; }
    if (!pts || pts.length < 2) { renderSpeedLegend(false); return; }
    lastHistoryPoints = pts;
    const group = L.layerGroup();
    if (colorBySpeed) {
      for (let i = 1; i < pts.length; i++) {
        const p1 = pts[i - 1], p2 = pts[i];
        const color = getSpeedRangeFor(p2.speed).color;
        L.polyline([[p1.lat, p1.lng], [p2.lat, p2.lng]], { color, weight: 5, opacity: 0.9 }).addTo(group);
      }
      renderSpeedLegend(true);
    } else {
      L.polyline(pts.map(p => [p.lat, p.lng]), { color: '#2563eb', weight: 4 }).addTo(group);
      renderSpeedLegend(false);
    }
    historyLayer = group.addTo(map);
    if (fit) map.fitBounds(L.latLngBounds(pts.map(p => [p.lat, p.lng])), { padding: [30, 30] });

    initHistoryPlayer(pts);
  }

  async function loadHistory() {
    const dev = devices.find(d => String(d.id) === String(selectedId));
    if (!dev) return alert(t('noUnit'));
    const colorBySpeed = document.getElementById('histColorBySpeed').checked;
    const fromVal = document.getElementById('histFrom').value;
    const toVal = document.getElementById('histTo').value;
    const summary = document.getElementById('histSummary');
    const devKey = String(dev.id);

    if (config.mode === 'sim' || !normalizeServerUrl(config.url)) {
      const pts = localHistory[devKey] || [];
      if (pts.length < 2) { summary.textContent = 'No hay suficientes puntos locales registrados todavía.'; return; }
      drawHistoryPoints(pts, colorBySpeed, true);
      summary.textContent = `Puntos locales cargados: ${pts.length}`;
      return;
    }

    try {
      const fromIso = new Date(fromVal).toISOString();
      const toIso = new Date(toVal).toISOString();
      const url = buildApiUrl(`/api/reports/route?deviceId=${encodeURIComponent(dev.id)}&from=${encodeURIComponent(fromIso)}&to=${encodeURIComponent(toIso)}`);
      const res = await fetchWithTimeout(url, {
        headers: Object.assign({ 'Accept': 'application/json' }, getAuthHeader() ? { 'Authorization': getAuthHeader() } : {})
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const pts = (Array.isArray(data) ? data : []).map(p => ({
        lat: p.latitude, lng: p.longitude, speed: Math.round((p.speed || 0) * 1.852), time: p.fixTime || p.deviceTime
      })).filter(p => typeof p.lat === 'number' && typeof p.lng === 'number');
      if (pts.length < 2) {
        const localPts = localHistory[devKey] || [];
        if (localPts.length >= 2) {
          drawHistoryPoints(localPts, colorBySpeed, true);
          summary.textContent = `Sin ruta en Traccar; mostrando ${localPts.length} puntos locales.`;
        } else {
          summary.textContent = 'Sin puntos de trayectoria en ese rango.';
        }
        return;
      }
      drawHistoryPoints(pts, colorBySpeed, true);
      summary.textContent = `Trayectoria cargada: ${pts.length} puntos${window.lastHistoryStopsInfo || ""}.`;
    } catch (e) {
      summary.textContent = `Error al cargar historial: ${e.message}`;
    }
  }

  async function syncWithTraccar(attempt = 0) {
    if (config.mode === 'sim') {
      devices.forEach(dev => {
        if (typeof dev.lat !== 'number' || typeof dev.lng !== 'number') return;
        if (dev.ignition) {
          dev.lat += (Math.random() - 0.5) * 0.0008;
          dev.lng += (Math.random() - 0.5) * 0.0008;
          dev.speed = Math.max(0, Math.min(115, (dev.speed || 35) + Math.round((Math.random() - 0.5) * 14)));
          dev.odometerKm = (dev.odometerKm || 0) + 0.05;
        }
        dev.lastUpdate = new Date().toISOString();
        dev.online = true;
      });
      localStorage.setItem('beegps_devices', JSON.stringify(devices));
      renderDevices();
      setStatus('Simulador activo', 'ok');
      return;
    }

    const baseUrl = normalizeServerUrl(config.url);
    if (!baseUrl) {
      setStatus(t('statusReady'), '');
      return;
    }

    if (navigator.onLine === false) {
      setStatus('Sin conexión de red. Esperando cambio a Wi-Fi o datos...', 'warn');
      return;
    }

    if (isSyncing && attempt === 0) return;
    isSyncing = true;

    const headers = Object.assign({ 'Accept': 'application/json' }, getAuthHeader() ? { 'Authorization': getAuthHeader() } : {});
    try {
      const [devRes, posRes] = await Promise.all([
        fetchWithTimeout(buildApiUrl('/api/devices'), { headers }),
        fetchWithTimeout(buildApiUrl('/api/positions'), { headers })
      ]);
      if (devRes.status === 401 || posRes.status === 401) {
        setStatus('401 — Revisa usuario y contraseña de Traccar en Servidor.', 'err');
        return;
      }
      if (!devRes.ok || !posRes.ok) {
        setStatus(`Error HTTP (${devRes.status}/${posRes.status})`, 'err');
        return;
      }
      const remoteDevices = await devRes.json();
      const remotePositions = await posRes.json();
      const posByDev = {};
      (Array.isArray(remotePositions) ? remotePositions : []).forEach(p => { posByDev[p.deviceId] = p; });

      devices = (Array.isArray(remoteDevices) ? remoteDevices : []).map(d => {
        const p = posByDev[d.id] || {};
        const attrs = p.attributes || {};
        const info = assignments[String(d.uniqueId || d.id)] || {};
        return {
          id: d.id,
          uniqueId: d.uniqueId,
          name: d.name,
          model: p.protocol || d.model || 'Tianqin',
          iccid: info.iccid || attrs.iccid || '',
          lat: typeof p.latitude === 'number' ? p.latitude : null,
          lng: typeof p.longitude === 'number' ? p.longitude : null,
          speed: typeof p.speed === 'number' ? Math.round(p.speed * 1.852) : 0,
          ignition: !!attrs.ignition,
          battery: attrs.batteryLevel ?? (typeof attrs.battery === 'number' ? attrs.battery : '-'),
          odometerKm: typeof attrs.totalDistance === 'number' ? attrs.totalDistance / 1000 : null,
          lastUpdate: p.fixTime || p.deviceTime || d.lastUpdate || null,
          online: d.status === 'online'
        };
      });

      localStorage.setItem('beegps_devices', JSON.stringify(devices));
      renderDevices();

      const sel = devices.find(d => String(d.id) === String(selectedId)) || devices[0];
      if (sel && !hasCenteredOnRealFix && typeof sel.lat === 'number' && typeof sel.lng === 'number') {
        hasCenteredOnRealFix = true;
        map.setView([sel.lat, sel.lng], 13);
      }

      if (sel && sel.lastUpdate) {
        const mins = Math.max(0, Math.floor((Date.now() - new Date(sel.lastUpdate).getTime()) / 60000));
        if (mins >= 15) setStatus(`⚠️ Sin reporte nuevo: última posición del GPS hace ${mins} min`, 'warn');
        else setStatus(`Conectado a Traccar (${devices.length} unidad${devices.length === 1 ? '' : 'es'})`, 'ok');
      } else {
        setStatus(`Conectado a Traccar (${devices.length} unidad${devices.length === 1 ? '' : 'es'})`, 'ok');
      }
    } catch (e) {
      if (attempt < 1) {
        isSyncing = false;
        setTimeout(() => syncWithTraccar(attempt + 1), 1200);
        return;
      }
      setStatus('Cambio de red o bloqueo CORS/red. Configura el Proxy CORS en Servidor si es necesario.', 'err');
    } finally {
      isSyncing = false;
    }
  }

  function manualSync() { syncWithTraccar(); }
  function restartSyncLoop() {
    if (syncTimer) clearInterval(syncTimer);
    const ms = Math.max(2000, Number(config.intervalSec || 10) * 1000);
    syncTimer = setInterval(syncWithTraccar, ms);
  }

  (function init() {
    const savedTheme = localStorage.getItem('beegps_theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    document.getElementById('themeBtn').textContent = savedTheme === 'dark' ? '☀️' : '🌙';
    const pane = map.getPane('tilePane');
    if (pane && savedTheme === 'dark') pane.classList.add('dark-filter');

    document.getElementById('mapSelector').value = currentMapKey;
    document.getElementById('mobileMapSelector').value = currentMapKey;
    document.getElementById('langSelector').value = currentLang;
    document.getElementById('mobileLangSelector').value = currentLang;

    window.addEventListener('online', () => {
      setStatus('Red recuperada, sincronizando...', 'warn');
      syncWithTraccar();
    });

    applyTranslations();
    renderGeofences();
    restartSyncLoop();
    syncWithTraccar();
  })();

  (function () {
    const STORAGE_KEY = 'beegps_device_icons_v1_v3';
    const ICONS = {
      moto: '🏍️', pasola: '🛵', carro: '🚗', suv: '🚙', taxi: '🚕',
      van: '🚐', bus: '🚌', pickup: '🛻', camion: '🚚', trailer: '🚛',
      grua: '🏗️', pesado: '🚜', barco: '🚢', bici: '🚲', pin: '📍'
    };

    function readIcons() {
      try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {}; }
      catch { return {}; }
    }

    function findIconKeyForDevice(dev, saved) {
      if (!dev) return null;
      for (const k of [dev.uniqueId, dev.id, dev.name]) {
        if (k !== undefined && k !== null && saved[String(k)]) return String(k);
      }
      return null;
    }

    function resolveDeviceIds(rawValue) {
      const raw = String(rawValue || '9176460881').trim();
      const ids = new Set([raw]);
      try {
        const devs = JSON.parse(localStorage.getItem('beegps_devices') || '[]');
        for (const d of devs) {
          if (String(d.id) === raw || String(d.uniqueId) === raw || String(d.name) === raw) {
            if (d.id !== undefined && d.id !== null) ids.add(String(d.id));
            if (d.uniqueId !== undefined && d.uniqueId !== null) ids.add(String(d.uniqueId));
          }
        }
      } catch (_) {}
      return [...ids];
    }

    window.applyVehicleIconToMarker = function (markerOrId, devOrKey) {
      const saved = readIcons();
      let marker = null;
      let iconKey = 'moto';

      if (markerOrId && typeof markerOrId.setIcon === 'function') {
        marker = markerOrId;
        const dev = devOrKey;
        const foundKey = findIconKeyForDevice(dev, saved);
        iconKey = (foundKey && saved[foundKey]) || (dev && saved[String(dev.id)]) || (dev && saved[String(dev.uniqueId)]) || 'moto';
      } else {
        const idStr = String(markerOrId || '');
        marker = (typeof markers !== 'undefined' && markers[idStr]) ? markers[idStr] : null;
        iconKey = (typeof devOrKey === 'string' && ICONS[devOrKey]) ? devOrKey : (saved[idStr] || 'moto');
      }

      if (!marker || typeof L === 'undefined') return;
      const emoji = ICONS[iconKey] || ICONS.moto;
      const icon = L.divIcon({
        className: 'beegps-emoji-divicon',
        html: `<div class="park-emoji-marker">${emoji}</div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });
      marker.setIcon(icon);
    };

    window.getSavedVehicleIcon = function (deviceOrId) {
      const saved = readIcons();
      if (deviceOrId && typeof deviceOrId === 'object') {
        const k = findIconKeyForDevice(deviceOrId, saved);
        return ICONS[k ? saved[k] : 'moto'] || ICONS.moto;
      }
      const key = String(deviceOrId || '');
      if (saved[key]) return ICONS[saved[key]] || ICONS.moto;
      const firstKey = Object.keys(saved)[0];
      return ICONS[firstKey ? saved[firstKey] : 'moto'] || ICONS.moto;
    };

    const idInput = document.getElementById('gpsDeviceId');
    const sel = document.getElementById('gpsVehicleIcon');
    const btn = document.getElementById('saveVehicleIconBtn');
    const autoBtn = document.getElementById('autoFollowBtn');
    const status = document.getElementById('vehicleIconStatus');
    if (!sel || !btn) return;

    function syncUI() {
      const raw = (idInput && idInput.value ? idInput.value : '9176460881').trim();
      const ids = resolveDeviceIds(raw);
      const saved = readIcons();
      const key = ids.map(id => saved[id]).find(k => ICONS[k]) || 'moto';
      sel.value = key;
      if (status) status.textContent = `${ICONS[key] || ICONS.moto} (${raw})`;
    }

    btn.onclick = () => {
      const raw = (idInput && idInput.value ? idInput.value : '9176460881').trim();
      const key = sel.value || 'moto';
      const ids = resolveDeviceIds(raw);
      const saved = readIcons();

      for (const id of ids) saved[id] = key;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));

      if (status) status.textContent = `${ICONS[key] || ICONS.moto} (${raw})`;
      for (const id of ids) {
        try { window.applyVehicleIconToMarker(id, key); } catch (_) {}
      }
    };

    if (autoBtn) {
      autoBtn.addEventListener('click', () => {
        window.beegpsAutoFollow = !window.beegpsAutoFollow;
        autoBtn.setAttribute('aria-pressed', window.beegpsAutoFollow ? 'true' : 'false');
        autoBtn.textContent = window.beegpsAutoFollow ? 'Auto: ON' : 'Auto: OFF';
        if (window.beegpsAutoFollow && typeof centerSelected === 'function') centerSelected();
      });
    }

    if (idInput) idInput.addEventListener('change', syncUI);
    sel.addEventListener('change', () => {
      if (status) status.textContent = ICONS[sel.value] || ICONS.moto;
    });
    syncUI();
  })();

(function () {
  const STORAGE_KEY = 'beegps_device_icons_v1_v3';

  const VEHICLE_OPTIONS = [
    { value: 'moto', label: '🏍️ Moto' },
    { value: 'pasola', label: '🛵 Pasola' },
    { value: 'carro', label: '🚗 Carro' },
    { value: 'suv', label: '🚙 SUV / Jeepeta' },
    { value: 'taxi', label: '🚕 Taxi' },
    { value: 'van', label: '🚐 Van / Minibús' },
    { value: 'autobus', label: '🚌 Autobús' },
    { value: 'pickup', label: '🛻 Pickup' },
    { value: 'camion', label: '🚚 Camión' },
    { value: 'trailer', label: '🚛 Tráiler' },
    { value: 'grua', label: '🏗️ Grúa' },
    { value: 'pesado', label: '🚜 Equipo Pesado' },
    { value: 'barco', label: '🚢 Barco / Lancha' },
    { value: 'bicicleta', label: '🚲 Bicicleta' },
    { value: 'pin', label: '📍 Pin GPS' }
  ];

  function getSavedIcons() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); }
    catch (e) { return {}; }
  }

  function getActiveDevice() {
    try {
      const list = JSON.parse(localStorage.getItem('beegps_devices') || '[]');
      return Array.isArray(list) && list.length > 0 ? list[0] : null;
    } catch (e) { return null; }
  }

  function resolveEmoji(val) {
    const clean = String(val || '').toLowerCase();
    const found = VEHICLE_OPTIONS.find(v => clean.includes(v.value) || v.label.toLowerCase().includes(clean));
    return found ? found.label.split(' ')[0] : '🚗';
  }

  function updateMapPinVisual(iconKey) {
    const emoji = resolveEmoji(iconKey);
    document.querySelectorAll('.leaflet-marker-icon').forEach(marker => {
      if (marker.tagName !== 'IMG') {
        const inner = marker.querySelector('span, div, i') || marker;
        if (inner.textContent && inner.textContent.trim().length <= 4) {
          inner.textContent = emoji;
        }
      }
    });
  }

  const topSaveBtn = Array.from(document.querySelectorAll('button')).find(
    b => b.textContent && b.textContent.toLowerCase().includes('guardar ícono')
  );
  const topBar = topSaveBtn ? topSaveBtn.parentElement : null;
  const unitInput = topBar ? topBar.querySelector('input[type="text"], input:not([type])') : null;
  const topSelect = topBar ? topBar.querySelector('select') : null;

  if (topSaveBtn) topSaveBtn.style.display = 'none';
  if (topSelect) topSelect.style.display = 'none';

  function injectIconSelectorIntoAssignment() {
    if (document.getElementById('beegps-assign-icon-box')) return;

    const assignHeading = Array.from(document.querySelectorAll('h2, h3, h4, div, span')).find(
      el => el.children.length === 0 && /asignaci[oó]n/i.test(el.textContent) && el.closest('[class*="modal"], [id*="modal"], [role="dialog"]')
    );

    const modalContainer = assignHeading
      ? assignHeading.closest('[class*="modal"], [id*="modal"], [role="dialog"]')
      : null;

    if (!modalContainer) return;

    const targetForm = modalContainer.querySelector('form, .modal-body') || modalContainer;
    const box = document.createElement('div');
    box.id = 'beegps-assign-icon-box';

    const optionsHtml = VEHICLE_OPTIONS.map(
      o => `<option value="${o.value}">${o.label}</option>`
    ).join('');

    box.innerHTML = `
      <label>Ícono del vehículo en el mapa</label>
      <div id="beegps-assign-icon-row">
        <select id="beegps-assign-icon-select">${optionsHtml}</select>
        <button type="button" id="beegps-assign-icon-save">Guardar ícono</button>
      </div>
    `;

    targetForm.appendChild(box);

    const dev = getActiveDevice();
    const icons = getSavedIcons();
    const currentId = unitInput ? unitInput.value.trim() : '';
    const saved = (currentId && icons[currentId]) || (dev && dev.uniqueId && icons[String(dev.uniqueId)]) || 'moto';
    const sel = document.getElementById('beegps-assign-icon-select');
    if (sel) sel.value = saved;

    document.getElementById('beegps-assign-icon-save').addEventListener('click', function () {
      const chosen = sel.value;
      const latestIcons = getSavedIcons();
      const activeDev = getActiveDevice();
      const idVal = unitInput ? unitInput.value.trim() : '';

      if (idVal && idVal !== 'unidad_1') latestIcons[idVal] = chosen;
      if (activeDev) {
        if (activeDev.uniqueId) latestIcons[String(activeDev.uniqueId)] = chosen;
        if (activeDev.id) latestIcons[String(activeDev.id)] = chosen;
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify(latestIcons));
      updateMapPinVisual(chosen);

      const btn = this;
      const oldText = btn.textContent;
      btn.textContent = '✓ Guardado';
      setTimeout(() => { btn.textContent = oldText; }, 1400);
    });
  }

    // Detecta tanto "Apagar Motor / Stop Engine" como "Restaurar / Restore"
  const stopBtn = Array.from(document.querySelectorAll('button')).find(
    b => b.textContent && /(apagar motor|stop engine)/i.test(b.textContent)
  );
  const restoreBtn = Array.from(document.querySelectorAll('button')).find(
    b => b.textContent && /(restaurar|restore)/i.test(b.textContent)
  );

  const overlay = document.getElementById('beegps-confirm-overlay');
  if (overlay) overlay.style.display = 'none';
  let pendingButton = null;
  let allowRealAction = false;

  function openConfirmModal(targetBtn, mode) {
    const dev = getActiveDevice();
    const unitLabel = document.getElementById('beegps-confirm-unit-name');
    const titleEl = overlay.querySelector('.bee-modal-title');
    const descEl = overlay.querySelector('.bee-modal-desc');
    const warnEl = overlay.querySelector('.bee-modal-warn');
    const confirmActionBtn = document.getElementById('beegps-confirm-stop');

    if (unitLabel) {
      unitLabel.textContent = (unitInput && unitInput.value.trim()) || (dev && dev.uniqueId) || '9176460881';
    }

    if (mode === 'restore') {
      if (titleEl) titleEl.textContent = '¿Restaurar el motor?';
      if (descEl) descEl.textContent = 'Se enviará a esta unidad la orden de habilitar nuevamente el encendido.';
      if (warnEl) warnEl.textContent = '⚠️ Confirma que deseas reactivar el paso de corriente/combustible.';
      if (confirmActionBtn) {
        confirmActionBtn.textContent = 'Restaurar motor';
        confirmActionBtn.style.setProperty('background', '#10b981', 'important');
      }
    } else {
      if (titleEl) titleEl.textContent = '¿Apagar el motor?';
      if (descEl) descEl.textContent = 'Se enviará a esta unidad la orden de cortar el encendido del motor.';
      if (warnEl) warnEl.textContent = '⚠️ Confirma solo si el vehículo está detenido en un lugar seguro.';
      if (confirmActionBtn) {
        confirmActionBtn.textContent = 'Apagar motor';
        confirmActionBtn.style.setProperty('background', '#dc2626', 'important');
      }
    }

    pendingButton = targetBtn;
    overlay.style.display = 'flex';
  }

  if (overlay) {
    if (stopBtn) {
      stopBtn.addEventListener('click', function (e) {
        if (allowRealAction) { allowRealAction = false; return; }
        e.preventDefault();
        e.stopImmediatePropagation();
        openConfirmModal(stopBtn, 'stop');
      }, true);
    }

    if (restoreBtn) {
      restoreBtn.addEventListener('click', function (e) {
        if (allowRealAction) { allowRealAction = false; return; }
        e.preventDefault();
        e.stopImmediatePropagation();
        openConfirmModal(restoreBtn, 'restore');
      }, true);
    }

    document.getElementById('beegps-cancel-stop')?.addEventListener('click', function () {
      overlay.style.display = 'none';
      pendingButton = null;
    });

    document.getElementById('beegps-confirm-stop')?.addEventListener('click', function () {
      overlay.style.display = 'none';
      if (pendingButton) {
        allowRealAction = true;
        pendingButton.click();
        pendingButton = null;
      }
    });
  }

  function syncSystem() {
    const dev = getActiveDevice();
    const icons = getSavedIcons();

    if (unitInput && (!unitInput.value || unitInput.value.trim() === 'unidad_1')) {
      if (dev && dev.uniqueId) unitInput.value = String(dev.uniqueId);
    }

    const currentId = unitInput ? unitInput.value.trim() : '';
    const savedIcon =
      (currentId && icons[currentId]) ||
      (dev && dev.uniqueId && icons[String(dev.uniqueId)]) ||
      (dev && dev.id && icons[String(dev.id)]);

    if (savedIcon) updateMapPinVisual(savedIcon);
    injectIconSelectorIntoAssignment();
  }

  window.addEventListener('DOMContentLoaded', syncSystem);
  setInterval(syncSystem, 1200);
})();





// === CONTROL DINÁMICO DE COMANDOS REMOTOS ===
function showBeeToast(msg) {
  const toast = document.getElementById('beegpsToast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(window._beeToastTimer);
  window._beeToastTimer = setTimeout(() => toast.classList.remove('show'), 3400);
}

function askDynamicCommandConfirm(type, dev) {
  return new Promise((resolve) => {
    const overlay = document.getElementById('cmdConfirmOverlay');
    const card = document.getElementById('cmdConfirmCard');
    const title = document.getElementById('cmdConfirmTitle');
    const sub = document.getElementById('cmdConfirmSub');
    const warnText = document.getElementById('cmdWarnText');
    const btnCancel = document.getElementById('cmdCancelBtn');
    const btnConfirm = document.getElementById('cmdConfirmBtn');
    if (!overlay || !card) return resolve(true);

    const isStop = type === 'engineStop';
    card.classList.toggle('is-restore', !isStop);
    title.textContent = isStop ? '¿Cortar Encendido del Motor?' : '¿Restaurar Encendido del Motor?';
    sub.textContent = `${dev.name} • IMEI: ${dev.uniqueId || dev.id}`;
    warnText.textContent = isStop
      ? 'Confirma que el vehículo esté detenido en un lugar seguro.'
      : 'Se habilitará nuevamente el arranque normal del vehículo.';
    btnConfirm.textContent = isStop ? '⏻ Apagar Motor' : '🔑 Restaurar Motor';

    const cleanup = (ans) => {
      overlay.classList.remove('show');
      btnCancel.onclick = null;
      btnConfirm.onclick = null;
      overlay.onclick = null;
      resolve(ans);
    };
    btnCancel.onclick = () => cleanup(false);
    btnConfirm.onclick = () => cleanup(true);
    overlay.onclick = (e) => { if (e.target === overlay) cleanup(false); };
    overlay.classList.add('show');
  });
}






