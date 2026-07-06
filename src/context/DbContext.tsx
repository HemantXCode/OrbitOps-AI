'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Employee, Resource, Appointment, Notification, Analytics, UserRole, AppointmentStatus, ResourceStatus } from '../types';
import { mockDb } from '../lib/mockDb';

interface DbContextType {
  currentUser: User | null;
  users: User[];
  employees: Employee[];
  resources: Resource[];
  appointments: Appointment[];
  notifications: Notification[];
  analytics: Analytics;
  isLoaded: boolean;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  login: (email: string) => Promise<boolean>;
  signUp: (name: string, email: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  switchUserRole: (role: UserRole) => void;
  addBooking: (bookingData: Omit<Appointment, 'id' | 'createdAt' | 'noShowProbability' | 'noShowRisk' | 'noShowInsights'>) => Promise<Appointment>;
  updateBookingStatus: (id: string, status: AppointmentStatus) => void;
  updateBookingDetails: (appointment: Appointment) => void;
  deleteBooking: (id: string) => void;
  updateResource: (resource: Resource) => void;
  updateEmployee: (employee: Employee) => void;
  sendNotification: (userId: string, message: string, type: Notification['type']) => void;
  markRead: (id: string) => void;
  markAllRead: () => void;
  refreshData: () => void;
}

const DbContext = createContext<DbContextType | undefined>(undefined);

export const DbProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [resources, setResources] = useState<Resource[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [analytics, setAnalytics] = useState<Analytics>(null as any);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Initialize DB on mount
  useEffect(() => {
    mockDb.init();
    setUsers(mockDb.getUsers());
    setEmployees(mockDb.getEmployees());
    setResources(mockDb.getResources());
    setAppointments(mockDb.getAppointments());
    setNotifications(mockDb.getNotifications());
    setAnalytics(mockDb.getAnalytics());

    // Theme initialization
    const storedTheme = localStorage.getItem('orbitops_theme') as 'dark' | 'light';
    if (storedTheme) {
      setTheme(storedTheme);
      document.documentElement.classList.toggle('dark', storedTheme === 'dark');
    } else {
      document.documentElement.classList.add('dark');
    }

    // Default current user is customer for testing
    const savedUser = localStorage.getItem('orbitops_current_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    } else {
      // Seed default as admin for wow factor first, or customer
      const defaultUser = mockDb.getUsers().find(u => u.role === 'admin') || null;
      setCurrentUser(defaultUser);
      if (defaultUser) localStorage.setItem('orbitops_current_user', JSON.stringify(defaultUser));
    }

    setIsLoaded(true);
  }, []);

  const refreshData = () => {
    setUsers(mockDb.getUsers());
    setEmployees(mockDb.getEmployees());
    setResources(mockDb.getResources());
    setAppointments(mockDb.getAppointments());
    setNotifications(mockDb.getNotifications());
    setAnalytics(mockDb.getAnalytics());
  };

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('orbitops_theme', nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const login = async (email: string): Promise<boolean> => {
    const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (foundUser) {
      setCurrentUser(foundUser);
      localStorage.setItem('orbitops_current_user', JSON.stringify(foundUser));
      
      // Send login notice
      sendNotification(
        foundUser.id,
        `Welcome back, ${foundUser.name}! Session started successfully.`,
        'confirmation'
      );
      return true;
    }
    return false;
  };

  const signUp = async (name: string, email: string, role: UserRole): Promise<boolean> => {
    const emailExists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (emailExists) return false;

    const id = `usr-${Math.random().toString(36).substr(2, 9)}`;
    // default avatars
    const avatars = [
      'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80'
    ];
    const avatar = avatars[Math.floor(Math.random() * avatars.length)];

    const newUser: User = { id, email, role, name, avatar };
    mockDb.createUser(newUser);

    // If registering as employee, seed employee details
    if (role === 'employee') {
      const empId = `emp-${Math.random().toString(36).substr(2, 9)}`;
      const newEmp: Employee = {
        id: empId,
        userId: id,
        name,
        email,
        avatar,
        skills: ['General Consulting'],
        experienceYears: 1,
        status: 'active',
        rating: 5.0,
        workloadScore: 0,
        roleTitle: 'Associate Partner',
        availability: [
          { day: 'Monday', slots: ['09:00', '10:00', '11:00', '14:00', '15:00'] },
          { day: 'Tuesday', slots: ['09:00', '10:00', '11:00', '14:00', '15:00'] },
          { day: 'Wednesday', slots: ['09:00', '10:00', '11:00', '14:00', '15:00'] },
          { day: 'Thursday', slots: ['09:00', '10:00', '11:00', '14:00', '15:00'] },
          { day: 'Friday', slots: ['09:00', '10:00', '11:00', '14:00', '15:00'] }
        ]
      };
      mockDb.updateEmployee(newEmp);
    }

    setUsers(mockDb.getUsers());
    setEmployees(mockDb.getEmployees());
    setCurrentUser(newUser);
    localStorage.setItem('orbitops_current_user', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('orbitops_current_user');
  };

  // Helper to switch roles instantly for dashboard previewing
  const switchUserRole = (role: UserRole) => {
    let targetUser = users.find(u => u.role === role);
    if (!targetUser) {
      // Create if doesn't exist
      if (role === 'admin') {
        targetUser = users.find(u => u.id === 'usr-admin') || users[0];
      } else if (role === 'employee') {
        targetUser = users.find(u => u.id === 'usr-emp1') || users[1];
      } else {
        targetUser = users.find(u => u.id === 'usr-cust') || users[5];
      }
    }
    setCurrentUser(targetUser || null);
    if (targetUser) {
      localStorage.setItem('orbitops_current_user', JSON.stringify(targetUser));
      sendNotification(
        targetUser.id,
        `Switched view to standard ${role.toUpperCase()} portal.`,
        'ai_insight'
      );
    }
  };

  const addBooking = async (
    bookingData: Omit<Appointment, 'id' | 'createdAt' | 'noShowProbability' | 'noShowRisk' | 'noShowInsights'>
  ): Promise<Appointment> => {
    // Perform simulated AI No-Show scoring
    // High probability if user has high cancellation count in history, or low experience employee, etc.
    const isLateNight = new Date(bookingData.startTime).getHours() >= 18;
    const isWeekend = new Date(bookingData.startTime).getDay() === 0 || new Date(bookingData.startTime).getDay() === 6;
    
    let prob = 0.05 + Math.random() * 0.15; // default low probability
    let risk: Appointment['noShowRisk'] = 'low';
    const insights: string[] = ['Standard booking slot'];

    if (isLateNight) {
      prob += 0.25;
      insights.push('Late evening slot historically has higher friction');
    }
    if (isWeekend) {
      prob += 0.15;
      insights.push('Weekend appointment increases variance in turnout');
    }
    if (bookingData.notes && bookingData.notes.length < 5) {
      prob += 0.1;
      insights.push('Very short user details provided');
    }

    if (prob > 0.6) {
      risk = 'high';
      insights.push('High-risk alert: Send double text-confirmations 24h prior');
    } else if (prob > 0.3) {
      risk = 'medium';
    }

    const id = `apt-${Math.random().toString(36).substr(2, 9)}`;
    const newApt: Appointment = {
      ...bookingData,
      id,
      createdAt: new Date().toISOString(),
      noShowProbability: parseFloat(prob.toFixed(2)),
      noShowRisk: risk,
      noShowInsights: insights
    };

    mockDb.createAppointment(newApt);
    
    // Create confirmations
    sendNotification(
      newApt.customerId,
      `Your booking for "${newApt.serviceType}" has been successfully requested.`,
      'confirmation'
    );
    sendNotification(
      'usr-admin',
      `New Booking Alert: ${newApt.customerName} scheduled ${newApt.serviceType} with ${newApt.employeeName}.`,
      'confirmation'
    );

    // Notify employee
    const empUser = users.find(u => u.name === newApt.employeeName);
    if (empUser) {
      sendNotification(
        empUser.id,
        `New assignment: You have been scheduled for "${newApt.serviceType}" with ${newApt.customerName} on ${new Date(newApt.startTime).toLocaleDateString()}.`,
        'confirmation'
      );
    }

    refreshData();
    return newApt;
  };

  const updateBookingStatus = (id: string, status: AppointmentStatus) => {
    const apt = appointments.find(a => a.id === id);
    if (apt) {
      const updated = { ...apt, status };
      mockDb.updateAppointment(updated);

      // Create notification
      let message = `Booking status updated to ${status.toUpperCase()} for "${apt.serviceType}".`;
      let type: Notification['type'] = 'confirmation';

      if (status === 'cancelled') {
        message = `Booking for "${apt.serviceType}" has been cancelled.`;
        type = 'cancellation';
        sendNotification('usr-admin', `${apt.customerName} cancelled their booking with ${apt.employeeName}.`, 'cancellation');
      }

      sendNotification(apt.customerId, message, type);
      
      const empUser = users.find(u => u.name === apt.employeeName);
      if (empUser) {
        sendNotification(empUser.id, `Schedule update: Appointment with ${apt.customerName} status changed to ${status.toUpperCase()}.`, type);
      }

      refreshData();
    }
  };

  const updateBookingDetails = (appointment: Appointment) => {
    mockDb.updateAppointment(appointment);
    refreshData();
  };

  const deleteBooking = (id: string) => {
    mockDb.deleteAppointment(id);
    refreshData();
  };

  const updateResource = (resource: Resource) => {
    mockDb.updateResource(resource);
    refreshData();
  };

  const updateEmployee = (employee: Employee) => {
    mockDb.updateEmployee(employee);
    refreshData();
  };

  const sendNotification = (userId: string, message: string, type: Notification['type']) => {
    const newNotif: Notification = {
      id: `notif-${Math.random().toString(36).substr(2, 9)}`,
      userId,
      message,
      read: false,
      type,
      createdAt: new Date().toISOString()
    };
    mockDb.createNotification(newNotif);
    refreshData();
  };

  const markRead = (id: string) => {
    mockDb.markNotificationRead(id);
    refreshData();
  };

  const markAllRead = () => {
    if (currentUser) {
      mockDb.markAllNotificationsRead(currentUser.id);
      refreshData();
    }
  };

  return (
    <DbContext.Provider
      value={{
        currentUser,
        users,
        employees,
        resources,
        appointments,
        notifications,
        analytics,
        isLoaded,
        theme,
        toggleTheme,
        login,
        signUp,
        logout,
        switchUserRole,
        addBooking,
        updateBookingStatus,
        updateBookingDetails,
        deleteBooking,
        updateResource,
        updateEmployee,
        sendNotification,
        markRead,
        markAllRead,
        refreshData
      }}
    >
      {children}
    </DbContext.Provider>
  );
};

export const useDb = () => {
  const context = useContext(DbContext);
  if (context === undefined) {
    throw new Error('useDb must be used within a DbProvider');
  }
  return context;
};
