'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useDb } from '../../context/DbContext';
import { Navbar } from '../../components/Navbar';
import { Employee, EmployeeAvailability, Appointment } from '../../types';
import { 
  Calendar as CalendarIcon, Clock, Award, Star, TrendingUp, 
  Settings, CheckCircle, Plus, AlertCircle, Sparkles, PlusCircle, Check 
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

export default function EmployeeDashboard() {
  const router = useRouter();
  const { currentUser, employees, appointments, updateEmployee, isLoaded, sendNotification } = useDb();

  const [activeDayTab, setActiveDayTab] = useState<'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday'>('Monday');
  const [newTimeSlot, setNewTimeSlot] = useState('09:00');

  // Redirect if not logged in or wrong role
  useEffect(() => {
    if (isLoaded && (!currentUser || currentUser.role !== 'employee')) {
      router.push('/auth');
    }
  }, [currentUser, isLoaded]);

  if (!isLoaded || !currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#030014] text-slate-400">
        <div className="flex flex-col items-center gap-2">
          <span className="h-8 w-8 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
          <span>Loading employee record...</span>
        </div>
      </div>
    );
  }

  // Find corresponding Employee profile in Db Context
  const empProfile = employees.find(e => e.userId === currentUser.id);

  if (!empProfile) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#030014] text-slate-400 space-y-4">
        <AlertCircle className="w-12 h-12 text-red-400" />
        <p>No associated employee profile record found for user {currentUser.name}.</p>
        <button onClick={() => router.push('/')} className="px-4 py-2 bg-white/5 border border-white/10 rounded">
          Back to Home
        </button>
      </div>
    );
  }

  // Filter appointments for this employee
  const employeeApts = appointments.filter(
    a => a.employeeName.toLowerCase().includes(empProfile.name.toLowerCase())
  );
  
  const upcomingApts = employeeApts.filter(a => a.status === 'confirmed' || a.status === 'pending');
  const completedApts = employeeApts.filter(a => a.status === 'completed');

  // Math for stats
  const totalCompleted = completedApts.length;
  const rating = empProfile.rating || 5.0;
  const experience = empProfile.experienceYears || 1;
  const totalRevenueGenerated = completedApts.reduce((sum, curr) => sum + (curr.price || 0), 0);

  // Manage Availability Toggle
  const toggleTimeSlot = (day: string, slot: string) => {
    const updatedAvailability = empProfile.availability.map((avail) => {
      if (avail.day === day) {
        const exists = avail.slots.includes(slot);
        const newSlots = exists 
          ? avail.slots.filter(s => s !== slot)
          : [...avail.slots, slot].sort();
        return { ...avail, slots: newSlots };
      }
      return avail;
    });

    updateEmployee({
      ...empProfile,
      availability: updatedAvailability as EmployeeAvailability[]
    });

    sendNotification(
      'usr-admin',
      `Schedule update: Employee ${empProfile.name} adjusted their availability slots for ${day}.`,
      'confirmation'
    );
  };

  const handleAddSlot = (day: string) => {
    const availForDay = empProfile.availability.find(a => a.day === day);
    if (availForDay?.slots.includes(newTimeSlot)) return;

    toggleTimeSlot(day, newTimeSlot);
  };

  // Mock workload chart data
  const workloadChartData = [
    { name: 'Mon', hours: upcomingApts.filter(a => new Date(a.startTime).getDay() === 1).length * 2 },
    { name: 'Tue', hours: upcomingApts.filter(a => new Date(a.startTime).getDay() === 2).length * 2 },
    { name: 'Wed', hours: upcomingApts.filter(a => new Date(a.startTime).getDay() === 3).length * 2 },
    { name: 'Thu', hours: upcomingApts.filter(a => new Date(a.startTime).getDay() === 4).length * 2 },
    { name: 'Fri', hours: upcomingApts.filter(a => new Date(a.startTime).getDay() === 5).length * 2 }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#030014]">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 w-full space-y-8">
        
        {/* WELCOME COLUMN */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-left">
          <div className="flex items-center gap-3">
            <img src={empProfile.avatar} alt={empProfile.name} className="w-12 h-12 rounded-xl object-cover border border-white/10" />
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-white">
                Welcome back, {empProfile.name}
              </h1>
              <p className="text-xs text-slate-400">
                {empProfile.roleTitle} • Management Console
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full border border-emerald-500/20 uppercase tracking-widest font-semibold font-mono">
              Status: ON SHIFT
            </span>
          </div>
        </div>

        {/* PERFORMANCE STATS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
          {[
            { label: 'Feedback Rating', value: `★ ${rating}`, change: 'Top 10% bracket', icon: <Star className="w-4 h-4 text-yellow-400" /> },
            { label: 'Operational Exp.', value: `${experience} Years`, change: 'Senior specialist', icon: <Award className="w-4 h-4 text-violet-400" /> },
            { label: 'Completed Jobs', value: totalCompleted, change: 'Lifetime checkups', icon: <CheckCircle className="w-4 h-4 text-emerald-400" /> },
            { label: 'Revenue Billed', value: `$${totalRevenueGenerated.toLocaleString()}`, change: 'Performance earnings', icon: <TrendingUp className="w-4 h-4 text-blue-400" /> }
          ].map((item, idx) => (
            <div key={idx} className="glass-card rounded-xl p-4 border border-white/5 bg-[#0a0822]/60">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{item.label}</span>
                {item.icon}
              </div>
              <h3 className="text-2xl font-extrabold text-white mt-1">{item.value}</h3>
              <p className="text-[9px] text-slate-400 mt-1">{item.change}</p>
            </div>
          ))}
        </div>

        {/* ASSIGNED SCHEDULE CALENDAR & AVAILABILITY MONITOR */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Calendar Shift Schedule */}
          <div className="lg:col-span-7 glass-card rounded-2xl p-6 border border-white/10 text-left">
            <div className="flex items-center gap-2 mb-6">
              <CalendarIcon className="w-5 h-5 text-violet-400" />
              <h2 className="text-lg font-bold text-white">Your Assigned Tasks & Appointments</h2>
            </div>

            {upcomingApts.length === 0 ? (
              <div className="text-center py-10 text-slate-500 text-xs">
                No upcoming assignments scheduled for this week.
              </div>
            ) : (
              <div className="space-y-4">
                {upcomingApts.map((apt) => (
                  <div key={apt.id} className="p-4 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-white/10 transition-colors">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded border uppercase bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                          {apt.status}
                        </span>
                        <span className="text-[10px] text-slate-500">Suite: {apt.resourceName}</span>
                      </div>
                      <h4 className="text-sm font-bold text-white">{apt.serviceType}</h4>
                      <p className="text-xs text-slate-400 font-light mt-0.5">👤 Client: {apt.customerName} ({apt.customerEmail})</p>
                      {apt.notes && (
                        <p className="text-[10px] text-slate-500 italic mt-1.5 bg-black/20 p-1.5 rounded border border-white/5">
                          📝 Notes: {apt.notes}
                        </p>
                      )}
                    </div>

                    <div className="text-left sm:text-right space-y-1">
                      <div className="flex sm:justify-end items-center gap-1 text-xs font-semibold text-violet-400">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{new Date(apt.startTime).toLocaleString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                      <p className="text-[10px] text-slate-500">
                        {new Date(apt.startTime).toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Availability Management Board */}
          <div className="lg:col-span-5 glass-card rounded-2xl p-6 border border-white/10 text-left">
            <h3 className="text-md font-bold text-white mb-4">Shift Availability Manager</h3>
            
            {/* Weekday Tab Switcher */}
            <div className="flex gap-1 overflow-x-auto pb-2 border-b border-white/5 mb-4">
              {['Monday', 'Wednesday', 'Friday'].map((day) => (
                <button
                  key={day}
                  onClick={() => setActiveDayTab(day as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    activeDayTab === day
                      ? 'bg-violet-600/20 text-violet-300 border border-violet-500/30'
                      : 'text-slate-400 hover:bg-white/5'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>

            {/* List of timeslots */}
            <div className="space-y-4">
              <div className="text-xs text-slate-400 mb-2">
                Click time slots below to toggle your availability. When highlighted, client bookings can be assigned automatically.
              </div>

              <div className="flex flex-wrap gap-2">
                {['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'].map((time) => {
                  const isAvailable = empProfile.availability
                    .find(a => a.day === activeDayTab)
                    ?.slots.includes(time);

                  return (
                    <button
                      key={time}
                      onClick={() => toggleTimeSlot(activeDayTab, time)}
                      className={`h-9 px-3.5 rounded-xl border text-xs font-bold font-mono flex items-center justify-center gap-1.5 transition-all ${
                        isAvailable
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 shadow-sm'
                          : 'bg-black/40 border-white/10 text-slate-400 hover:border-white/20'
                      }`}
                    >
                      {isAvailable ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Plus className="w-3.5 h-3.5 text-slate-500" />}
                      <span>{time}</span>
                    </button>
                  );
                })}
              </div>

              {/* Add Custom Hour block */}
              <div className="border-t border-white/5 pt-4 mt-4 flex items-center gap-2">
                <select
                  value={newTimeSlot}
                  onChange={(e) => setNewTimeSlot(e.target.value)}
                  className="bg-black/40 border border-white/10 rounded-lg px-2 h-9 text-xs text-white focus:outline-none focus:border-violet-500"
                >
                  <option className="bg-slate-900" value="08:00">08:00 AM</option>
                  <option className="bg-slate-900" value="09:00">09:00 AM</option>
                  <option className="bg-slate-900" value="10:00">10:00 AM</option>
                  <option className="bg-slate-900" value="13:00">01:00 PM</option>
                  <option className="bg-slate-900" value="14:00">02:00 PM</option>
                  <option className="bg-slate-900" value="18:00">06:00 PM</option>
                  <option className="bg-slate-900" value="19:00">07:00 PM</option>
                </select>

                <button
                  onClick={() => handleAddSlot(activeDayTab)}
                  className="h-9 px-3 bg-white/5 border border-white/10 hover:bg-white/10 text-xs font-bold text-white rounded-lg transition-colors flex items-center gap-1"
                >
                  <PlusCircle className="w-3.5 h-3.5 text-slate-400" />
                  <span>Add Slot Hour</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* WORKLOAD UTILIZATION & AI SHIFT RECOMMENDATIONS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Workload hours */}
          <div className="lg:col-span-6 glass-card rounded-2xl p-6 border border-white/10 text-left">
            <h3 className="text-sm font-bold text-white mb-4">Weekly Assigned Workload Hours</h3>
            <div className="h-44 text-slate-300">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={workloadChartData} margin={{ left: -30, right: 10, top: 10, bottom: 0 }}>
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={9} />
                  <YAxis stroke="#94a3b8" fontSize={9} />
                  <Tooltip contentStyle={{ backgroundColor: '#0f0c29', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: 10 }} />
                  <Bar dataKey="hours" name="Work Hours" fill="#7c3aed" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* AI Recommended Shift Opportunities */}
          <div className="lg:col-span-6 glass-card rounded-2xl p-6 border border-white/10 text-left flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <Sparkles className="w-4 h-4 text-violet-400 animate-pulse" />
                <h3 className="text-sm font-bold text-white">AI Shift-Bidding Recommendations</h3>
              </div>
              <p className="text-[11px] text-slate-400 mb-4">
                Peak capacity forecasting suggests picking up the following open hours to maximize operational efficiency.
              </p>

              <div className="space-y-2.5">
                {[
                  { title: 'Wednesday Afternoon slot (15:00 - 17:00)', reward: '+$190 potential billing', reason: 'High pediatrician booking queue predicted.' },
                  { title: 'Friday Late Evening (18:00 - 20:00)', reward: '+$140 potential billing', reason: 'High salon grooming demand forecasted.' }
                ].map((item, idx) => (
                  <div key={idx} className="p-3 bg-white/5 border border-white/5 rounded-xl text-xs space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-white">{item.title}</span>
                      <span className="text-[9px] font-bold text-emerald-400 uppercase font-mono">{item.reward}</span>
                    </div>
                    <p className="text-[10px] text-slate-500 font-light">{item.reason}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-[10px] text-slate-500 border-t border-white/5 pt-3 mt-4">
              💡 Bidding on recommended slots adjusts your schedule instantly inside the Admin database scheduler.
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
