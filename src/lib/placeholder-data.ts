import type { Driver, Vehicle, EmergencyAlert, Report } from "@/lib/types";

export const placeholderImages = {
  userAvatar: "https://picsum.photos/seed/1/100/100",
  map: "https://picsum.photos/seed/map/1200/800",
};

export const drivers: Driver[] = [
  { id: "DRV001", name: "Alice Johnson", status: "Online", vehicleId: "VH001", avatarUrl: "https://picsum.photos/seed/2/100/100" },
  { id: "DRV002", name: "Bob Williams", status: "Offline", vehicleId: "VH002", avatarUrl: "https://picsum.photos/seed/3/100/100" },
  { id: "DRV003", name: "Charlie Brown", status: "Online", vehicleId: "VH003", avatarUrl: "https://picsum.photos/seed/4/100/100" },
  { id: "DRV004", name: "Diana Prince", status: "Online", vehicleId: "VH004", avatarUrl: "https://picsum.photos/seed/5/100/100" },
  { id: "DRV005", name: "Ethan Hunt", status: "Offline", vehicleId: "VH005", avatarUrl: "https://picsum.photos/seed/6/100/100" },
  { id: "DRV006", name: "Fiona Glenanne", status: "Online", vehicleId: "VH006", avatarUrl: "https://picsum.photos/seed/7/100/100" },
];

export const vehicles: Vehicle[] = [
  { id: "VH001", name: "Sedan - Alpha", driverId: "DRV001", status: "Moving", licensePlate: "AB 123 CD" },
  { id: "VH002", name: "Truck - Bravo", driverId: "DRV002", status: "Idle", licensePlate: "EF 456 GH" },
  { id: "VH003", name: "Van - Charlie", driverId: "DRV003", status: "Emergency", licensePlate: "IJ 789 KL" },
  { id: "VH004", name: "SUV - Delta", driverId: "DRV004", status: "Moving", licensePlate: "MN 012 OP" },
  { id: "VH005", name: "Coupe - Echo", driverId: "DRV005", status: "Idle", licensePlate: "QR 345 ST" },
  { id: "VH006", name: "Hatchback - Foxtrot", driverId: "DRV006", status: "Moving", licensePlate: "UV 678 WX" },
];

export const emergencyAlerts: EmergencyAlert[] = [
  { id: "ALT001", vehicleId: "VH003", driverId: "DRV003", timestamp: "2024-05-21 14:35", location: "40.7128° N, 74.0060° W", details: "Vehicle collision reported on Brooklyn Bridge. Driver unresponsive.", status: "New", priority: "high" },
  { id: "ALT002", vehicleId: "VH001", driverId: "DRV001", timestamp: "2024-05-21 14:30", location: "34.0522° N, 118.2437° W", details: "Driver reports sudden engine failure on I-5. Vehicle is stopped in the right lane.", status: "New", priority: "medium" },
  { id: "ALT003", vehicleId: "VH004", driverId: "DRV004", timestamp: "2024-05-21 14:20", location: "41.8781° N, 87.6298° W", details: "Geofence breached: Vehicle has entered a restricted industrial zone.", status: "Resolved", priority: "low" },
  { id: "ALT004", vehicleId: "VH006", driverId: "DRV006", timestamp: "2024-05-21 14:15", location: "29.7604° N, 95.3698° W", details: "Driver activated panic button. No verbal response. Possible medical emergency.", status: "Analyzing", priority: "high" },
];

export const reports: Report[] = [
    { id: "REP001", title: "Q1 Vehicle Usage Summary", date: "2024-04-01", type: "Usage" },
    { id: "REP002", title: "March Location History - VH001", date: "2024-04-01", type: "History" },
    { id: "REP003", title: "Q1 Driver Activity Report", date: "2024-04-02", type: "Activity" },
    { id: "REP004", title: "Geofence Alert Summary - March", date: "2024-04-03", type: "Alerts" },
    { id: "REP005", title: "Maintenance Schedule - April", date: "2024-04-05", type: "Maintenance" },
];

export const summaryStats = {
    totalVehicles: vehicles.length,
    driversOnline: drivers.filter(d => d.status === 'Online').length,
    driversOnlinePercentage: Math.round((drivers.filter(d => d.status === 'Online').length / drivers.length) * 100),
    activeAlerts: emergencyAlerts.filter(a => a.status !== 'Resolved').length,
    fleetActivityPercentage: Math.round((vehicles.filter(v => v.status === 'Moving').length / vehicles.length) * 100)
}

export const recentAlerts = emergencyAlerts.slice(0, 3);

export const vehicleStatusData = [
  { status: 'moving', count: vehicles.filter(v => v.status === 'Moving').length, fill: 'var(--color-moving)' },
  { status: 'idle', count: vehicles.filter(v => v.status === 'Idle').length, fill: 'var(--color-idle)' },
  { status: 'emergency', count: vehicles.filter(v => v.status === 'Emergency').length, fill: 'var(--color-emergency)' },
];
