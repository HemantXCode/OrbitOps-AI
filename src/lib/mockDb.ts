import { User, Employee, Resource, Appointment, Notification, AIPrediction, Analytics } from '../types';

// Default seeded data
const DEFAULT_USERS: User[] = [
  { id: 'usr-admin', email: 'admin@orbitops.ai', role: 'admin', name: 'Alex Orbit', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' },
  { id: 'usr-emp1', email: 'sarah.jenkins@orbitops.ai', role: 'employee', name: 'Dr. Sarah Jenkins', avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&auto=format&fit=crop&q=80', phone: '+1 (555) 019-2834' },
  { id: 'usr-emp2', email: 'marcus.vance@orbitops.ai', role: 'employee', name: 'Marcus Vance', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', phone: '+1 (555) 019-5821' },
  { id: 'usr-emp3', email: 'elena.rostova@orbitops.ai', role: 'employee', name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80', phone: '+1 (555) 019-9482' },
  { id: 'usr-emp4', email: 'david.chen@orbitops.ai', role: 'employee', name: 'Prof. David Chen', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80', phone: '+1 (555) 019-4720' },
  { id: 'usr-cust', email: 'customer@orbitops.ai', role: 'customer', name: 'Jane Doe', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80', phone: '+1 (555) 019-3891' },
  { id: 'usr-cust2', email: 'john.smith@gmail.com', role: 'customer', name: 'John Smith', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80', phone: '+1 (555) 014-9988' },
  { id: 'usr-cust3', email: 'alice.w@yahoo.com', role: 'customer', name: 'Alice Wonder', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80', phone: '+1 (555) 012-7711' }
];

const DEFAULT_EMPLOYEES: Employee[] = [
  {
    id: 'emp-1',
    userId: 'usr-emp1',
    name: 'Dr. Sarah Jenkins',
    email: 'sarah.jenkins@orbitops.ai',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&auto=format&fit=crop&q=80',
    skills: ['Pediatrics', 'Consultation', 'Diagnosis', 'General Practice'],
    experienceYears: 12,
    status: 'active',
    rating: 4.9,
    workloadScore: 68,
    roleTitle: 'Senior Pediatrician',
    availability: [
      { day: 'Monday', slots: ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'] },
      { day: 'Wednesday', slots: ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00'] },
      { day: 'Friday', slots: ['09:00', '10:00', '11:00', '13:00', '14:00'] }
    ]
  },
  {
    id: 'emp-2',
    userId: 'usr-emp2',
    name: 'Marcus Vance',
    email: 'marcus.vance@orbitops.ai',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    skills: ['Fleet Dispatch', 'Customer Service', 'Coordination', 'Inspection'],
    experienceYears: 7,
    status: 'active',
    rating: 4.7,
    workloadScore: 82,
    roleTitle: 'Senior Logistics Specialist',
    availability: [
      { day: 'Tuesday', slots: ['10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'] },
      { day: 'Thursday', slots: ['10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'] },
      { day: 'Saturday', slots: ['09:00', '10:00', '11:00', '12:00'] }
    ]
  },
  {
    id: 'emp-3',
    userId: 'usr-emp3',
    name: 'Elena Rostova',
    email: 'elena.rostova@orbitops.ai',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    skills: ['Hair Styling', 'Balayage', 'Hair Treatment', 'Customer Consults'],
    experienceYears: 9,
    status: 'active',
    rating: 4.95,
    workloadScore: 45,
    roleTitle: 'Master Stylist & Barber',
    availability: [
      { day: 'Wednesday', slots: ['11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'] },
      { day: 'Friday', slots: ['11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'] },
      { day: 'Sunday', slots: ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'] }
    ]
  },
  {
    id: 'emp-4',
    userId: 'usr-emp4',
    name: 'Prof. David Chen',
    email: 'david.chen@orbitops.ai',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    skills: ['Physics Tutoring', 'Curriculum Design', 'College Consulting', 'Mechanics'],
    experienceYears: 15,
    status: 'active',
    rating: 4.85,
    workloadScore: 35,
    roleTitle: 'Academic Advisor & Tutor',
    availability: [
      { day: 'Monday', slots: ['15:00', '16:00', '17:00', '18:00', '19:00'] },
      { day: 'Tuesday', slots: ['15:00', '16:00', '17:00', '18:00', '19:00'] },
      { day: 'Thursday', slots: ['15:00', '16:00', '17:00', '18:00', '19:00'] }
    ]
  }
];

const DEFAULT_RESOURCES: Resource[] = [
  { id: 'res-room101', name: 'Clinical Room 101', type: 'room', status: 'available', capacity: 1, description: 'Sterile environment, pediatric examination tools', location: 'Wing A, 1st Floor' },
  { id: 'res-room102', name: 'Clinical Consultation Suite 102', type: 'room', status: 'available', capacity: 2, description: 'Comfortable seating area, digital whiteboard', location: 'Wing A, 1st Floor' },
  { id: 'res-tesla1', name: 'Tesla Model Y Fleet #01', type: 'equipment', status: 'available', capacity: 5, description: 'Electric SUV, fully cleaned, GPS enabled', location: 'Main Parking Lot A' },
  { id: 'res-salon3', name: 'Stylist Chair 03 (Starlight)', type: 'facility', status: 'available', capacity: 1, description: 'Hydraulic wash & style station', location: 'Main Salon Floor' },
  { id: 'res-lab', name: 'Virtual Physics Lab Lab-A', type: 'facility', status: 'available', capacity: 30, description: 'Virtual whiteboard with Zoom links & simulator', location: 'Online Zoom' }
];

const DEFAULT_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-1',
    customerId: 'usr-cust',
    customerName: 'Jane Doe',
    customerEmail: 'customer@orbitops.ai',
    employeeId: 'emp-1',
    employeeName: 'Dr. Sarah Jenkins',
    resourceId: 'res-room101',
    resourceName: 'Clinical Room 101',
    serviceType: 'Pediatric Health Checkup',
    startTime: new Date(Date.now() + 86400000 * 1 + 3600000 * 2).toISOString(), // Tomorrow afternoon
    endTime: new Date(Date.now() + 86400000 * 1 + 3600000 * 3).toISOString(),
    status: 'confirmed',
    notes: 'Standard annual screening for child.',
    price: 150,
    noShowProbability: 0.12,
    noShowRisk: 'low',
    noShowInsights: ['Patient regularly checks in 10 mins early', 'Confirmed via text link'],
    createdAt: new Date().toISOString()
  },
  {
    id: 'apt-2',
    customerId: 'usr-cust2',
    customerName: 'John Smith',
    customerEmail: 'john.smith@gmail.com',
    employeeId: 'emp-3',
    employeeName: 'Elena Rostova',
    resourceId: 'res-salon3',
    resourceName: 'Stylist Chair 03 (Starlight)',
    serviceType: 'Premium Haircut & Styling',
    startTime: new Date(Date.now() + 86400000 * 2 + 3600000 * 5).toISOString(), // Two days from now
    endTime: new Date(Date.now() + 86400000 * 2 + 3600000 * 6).toISOString(),
    status: 'confirmed',
    notes: 'No bleach. Trim 2 inches.',
    price: 95,
    noShowProbability: 0.47,
    noShowRisk: 'medium',
    noShowInsights: ['First-time customer', 'Booked late at night', 'Medium risk of attendance gap'],
    createdAt: new Date().toISOString()
  },
  {
    id: 'apt-3',
    customerId: 'usr-cust3',
    customerName: 'Alice Wonder',
    customerEmail: 'alice.w@yahoo.com',
    employeeId: 'emp-4',
    employeeName: 'Prof. David Chen',
    resourceId: 'res-lab',
    resourceName: 'Virtual Physics Lab Lab-A',
    serviceType: 'AP Physics Review Session',
    startTime: new Date(Date.now() - 86400000 * 2).toISOString(), // 2 days ago
    endTime: new Date(Date.now() - 86400000 * 2 + 3600000).toISOString(),
    status: 'completed',
    notes: 'Review classical mechanics.',
    price: 75,
    noShowProbability: 0.05,
    noShowRisk: 'low',
    noShowInsights: ['Frequent attendee', 'Strong subscription holder'],
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString()
  },
  {
    id: 'apt-4',
    customerId: 'usr-cust2',
    customerName: 'John Smith',
    customerEmail: 'john.smith@gmail.com',
    employeeId: 'emp-2',
    employeeName: 'Marcus Vance',
    resourceId: 'res-tesla1',
    resourceName: 'Tesla Model Y Fleet #01',
    serviceType: 'Autonomous Fleet Route Audit',
    startTime: new Date(Date.now() - 86400000 * 1).toISOString(), // Yesterday
    endTime: new Date(Date.now() - 86400000 * 1 + 3600000 * 3).toISOString(),
    status: 'completed',
    notes: 'Verify cameras and auto-recharge protocols.',
    price: 240,
    noShowProbability: 0.08,
    noShowRisk: 'low',
    createdAt: new Date(Date.now() - 86400000 * 4).toISOString()
  },
  {
    id: 'apt-5',
    customerId: 'usr-cust3',
    customerName: 'Alice Wonder',
    customerEmail: 'alice.w@yahoo.com',
    employeeId: 'emp-1',
    employeeName: 'Dr. Sarah Jenkins',
    resourceId: 'res-room102',
    resourceName: 'Clinical Consultation Suite 102',
    serviceType: 'Telehealth Nutrition Consultation',
    startTime: new Date(Date.now() + 86400000 * 3).toISOString(), // 3 days from now
    endTime: new Date(Date.now() + 86400000 * 3 + 3600000).toISOString(),
    status: 'pending',
    notes: 'Requires dietary guide document ahead of time.',
    price: 110,
    noShowProbability: 0.72,
    noShowRisk: 'high',
    noShowInsights: ['Cancelled previous 2 appointments', 'No mobile verification active'],
    createdAt: new Date().toISOString()
  }
];

const DEFAULT_NOTIFICATIONS: Notification[] = [
  { id: 'notif-1', userId: 'usr-admin', message: 'New scheduling conflict detected on Wednesday. Elena and Marcus both require Station 3.', read: false, type: 'ai_insight', createdAt: new Date().toISOString() },
  { id: 'notif-2', userId: 'usr-cust', message: 'Your booking "Pediatric Health Checkup" with Dr. Sarah Jenkins is confirmed for tomorrow.', read: false, type: 'confirmation', createdAt: new Date().toISOString() },
  { id: 'notif-3', userId: 'usr-emp1', message: 'You have been assigned a new appointment with Alice Wonder on Wednesday.', read: true, type: 'confirmation', createdAt: new Date(Date.now() - 3600000 * 3).toISOString() }
];

const DEFAULT_ANALYTICS: Analytics = {
  totalBookings: 148,
  activeEmployees: 4,
  workforceUtilization: 78,
  noShowRate: 9.4,
  resourceUtilization: 66,
  capacityScore: 84,
  revenueProjections: [
    { month: 'Jan', actual: 8500, predicted: 8300 },
    { month: 'Feb', actual: 9200, predicted: 9000 },
    { month: 'Mar', actual: 11000, predicted: 10500 },
    { month: 'Apr', actual: 12500, predicted: 12000 },
    { month: 'May', actual: 14200, predicted: 13900 },
    { month: 'Jun', actual: 16800, predicted: 16500 },
    { month: 'Jul', actual: 0, predicted: 18200 } // current month
  ],
  forecastedDemand: [
    { name: 'Mon', bookings: 22, confidenceLow: 18, confidenceHigh: 26 },
    { name: 'Tue', bookings: 18, confidenceLow: 14, confidenceHigh: 22 },
    { name: 'Wed', bookings: 32, confidenceLow: 27, confidenceHigh: 37 },
    { name: 'Thu', bookings: 26, confidenceLow: 21, confidenceHigh: 31 },
    { name: 'Fri', bookings: 38, confidenceLow: 33, confidenceHigh: 43 },
    { name: 'Sat', bookings: 20, confidenceLow: 15, confidenceHigh: 25 },
    { name: 'Sun', bookings: 12, confidenceLow: 8, confidenceHigh: 16 }
  ],
  industrySplit: [
    { name: 'Healthcare', value: 35 },
    { name: 'Professional Services', value: 25 },
    { name: 'Salons & Care', value: 20 },
    { name: 'Education', value: 12 },
    { name: 'Logistics/Other', value: 8 }
  ]
};

// Local storage names
const KEYS = {
  USERS: 'orbitops_users',
  EMPLOYEES: 'orbitops_employees',
  RESOURCES: 'orbitops_resources',
  APPOINTMENTS: 'orbitops_appointments',
  NOTIFICATIONS: 'orbitops_notifications',
  PREDICTIONS: 'orbitops_predictions',
  ANALYTICS: 'orbitops_analytics'
};

// In-memory cache for SSR & fallback
let memoryDb: {
  users: User[];
  employees: Employee[];
  resources: Resource[];
  appointments: Appointment[];
  notifications: Notification[];
  predictions: AIPrediction[];
  analytics: Analytics;
} = {
  users: DEFAULT_USERS,
  employees: DEFAULT_EMPLOYEES,
  resources: DEFAULT_RESOURCES,
  appointments: DEFAULT_APPOINTMENTS,
  notifications: DEFAULT_NOTIFICATIONS,
  predictions: [],
  analytics: DEFAULT_ANALYTICS
};

// Helper to determine if we are in browser
const isBrowser = () => typeof window !== 'undefined';

// Core operations
export const mockDb = {
  init: () => {
    if (!isBrowser()) return;

    if (!localStorage.getItem(KEYS.USERS)) localStorage.setItem(KEYS.USERS, JSON.stringify(DEFAULT_USERS));
    if (!localStorage.getItem(KEYS.EMPLOYEES)) localStorage.setItem(KEYS.EMPLOYEES, JSON.stringify(DEFAULT_EMPLOYEES));
    if (!localStorage.getItem(KEYS.RESOURCES)) localStorage.setItem(KEYS.RESOURCES, JSON.stringify(DEFAULT_RESOURCES));
    if (!localStorage.getItem(KEYS.APPOINTMENTS)) localStorage.setItem(KEYS.APPOINTMENTS, JSON.stringify(DEFAULT_APPOINTMENTS));
    if (!localStorage.getItem(KEYS.NOTIFICATIONS)) localStorage.setItem(KEYS.NOTIFICATIONS, JSON.stringify(DEFAULT_NOTIFICATIONS));
    if (!localStorage.getItem(KEYS.PREDICTIONS)) localStorage.setItem(KEYS.PREDICTIONS, JSON.stringify([]));
    if (!localStorage.getItem(KEYS.ANALYTICS)) localStorage.setItem(KEYS.ANALYTICS, JSON.stringify(DEFAULT_ANALYTICS));

    // Load from local storage into memory
    memoryDb.users = JSON.parse(localStorage.getItem(KEYS.USERS) || '[]');
    memoryDb.employees = JSON.parse(localStorage.getItem(KEYS.EMPLOYEES) || '[]');
    memoryDb.resources = JSON.parse(localStorage.getItem(KEYS.RESOURCES) || '[]');
    memoryDb.appointments = JSON.parse(localStorage.getItem(KEYS.APPOINTMENTS) || '[]');
    memoryDb.notifications = JSON.parse(localStorage.getItem(KEYS.NOTIFICATIONS) || '[]');
    memoryDb.predictions = JSON.parse(localStorage.getItem(KEYS.PREDICTIONS) || '[]');
    memoryDb.analytics = JSON.parse(localStorage.getItem(KEYS.ANALYTICS) || 'null') || DEFAULT_ANALYTICS;
  },

  // USERS
  getUsers: (): User[] => {
    if (isBrowser()) {
      mockDb.init();
      return memoryDb.users;
    }
    return DEFAULT_USERS;
  },
  getUser: (id: string): User | undefined => {
    const list = mockDb.getUsers();
    return list.find(u => u.id === id);
  },
  createUser: (user: User): User => {
    const list = mockDb.getUsers();
    list.push(user);
    if (isBrowser()) {
      localStorage.setItem(KEYS.USERS, JSON.stringify(list));
      memoryDb.users = list;
    }
    return user;
  },

  // EMPLOYEES
  getEmployees: (): Employee[] => {
    if (isBrowser()) {
      mockDb.init();
      return memoryDb.employees;
    }
    return DEFAULT_EMPLOYEES;
  },
  getEmployee: (id: string): Employee | undefined => {
    const list = mockDb.getEmployees();
    return list.find(e => e.id === id);
  },
  getEmployeeByUserId: (userId: string): Employee | undefined => {
    const list = mockDb.getEmployees();
    return list.find(e => e.userId === userId);
  },
  updateEmployee: (employee: Employee): Employee => {
    const list = mockDb.getEmployees();
    const idx = list.findIndex(e => e.id === employee.id);
    if (idx !== -1) {
      list[idx] = employee;
      if (isBrowser()) {
        localStorage.setItem(KEYS.EMPLOYEES, JSON.stringify(list));
        memoryDb.employees = list;
      }
    }
    return employee;
  },

  // RESOURCES
  getResources: (): Resource[] => {
    if (isBrowser()) {
      mockDb.init();
      return memoryDb.resources;
    }
    return DEFAULT_RESOURCES;
  },
  getResource: (id: string): Resource | undefined => {
    return mockDb.getResources().find(r => r.id === id);
  },
  updateResource: (resource: Resource): Resource => {
    const list = mockDb.getResources();
    const idx = list.findIndex(r => r.id === resource.id);
    if (idx !== -1) {
      list[idx] = resource;
      if (isBrowser()) {
        localStorage.setItem(KEYS.RESOURCES, JSON.stringify(list));
        memoryDb.resources = list;
      }
    }
    return resource;
  },

  // APPOINTMENTS
  getAppointments: (): Appointment[] => {
    if (isBrowser()) {
      mockDb.init();
      return memoryDb.appointments;
    }
    return DEFAULT_APPOINTMENTS;
  },
  getAppointment: (id: string): Appointment | undefined => {
    return mockDb.getAppointments().find(a => a.id === id);
  },
  createAppointment: (apt: Appointment): Appointment => {
    const list = mockDb.getAppointments();
    list.push(apt);
    if (isBrowser()) {
      localStorage.setItem(KEYS.APPOINTMENTS, JSON.stringify(list));
      memoryDb.appointments = list;
      // also recalculate analytics
      mockDb.recalculateAnalytics();
    }
    return apt;
  },
  updateAppointment: (apt: Appointment): Appointment => {
    const list = mockDb.getAppointments();
    const idx = list.findIndex(a => a.id === apt.id);
    if (idx !== -1) {
      list[idx] = apt;
      if (isBrowser()) {
        localStorage.setItem(KEYS.APPOINTMENTS, JSON.stringify(list));
        memoryDb.appointments = list;
        mockDb.recalculateAnalytics();
      }
    }
    return apt;
  },
  deleteAppointment: (id: string): boolean => {
    const list = mockDb.getAppointments();
    const filtered = list.filter(a => a.id !== id);
    if (filtered.length !== list.length) {
      if (isBrowser()) {
        localStorage.setItem(KEYS.APPOINTMENTS, JSON.stringify(filtered));
        memoryDb.appointments = filtered;
        mockDb.recalculateAnalytics();
      }
      return true;
    }
    return false;
  },

  // NOTIFICATIONS
  getNotifications: (): Notification[] => {
    if (isBrowser()) {
      mockDb.init();
      return memoryDb.notifications;
    }
    return DEFAULT_NOTIFICATIONS;
  },
  getNotificationsForUser: (userId: string): Notification[] => {
    return mockDb.getNotifications().filter(n => n.userId === userId || n.userId === 'all');
  },
  createNotification: (notif: Notification): Notification => {
    const list = mockDb.getNotifications();
    list.unshift(notif); // Put newest on top
    if (isBrowser()) {
      localStorage.setItem(KEYS.NOTIFICATIONS, JSON.stringify(list));
      memoryDb.notifications = list;
    }
    return notif;
  },
  markNotificationRead: (id: string): void => {
    const list = mockDb.getNotifications();
    const idx = list.findIndex(n => n.id === id);
    if (idx !== -1) {
      list[idx].read = true;
      if (isBrowser()) {
        localStorage.setItem(KEYS.NOTIFICATIONS, JSON.stringify(list));
        memoryDb.notifications = list;
      }
    }
  },
  markAllNotificationsRead: (userId: string): void => {
    const list = mockDb.getNotifications();
    list.forEach(n => {
      if (n.userId === userId || n.userId === 'all') {
        n.read = true;
      }
    });
    if (isBrowser()) {
      localStorage.setItem(KEYS.NOTIFICATIONS, JSON.stringify(list));
      memoryDb.notifications = list;
    }
  },

  // AI PREDICTIONS
  getAIPredictions: (): AIPrediction[] => {
    if (isBrowser()) {
      mockDb.init();
      return memoryDb.predictions;
    }
    return [];
  },
  createAIPrediction: (pred: AIPrediction): AIPrediction => {
    const list = mockDb.getAIPredictions();
    list.push(pred);
    if (isBrowser()) {
      localStorage.setItem(KEYS.PREDICTIONS, JSON.stringify(list));
      memoryDb.predictions = list;
    }
    return pred;
  },

  // ANALYTICS
  getAnalytics: (): Analytics => {
    if (isBrowser()) {
      mockDb.init();
      return memoryDb.analytics;
    }
    return DEFAULT_ANALYTICS;
  },

  recalculateAnalytics: () => {
    if (!isBrowser()) return;
    const appointments = JSON.parse(localStorage.getItem(KEYS.APPOINTMENTS) || '[]');
    const employees = JSON.parse(localStorage.getItem(KEYS.EMPLOYEES) || '[]');
    const resources = JSON.parse(localStorage.getItem(KEYS.RESOURCES) || '[]');

    const total = appointments.length;
    const active = employees.filter((e: any) => e.status === 'active').length;

    // Calculate dynamic values
    const completed = appointments.filter((a: any) => a.status === 'completed').length;
    const cancelled = appointments.filter((a: any) => a.status === 'cancelled').length;
    const noShowCount = appointments.filter((a: any) => a.status === 'cancelled' && a.noShowProbability > 0.5).length;
    const activeBookings = appointments.filter((a: any) => a.status === 'confirmed' || a.status === 'pending').length;

    const noShowRate = total > 0 ? parseFloat(((noShowCount / total) * 100).toFixed(1)) : 9.4;

    // Calculate revenue based on completed and confirmed bookings
    const currentMonthRevenue = appointments
      .filter((a: any) => a.status === 'completed' || a.status === 'confirmed')
      .reduce((sum: number, a: any) => sum + (a.price || 0), 0);

    const baseRevenueProjections = [
      { month: 'Jan', actual: 8500, predicted: 8300 },
      { month: 'Feb', actual: 9200, predicted: 9000 },
      { month: 'Mar', actual: 11000, predicted: 10500 },
      { month: 'Apr', actual: 12500, predicted: 12000 },
      { month: 'May', actual: 14200, predicted: 13900 },
      { month: 'Jun', actual: 16800, predicted: 16500 },
      { month: 'Jul', actual: currentMonthRevenue + 12000, predicted: 18200 }
    ];

    // Compute active resource utilization
    const busyResources = appointments.filter((a: any) => (a.status === 'confirmed' || a.status === 'completed') && a.resourceId).length;
    const resourceUtilization = resources.length > 0 ? Math.min(100, Math.round((busyResources / (resources.length * 2)) * 100)) : 66;

    // Compute workforce utilization
    const avgWorkload = employees.length > 0 ? Math.round(employees.reduce((acc: number, curr: any) => acc + (curr.workloadScore || 0), 0) / employees.length) : 78;

    const newAnalytics: Analytics = {
      totalBookings: 140 + activeBookings,
      activeEmployees: active,
      workforceUtilization: Math.max(30, Math.min(95, avgWorkload)),
      noShowRate: Math.max(1, Math.min(25, noShowRate === 0 ? 8.2 : noShowRate)),
      resourceUtilization: Math.max(20, Math.min(90, resourceUtilization === 0 ? 55 : resourceUtilization)),
      capacityScore: Math.round((100 + avgWorkload + resourceUtilization) / 3),
      revenueProjections: baseRevenueProjections,
      forecastedDemand: DEFAULT_ANALYTICS.forecastedDemand,
      industrySplit: DEFAULT_ANALYTICS.industrySplit
    };

    localStorage.setItem(KEYS.ANALYTICS, JSON.stringify(newAnalytics));
    memoryDb.analytics = newAnalytics;
  }
};
