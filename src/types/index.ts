export type UserRole = 'customer' | 'employee' | 'admin';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  name: string;
  avatar: string;
  phone?: string;
}

export interface EmployeeAvailability {
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  slots: string[]; // e.g. ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00"]
}

export interface Employee {
  id: string;
  userId: string;
  name: string;
  email: string;
  avatar: string;
  skills: string[];
  availability: EmployeeAvailability[];
  workloadScore: number; // 0 to 100
  experienceYears: number;
  status: 'active' | 'inactive';
  rating: number; // e.g. 4.8
  roleTitle: string; // e.g. "Senior Consultant", "Resident Doctor", "Technical Instructor"
}

export type ResourceType = 'room' | 'equipment' | 'facility' | 'service';
export type ResourceStatus = 'available' | 'reserved' | 'maintenance';

export interface Resource {
  id: string;
  name: string;
  type: ResourceType;
  status: ResourceStatus;
  capacity: number;
  description?: string;
  location?: string;
}

export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';
export type NoShowRiskLevel = 'low' | 'medium' | 'high';

export interface Appointment {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  employeeId: string;
  employeeName: string;
  resourceId?: string;
  resourceName?: string;
  serviceType: string;
  startTime: string; // ISO String
  endTime: string; // ISO String
  status: AppointmentStatus;
  notes?: string;
  noShowProbability: number; // 0.0 to 1.0 (percentage)
  noShowRisk: NoShowRiskLevel;
  noShowInsights?: string[];
  price: number;
  createdAt: string; // ISO String
}

export type NotificationType = 'reminder' | 'confirmation' | 'reschedule' | 'cancellation' | 'ai_insight';

export interface Notification {
  id: string;
  userId: string;
  message: string;
  read: boolean;
  type: NotificationType;
  createdAt: string; // ISO String
}

export interface AIPrediction {
  id: string;
  type: 'no_show' | 'demand' | 'workforce' | 'capacity';
  inputData: any;
  outputData: any;
  createdAt: string; // ISO String
}

export interface Analytics {
  totalBookings: number;
  activeEmployees: number;
  workforceUtilization: number; // Percentage, e.g. 78
  noShowRate: number; // Percentage, e.g. 12
  resourceUtilization: number; // Percentage, e.g. 64
  capacityScore: number; // Percentage, e.g. 82
  revenueProjections: { month: string; actual: number; predicted: number }[];
  forecastedDemand: { name: string; bookings: number; confidenceLow: number; confidenceHigh: number }[];
  industrySplit: { name: string; value: number }[];
}
