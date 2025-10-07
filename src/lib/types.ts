export type Driver = {
  id: string;
  name: string;
  status: "Online" | "Offline";
  vehicleId: string;
  avatarUrl: string;
};

export type Vehicle = {
  id: string;
  name: string;
  driverId: string;
  status: "Moving" | "Idle" | "Emergency";
  licensePlate: string;
};

export type EmergencyAlert = {
  id: string;
  vehicleId: string;
  driverId: string;
  timestamp: string;
  location: string;
  details: string;
  status: "New" | "Analyzing" | "Resolved";
  priority: "high" | "medium" | "low";
  analysis?: {
    priority: "high" | "medium" | "low";
    suggestedActions: string;
    reasoning: string;
  };
};

export type Report = {
  id: string;
  title: string;
  date: string;
  type: "Usage" | "History" | "Activity" | "Alerts" | "Maintenance";
};
