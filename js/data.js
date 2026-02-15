// Mock data for FMC650 equipment and readings (CAN Bus / Heavy Duty)

window.fmc650Machines = [
  { id: 'FMC-650-001', name: 'Hydraulic Excavator #1', type: 'excavator', status: 'online', lastSeen: '2025-02-15T10:30:00', location: 'Work Site A – Riyadh' },
  { id: 'FMC-650-002', name: 'Forklift #2', type: 'forklift', status: 'online', lastSeen: '2025-02-15T10:28:00', location: 'Main Warehouse' },
  { id: 'FMC-650-003', name: 'Bulldozer #3', type: 'bulldozer', status: 'alert', lastSeen: '2025-02-15T09:45:00', location: 'Project Site B' },
  { id: 'FMC-650-004', name: 'Dump Truck #4', type: 'dumper', status: 'online', lastSeen: '2025-02-15T10:32:00', location: 'Transport Route' },
  { id: 'FMC-650-005', name: 'Tower Crane #5', type: 'crane', status: 'offline', lastSeen: '2025-02-14T18:00:00', location: 'Construction Site C' },
  { id: 'FMC-650-006', name: 'Wheel Loader #6', type: 'loader', status: 'online', lastSeen: '2025-02-15T10:25:00', location: 'Quarry North' },
  { id: 'FMC-650-007', name: 'Motor Grader #7', type: 'grader', status: 'online', lastSeen: '2025-02-15T10:20:00', location: 'Road Works – Highway' },
  { id: 'FMC-650-008', name: 'Articulated Dump Truck #8', type: 'dumper', status: 'online', lastSeen: '2025-02-15T10:35:00', location: 'Mining Site' },
  { id: 'FMC-650-009', name: 'Crawler Excavator #9', type: 'excavator', status: 'alert', lastSeen: '2025-02-15T09:50:00', location: 'Foundation Works' },
  { id: 'FMC-650-010', name: 'Telehandler #10', type: 'forklift', status: 'online', lastSeen: '2025-02-15T10:29:00', location: 'Warehouse 2' },
  { id: 'FMC-650-011', name: 'Backhoe Loader #11', type: 'excavator', status: 'offline', lastSeen: '2025-02-14T16:00:00', location: 'Site D' },
  { id: 'FMC-650-012', name: 'Compactor #12', type: 'bulldozer', status: 'online', lastSeen: '2025-02-15T10:15:00', location: 'Paving Zone' },
];

function getMachineById(id) {
  return window.fmc650Machines.find(function (m) { return m.id === id; }) || null;
}

function getMachineReadings(machineId) {
  var m = getMachineById(machineId);
  if (!m) return null;

  var base = {
    engineRpm: 1850,
    engineHours: 12450.5,
    coolantTemp: 82,
    oilPressure: 4.2,
    fuelRate: 12.5,
    fuelLevel: 65,
    batteryVoltage: 24.1,
    hydraulicPressure: 185,
    idleTimeMinutes: 45,
    ptoStatus: 'active',
    boomStatus: 'extended',
    loadStatus: 'normal',
    faultCodes: [],
    faultSeverity: 'none',
    gpsLat: 24.7136,
    gpsLon: 46.6753,
    gpsSpeed: 0,
    gpsHeading: 270,
    dataTransfer4g: 'connected',
    lastUpdate: new Date().toISOString(),
  };

  if (m.id === 'FMC-650-003') {
    base.coolantTemp = 98;
    base.oilPressure = 2.1;
    base.faultCodes = [
      { code: 'P0217', desc: 'Engine Over Temperature', severity: 'high' },
      { code: 'P0521', desc: 'Engine Oil Pressure Low', severity: 'high' },
    ];
    base.faultSeverity = 'high';
    base.loadStatus = 'overload';
  } else if (m.id === 'FMC-650-001') {
    base.faultCodes = [{ code: 'P0171', desc: 'Fuel Trim System Lean', severity: 'low' }];
    base.faultSeverity = 'low';
  } else if (m.id === 'FMC-650-009') {
    base.batteryVoltage = 22.2;
    base.faultCodes = [{ code: 'P0562', desc: 'System Voltage Low', severity: 'medium' }];
    base.faultSeverity = 'medium';
  }

  return base;
}

function getMachineAlerts(machineId) {
  var r = getMachineReadings(machineId);
  if (!r) return [];

  var alerts = [];
  if (r.coolantTemp >= 95) {
    alerts.push({
      type: 'danger',
      title: 'Engine temperature high',
      message: 'Coolant temperature ' + r.coolantTemp + '°C exceeds safe limit.',
      action: 'Check cooling system; replace coolant if needed. Inspect radiator and hoses.',
    });
  }
  if (r.oilPressure < 2.5) {
    alerts.push({
      type: 'danger',
      title: 'Low oil pressure',
      message: 'Oil pressure ' + r.oilPressure + ' bar is below minimum.',
      action: 'Check oil level and leaks. Replace oil filter. Top up or change oil as required.',
    });
  }
  if (r.batteryVoltage < 23) {
    alerts.push({
      type: 'warning',
      title: 'Low battery voltage',
      message: 'Battery at ' + r.batteryVoltage + ' V.',
      action: 'Charge or replace battery. Check alternator and connections.',
    });
  }
  if (r.engineHours >= 10000 && r.engineHours < 15000) {
    alerts.push({
      type: 'warning',
      title: 'Scheduled maintenance due',
      message: 'Engine hours ' + r.engineHours.toFixed(0) + ' – next service at 15,000 h.',
      action: 'Plan oil change, filter replacement, and inspection per maintenance schedule.',
    });
  }
  if (r.faultCodes && r.faultCodes.some(function (f) { return f.severity === 'high'; })) {
    alerts.push({
      type: 'danger',
      title: 'Active fault codes (high severity)',
      message: 'One or more fault codes require immediate attention.',
      action: 'Review fault codes below and address before further operation.',
    });
  }
  return alerts;
}

window.fmc650.getMachineById = getMachineById;
window.fmc650.getMachineReadings = getMachineReadings;
window.fmc650.getMachineAlerts = getMachineAlerts;
