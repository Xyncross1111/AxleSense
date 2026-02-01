export const axleFeeSchedule: Record<string, number> = {
  '2': 3.5,
  '3': 5,
  '4': 7,
  '5': 9,
  '6+': 12.5,
}

const generateAxleMix = (total: number) => {
  const mix = [0.62, 0.18, 0.1, 0.06, 0.04]
  const counts = mix.map((pct) => Math.max(0, Math.round(total * pct)))
  // Ensure rounding keeps totals aligned
  const diff = total - counts.reduce((sum, n) => sum + n, 0)
  counts[0] += diff
  return {
    axles2: counts[0],
    axles3: counts[1],
    axles4: counts[2],
    axles5: counts[3],
    axles6: counts[4],
  }
}

export const generateTimeSeriesData = (hours: number = 24) => {
  const data = []
  const now = new Date()
  for (let i = hours; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000)
    const dayFactor = Math.sin((time.getHours() / 24) * Math.PI * 1.5)
    const base = 120 + dayFactor * 180
    const vehicles = Math.max(45, Math.round(base + Math.random() * 65))
    const heavy = Math.max(10, Math.round(vehicles * 0.28 + Math.random() * 6))
    const light = Math.max(15, vehicles - heavy)
    data.push({
      time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      vehicles,
      heavy,
      light,
      timestamp: time.getTime(),
    })
  }
  return data
}

export const generateVehicleClassData = () => [
  { name: 'Light Vehicles', value: 4200, color: '#06b6d4' },
  { name: 'Medium Trucks', value: 1800, color: '#3b82f6' },
  { name: 'Heavy Vehicles', value: 1200, color: '#0ea5e9' },
  { name: 'Oversized', value: 320, color: '#06b6d4' },
]

export const generateSpeedDistribution = () => [
  { range: '0-20', count: 145 },
  { range: '20-40', count: 380 },
  { range: '40-60', count: 890 },
  { range: '60-80', count: 1420 },
  { range: '80-100', count: 780 },
  { range: '100+', count: 125 },
]

export const generateRecentEvents = () => [
  {
    id: 1,
    time: '14:32:45',
    lane: 'L1',
    vehicleClass: 'Heavy Truck',
    axles: 5,
    licensePlate: 'ABC-1234',
    speed: 75,
    classConfidence: 94,
    licensePlateConfidence: 91,
    axlesConfidence: 89,
    flag: 'Anomaly Detected',
  },
  {
    id: 2,
    time: '14:31:22',
    lane: 'L2',
    vehicleClass: 'Light Vehicle',
    axles: 2,
    licensePlate: 'XYZ-5678',
    speed: 88,
    classConfidence: 99,
    licensePlateConfidence: 97,
    axlesConfidence: 98,
    flag: '',
  },
  {
    id: 3,
    time: '14:30:18',
    lane: 'L1',
    vehicleClass: 'Medium Truck',
    axles: 3,
    licensePlate: 'DEF-9101',
    speed: 62,
    classConfidence: 96,
    licensePlateConfidence: 94,
    axlesConfidence: 92,
    flag: '',
  },
  {
    id: 4,
    time: '14:29:55',
    lane: 'L3',
    vehicleClass: 'Heavy Truck',
    axles: 6,
    licensePlate: 'GHI-1121',
    speed: 58,
    classConfidence: 91,
    licensePlateConfidence: 87,
    axlesConfidence: 85,
    flag: 'Multiple Axle Detection',
  },
  {
    id: 5,
    time: '14:28:42',
    lane: 'L2',
    vehicleClass: 'Light Vehicle',
    axles: 2,
    licensePlate: 'JKL-3141',
    speed: 95,
    classConfidence: 98,
    licensePlateConfidence: 96,
    axlesConfidence: 97,
    flag: '',
  },
]

export const generateLaneStatus = () => [
  {
    lane: 'L1',
    vehicleCount: 12,
    avgSpeed: 72,
    lastVehicle: '45s ago',
    cameraStatus: 'online',
    fps: 30,
  },
  {
    lane: 'L2',
    vehicleCount: 8,
    avgSpeed: 68,
    lastVehicle: '2m ago',
    cameraStatus: 'online',
    fps: 30,
  },
  {
    lane: 'L3',
    vehicleCount: 15,
    avgSpeed: 71,
    lastVehicle: '12s ago',
    cameraStatus: 'online',
    fps: 30,
  },
  {
    lane: 'L4',
    vehicleCount: 5,
    avgSpeed: 65,
    lastVehicle: '1m ago',
    cameraStatus: 'degraded',
    fps: 15,
  },
]

export const generateCameraData = () => [
  {
    id: 1,
    name: 'Highway-01-North',
    site: 'Site A',
    lane: 'L1',
    status: 'online',
    fps: 30,
    lastHeartbeat: 'now',
    storage: 65,
  },
  {
    id: 2,
    name: 'Highway-01-South',
    site: 'Site A',
    lane: 'L2',
    status: 'online',
    fps: 30,
    lastHeartbeat: '2s ago',
    storage: 58,
  },
  {
    id: 3,
    name: 'Highway-02-North',
    site: 'Site B',
    lane: 'L3',
    status: 'online',
    fps: 30,
    lastHeartbeat: 'now',
    storage: 72,
  },
  {
    id: 4,
    name: 'Highway-02-South',
    site: 'Site B',
    lane: 'L4',
    status: 'degraded',
    fps: 15,
    lastHeartbeat: '45s ago',
    storage: 81,
  },
  {
    id: 5,
    name: 'Highway-03-North',
    site: 'Site C',
    lane: 'L5',
    status: 'offline',
    fps: 0,
    lastHeartbeat: '5m ago',
    storage: 92,
  },
]

export const generateIncidents = () => [
  {
    id: 1,
    type: 'Oversized Vehicle',
    licensePlate: 'OVR-2841',
    axles: 6,
    lane: 'L1',
    severity: 'high',
    status: 'Open',
    timestamp: '14:32:45',
    confidence: 94,
  },
  {
    id: 2,
    type: 'Unusual Axle Configuration',
    licensePlate: 'UNS-5029',
    axles: 7,
    lane: 'L3',
    severity: 'critical',
    status: 'Investigating',
    timestamp: '14:15:22',
    confidence: 88,
  },
  {
    id: 3,
    type: 'License Plate Unreadable',
    licensePlate: '***-****',
    axles: 4,
    lane: 'L2',
    severity: 'medium',
    status: 'Closed',
    timestamp: '14:05:18',
    confidence: 45,
  },
]

export const generateAxleDistribution = () => [
  { axles: '2', count: 4200 },
  { axles: '3', count: 1800 },
  { axles: '4', count: 1200 },
  { axles: '5', count: 850 },
  { axles: '6+', count: 420 },
]

export const generateVehicleTrends = () => [
  { time: '00:00', light: 45, medium: 28, heavy: 18, oversized: 5 },
  { time: '02:00', light: 32, medium: 18, heavy: 12, oversized: 2 },
  { time: '04:00', light: 28, medium: 15, heavy: 10, oversized: 2 },
  { time: '06:00', light: 85, medium: 52, heavy: 38, oversized: 8 },
  { time: '08:00', light: 215, medium: 128, heavy: 95, oversized: 18 },
  { time: '10:00', light: 285, medium: 165, heavy: 125, oversized: 28 },
  { time: '12:00', light: 298, medium: 178, heavy: 142, oversized: 32 },
  { time: '14:00', light: 312, medium: 192, heavy: 158, oversized: 35 },
  { time: '16:00', light: 328, medium: 205, heavy: 172, oversized: 38 },
  { time: '18:00', light: 215, medium: 128, heavy: 95, oversized: 22 },
  { time: '20:00', light: 145, medium: 85, heavy: 62, oversized: 12 },
  { time: '22:00', light: 78, medium: 45, heavy: 32, oversized: 6 },
]

export const generateDailyTotals = (days: number = 14) => {
  const data = []
  const today = new Date()
  for (let i = days - 1; i >= 0; i--) {
    const day = new Date(today.getTime() - i * 24 * 60 * 60 * 1000)
    const seasonal = Math.sin((i / days) * Math.PI * 1.5)
    const base = 6200 + seasonal * 700 + Math.random() * 220
    const vehicles = Math.max(3800, Math.round(base))
    const mix = generateAxleMix(vehicles)
    const revenue =
      mix.axles2 * axleFeeSchedule['2'] +
      mix.axles3 * axleFeeSchedule['3'] +
      mix.axles4 * axleFeeSchedule['4'] +
      mix.axles5 * axleFeeSchedule['5'] +
      mix.axles6 * axleFeeSchedule['6+']

    data.push({
      day: day.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      vehicles,
      revenue: Math.round(revenue),
      heavyPercent: Math.round(((mix.axles4 + mix.axles5 + mix.axles6) / vehicles) * 100),
    })
  }
  return data
}

export const generateTollBreakdown = (totalVehicles: number = 7200) => {
  const mix = generateAxleMix(totalVehicles)
  const rows = [
    { axles: '2', count: mix.axles2, fee: axleFeeSchedule['2'] },
    { axles: '3', count: mix.axles3, fee: axleFeeSchedule['3'] },
    { axles: '4', count: mix.axles4, fee: axleFeeSchedule['4'] },
    { axles: '5', count: mix.axles5, fee: axleFeeSchedule['5'] },
    { axles: '6+', count: mix.axles6, fee: axleFeeSchedule['6+'] },
  ].map((row) => ({ ...row, revenue: Math.round(row.count * row.fee) }))

  return rows
}

export const generateHealthMetrics = () => ({
  overallUptime: 99.7,
  systemHealth: 98.2,
  avgResponseTime: 145,
  peakLoad: 2400,
})

export const generateKPIs = () => ({
  totalVehiclesToday: 7820,
  vehiclesPerHour: 326,
  avgSpeed: 74.2,
  congestionIndex: 32,
  heavyVehiclePercent: 27.6,
  avgAxlesPerVehicle: 3.3,
  licensePlateConfidence: 94.2,
  axleCountConfidence: 92.8,
  systemHealth: 98.2,
  tollRevenueToday: 42180,
})
