'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useDb } from '../../context/DbContext';
import { Navbar } from '../../components/Navbar';
import { Appointment, Employee, Resource } from '../../types';
import { 
  Calendar, Clock, User, CheckCircle2, AlertTriangle, 
  MessageSquare, Sparkles, Send, Trash2, ArrowRight, BookOpen, Undo2 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CustomerPortal() {
  const router = useRouter();
  const { 
    currentUser, appointments, employees, resources, 
    addBooking, updateBookingStatus, isLoaded, sendNotification 
  } = useDb();

  // Redirect if not logged in or wrong role (just in case)
  useEffect(() => {
    if (isLoaded && !currentUser) {
      router.push('/auth');
    }
  }, [currentUser, isLoaded]);

  // Form States
  const [serviceType, setServiceType] = useState('Pediatric Health Checkup');
  const [selectedEmpId, setSelectedEmpId] = useState('');
  const [selectedResId, setSelectedResId] = useState('');
  const [startTime, setStartTime] = useState('');
  const [notes, setNotes] = useState('');
  const [formLoading, setFormLoading] = useState(false);

  // AI Sidebar States
  const [chatPrompt, setChatPrompt] = useState('');
  const [chatLog, setChatLog] = useState<{ role: 'user' | 'assistant', text: string, actionData?: any }[]>([]);
  const [chatLoading, setChatLoading] = useState(false);

  // Dynamic No-Show Predictor Preview
  const [predictedRisk, setPredictedRisk] = useState<{ prob: number; risk: 'low' | 'medium' | 'high'; recommendations: string[] }>({
    prob: 8,
    risk: 'low',
    recommendations: ['Standard calendar reminder email.']
  });

  // Seed default employee
  useEffect(() => {
    if (employees.length > 0 && !selectedEmpId) {
      setSelectedEmpId(employees[0].id);
    }
    if (resources.length > 0 && !selectedResId) {
      setSelectedResId(resources[0].id);
    }
  }, [employees, resources]);

  // Handle live calculation of no-show rate as form inputs change
  useEffect(() => {
    if (!startTime) return;
    const isLateNight = new Date(startTime).getHours() >= 17;
    const isWeekend = new Date(startTime).getDay() === 0 || new Date(startTime).getDay() === 6;
    
    let prob = 6;
    let risk: 'low' | 'medium' | 'high' = 'low';
    const recs = ['Standard confirmation ping.'];

    if (isLateNight) {
      prob += 22;
      recs.push('Verify phone number to receive confirmation text.');
    }
    if (isWeekend) {
      prob += 18;
      recs.push('Weekend buffer: Confirm slot 24 hours prior.');
    }
    if (notes.trim().length < 5) {
      prob += 12;
      recs.push('Provide extra details to reduce check-in drop rate.');
    }

    if (prob > 40) {
      risk = 'high';
      recs.unshift('⚠️ Requires deposit or active CC hold.');
    } else if (prob > 20) {
      risk = 'medium';
    }

    setPredictedRisk({ prob, risk, recommendations: recs });
  }, [startTime, notes]);

  if (!isLoaded || !currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#030014] text-slate-400">
        <div className="flex flex-col items-center gap-2">
          <span className="h-8 w-8 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
          <span>Loading portal profile...</span>
        </div>
      </div>
    );
  }

  // Filter appointments for this customer
  const customerBookings = appointments.filter(a => a.customerId === currentUser.id);
  const activeBookings = customerBookings.filter(a => a.status === 'confirmed' || a.status === 'pending');
  const pastBookings = customerBookings.filter(a => a.status === 'completed' || a.status === 'cancelled');

  const handleBook = async (e?: React.FormEvent, customData?: any) => {
    if (e) e.preventDefault();
    setFormLoading(true);

    const emp = employees.find(e => e.id === (customData?.employeeId || selectedEmpId));
    const res = resources.find(r => r.id === (customData?.resourceId || selectedResId));
    
    const pricingMap: Record<string, number> = {
      'Pediatric Health Checkup': 150,
      'Premium Haircut & Styling': 95,
      'AP Physics Review Session': 75,
      'Autonomous Fleet Route Audit': 240,
      'General Consultation': 80
    };

    const targetService = customData?.serviceType || serviceType;
    const targetStartTime = customData?.startTime || startTime;
    const targetNotes = customData?.notes || notes;

    if (!targetStartTime) {
      alert('Please select an appointment time.');
      setFormLoading(false);
      return;
    }

    // End time is default 1 hour later
    const end = new Date(new Date(targetStartTime).getTime() + 3600000).toISOString();

    try {
      await addBooking({
        customerId: currentUser.id,
        customerName: currentUser.name,
        customerEmail: currentUser.email,
        employeeId: emp?.id || employees[0].id,
        employeeName: emp?.name || employees[0].name,
        resourceId: res?.id || resources[0].id,
        resourceName: res?.name || resources[0].name,
        serviceType: targetService,
        startTime: new Date(targetStartTime).toISOString(),
        endTime: end,
        status: 'confirmed',
        notes: targetNotes,
        price: pricingMap[targetService] || 100
      });

      // Confetti Blast
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

      // Reset form
      setNotes('');
      setStartTime('');
    } catch (err) {
      console.error(err);
    } finally {
      setFormLoading(false);
    }
  };

  const handleChatSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatPrompt.trim()) return;

    const userText = chatPrompt;
    setChatLog(prev => [...prev, { role: 'user', text: userText }]);
    setChatPrompt('');
    setChatLoading(true);

    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'chat_agent',
          data: { prompt: userText }
        })
      });
      const data = await response.json();
      
      if (data.success && data.result) {
        setChatLog(prev => [...prev, { 
          role: 'assistant', 
          text: data.result.responseMessage,
          actionData: data.result.action === 'book' ? data.result.parameters : null
        }]);
      } else {
        setChatLog(prev => [...prev, { role: 'assistant', text: 'Sorry, I had trouble parsing that command.' }]);
      }
    } catch (err) {
      setChatLog(prev => [...prev, { role: 'assistant', text: 'Connection error to NVIDIA NIM engine.' }]);
    } finally {
      setChatLoading(false);
    }
  };

  const executeAIAction = (actionParams: any) => {
    // Match employee by name
    const emp = employees.find(e => e.name.toLowerCase().includes(actionParams.employeeName.toLowerCase())) || employees[0];
    // Match resource by matching type
    let res = resources[0];
    if (actionParams.serviceType.toLowerCase().includes('pediatric')) {
      res = resources.find(r => r.id === 'res-room101') || resources[0];
    } else if (actionParams.serviceType.toLowerCase().includes('hair') || actionParams.serviceType.toLowerCase().includes('styling')) {
      res = resources.find(r => r.id === 'res-salon3') || resources[0];
    } else if (actionParams.serviceType.toLowerCase().includes('physics')) {
      res = resources.find(r => r.id === 'res-lab') || resources[0];
    }

    handleBook(undefined, {
      serviceType: actionParams.serviceType,
      employeeId: emp.id,
      resourceId: res.id,
      startTime: actionParams.startTime,
      notes: actionParams.notes
    });

    setChatLog(prev => [...prev, { 
      role: 'assistant', 
      text: `✅ Action Executed! I have registered your booking for a **${actionParams.serviceType}** with **${emp.name}**.` 
    }]);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#030014]">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column - Bookings Lists & Booking Form */}
        <div className="lg:col-span-8 space-y-8 text-left">
          
          {/* Active Bookings list */}
          <div className="glass-card rounded-2xl p-6 border border-white/10 relative overflow-hidden">
            <div className="flex items-center gap-2 mb-6">
              <Calendar className="w-5 h-5 text-emerald-400" />
              <h2 className="text-xl font-bold text-white">Your Scheduled Bookings</h2>
            </div>

            {activeBookings.length === 0 ? (
              <div className="text-center py-8 text-slate-500 text-sm">
                No active bookings scheduled. Use the form below or chat agent to book one.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeBookings.map((apt) => (
                  <div key={apt.id} className="bg-white/5 border border-white/5 rounded-xl p-4 flex flex-col justify-between space-y-4 hover:border-white/15 transition-all">
                    <div>
                      <div className="flex justify-between items-start">
                        <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 uppercase tracking-wide">
                          {apt.status}
                        </span>
                        <span className="text-xs text-slate-500 font-mono">
                          ${apt.price}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-white mt-2">{apt.serviceType}</h3>
                      <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                        <User className="w-3 h-3 text-slate-500" /> Specialist: {apt.employeeName}
                      </p>
                      
                      <div className="mt-2.5 space-y-1 text-[11px] text-slate-400">
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-violet-400" />
                          <span>{new Date(apt.startTime).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</span>
                        </div>
                        <div className="text-slate-500 text-[10px]">
                          📍 Location: {apt.resourceName || 'Assigned Suite'}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 border-t border-white/5 pt-3 mt-2">
                      {/* Cancel Button */}
                      <button
                        onClick={() => updateBookingStatus(apt.id, 'cancelled')}
                        className="flex-1 inline-flex justify-center items-center gap-1 py-1.5 px-2 bg-red-500/10 hover:bg-red-500/25 border border-red-500/20 text-red-400 rounded-lg text-xs font-medium transition-colors"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Cancel Booking</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Book Appointment Form */}
          <div className="glass-card rounded-2xl p-6 border border-white/10 relative">
            <div className="flex items-center gap-2 mb-6">
              <BookOpen className="w-5 h-5 text-violet-400" />
              <h2 className="text-xl font-bold text-white font-sans">Request New Appointment</h2>
            </div>

            <form onSubmit={handleBook} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Fields Group */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Select Service</label>
                  <select
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full h-10 bg-black/40 border border-white/10 rounded-xl px-3 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors"
                  >
                    <option className="bg-slate-900" value="Pediatric Health Checkup">🩺 Pediatric Health Checkup ($150)</option>
                    <option className="bg-slate-900" value="Premium Haircut & Styling">💈 Premium Haircut & Styling ($95)</option>
                    <option className="bg-slate-900" value="AP Physics Review Session">🎓 AP Physics Review Session ($75)</option>
                    <option className="bg-slate-900" value="Autonomous Fleet Route Audit">🚗 Autonomous Fleet Route Audit ($240)</option>
                    <option className="bg-slate-900" value="General Consultation">💼 General Consultation ($80)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Assigned Specialist</label>
                  <select
                    value={selectedEmpId}
                    onChange={(e) => setSelectedEmpId(e.target.value)}
                    className="w-full h-10 bg-black/40 border border-white/10 rounded-xl px-3 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors"
                  >
                    {employees.map((emp) => (
                      <option key={emp.id} className="bg-slate-900" value={emp.id}>
                        {emp.name} ({emp.roleTitle} - ★{emp.rating})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Resource Suite / Station</label>
                  <select
                    value={selectedResId}
                    onChange={(e) => setSelectedResId(e.target.value)}
                    className="w-full h-10 bg-black/40 border border-white/10 rounded-xl px-3 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors"
                  >
                    {resources.map((res) => (
                      <option key={res.id} className="bg-slate-900" value={res.id}>
                        {res.name} (Cap. {res.capacity})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Date & Interactive No-Show Predictor Preview */}
              <div className="space-y-4 flex flex-col justify-between">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Date & Time</label>
                  <input
                    type="datetime-local"
                    required
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full h-10 bg-black/40 border border-white/10 rounded-xl px-3 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors"
                    id="booking-time-input"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Additional Notes</label>
                  <input
                    type="text"
                    placeholder="E.g. annual physical checkup guidelines..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full h-10 bg-black/40 border border-white/10 rounded-xl px-3 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors"
                    id="booking-notes-input"
                  />
                </div>

                {/* AI Score preview widget */}
                {startTime && (
                  <div className="p-3.5 rounded-xl border border-white/5 bg-violet-600/5">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-bold text-violet-300 flex items-center gap-1 uppercase tracking-wider">
                        <Sparkles className="w-3.5 h-3.5" /> Live NIM No-Show Predictor
                      </span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border uppercase ${
                        predictedRisk.risk === 'low' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                        predictedRisk.risk === 'medium' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' :
                        'bg-red-500/10 text-red-400 border-red-500/20'
                      }`}>
                        {predictedRisk.prob}% Prob
                      </span>
                    </div>
                    <div className="space-y-1">
                      {predictedRisk.recommendations.map((rec, idx) => (
                        <p key={idx} className="text-[10px] text-slate-400 flex items-center gap-1 text-left">
                          • {rec}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Submit Row */}
              <div className="md:col-span-2 pt-2 border-t border-white/5">
                <button
                  type="submit"
                  disabled={formLoading}
                  className="w-full h-11 bg-gradient-to-r from-violet-600 to-emerald-500 hover:opacity-95 disabled:opacity-50 text-white rounded-xl text-sm font-semibold flex items-center justify-center gap-2 shadow-lg"
                  id="book-submit-btn"
                >
                  {formLoading ? (
                    <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Confirm Appointment Request</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Past Bookings history logs */}
          <div className="glass-card rounded-2xl p-6 border border-white/10 relative">
            <h3 className="text-md font-bold text-white mb-4">Past Bookings & Operational History</h3>
            
            {pastBookings.length === 0 ? (
              <p className="text-xs text-slate-500">No completed or cancelled appointments recorded.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="text-[10px] uppercase text-slate-500 border-b border-white/5">
                    <tr>
                      <th className="py-2.5">Service Type</th>
                      <th>Specialist</th>
                      <th>Scheduled Date</th>
                      <th>Price</th>
                      <th>Turnout Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {pastBookings.map((apt) => (
                      <tr key={apt.id} className="hover:bg-white/5">
                        <td className="py-3 font-semibold text-white">{apt.serviceType}</td>
                        <td>{apt.employeeName}</td>
                        <td>{new Date(apt.startTime).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                        <td>${apt.price}</td>
                        <td>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold border uppercase ${
                            apt.status === 'completed' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                            'bg-red-500/10 text-red-400 border-red-500/20'
                          }`}>
                            {apt.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Conversational Agent Chat Panel */}
        <div className="lg:col-span-4 glass-card rounded-2xl border border-white/10 p-4 h-[600px] flex flex-col justify-between text-left">
          <div className="border-b border-white/5 pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-violet-400 animate-pulse" />
              <h2 className="text-sm font-bold text-white">NIM Conversational Assistant</h2>
            </div>
            <p className="text-[10px] text-slate-500 mt-1 font-light">
              Submit commands: *"Book consultation tomorrow at 5pm"* or *"Find available slots on Friday"*
            </p>
          </div>

          {/* Chat Logs */}
          <div className="flex-1 overflow-y-auto my-3 space-y-3.5 pr-1 font-sans text-xs">
            <div className="bg-violet-600/10 border border-violet-500/10 rounded-xl p-3 text-slate-300">
              👋 Hello! I am the OrbitOps Scheduling Agent. Tell me what service you would like to book and when, and I will queue it up!
            </div>
            
            {chatLog.map((log, idx) => (
              <div key={idx} className={`flex flex-col ${log.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`p-2.5 rounded-xl max-w-[85%] border leading-relaxed ${
                  log.role === 'user' 
                    ? 'bg-white/5 border-white/15 text-white' 
                    : 'bg-violet-950/40 border-violet-500/10 text-slate-200'
                }`}>
                  {log.text}
                </div>

                {/* If assistant returned book instructions, render actionable confirmation card */}
                {log.role === 'assistant' && log.actionData && (
                  <div className="mt-2 w-[85%] bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-3 space-y-3">
                    <div className="text-[10px] font-bold text-emerald-400 flex items-center gap-1 uppercase">
                      <Sparkles className="w-3.5 h-3.5" /> Click to execute scheduler action
                    </div>
                    <div className="text-[11px] text-slate-300 space-y-1">
                      <p>📋 **Service:** {log.actionData.serviceType}</p>
                      <p>👤 **Specialist:** {log.actionData.employeeName}</p>
                      <p>🕒 **Time:** {new Date(log.actionData.startTime).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</p>
                    </div>
                    <button
                      onClick={() => executeAIAction(log.actionData)}
                      className="w-full py-1.5 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-lg text-xs transition-colors flex items-center justify-center gap-1"
                    >
                      <span>Confirm & Book Appointment</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            ))}

            {chatLoading && (
              <div className="flex items-center gap-1.5 text-slate-500 italic">
                <span className="h-3 w-3 border-2 border-slate-500 border-t-transparent rounded-full animate-spin" />
                <span>NIM Agent parsing speech...</span>
              </div>
            )}
          </div>

          {/* Input Form */}
          <form onSubmit={handleChatSend} className="flex gap-2 pt-2 border-t border-white/5">
            <input
              type="text"
              placeholder="Ask agent to book something..."
              value={chatPrompt}
              onChange={(e) => setChatPrompt(e.target.value)}
              className="flex-1 h-9 bg-black/40 border border-white/10 rounded-lg px-3 text-xs text-white focus:outline-none focus:border-violet-500 transition-colors"
              id="chat-input"
            />
            <button
              type="submit"
              className="h-9 w-9 bg-violet-600 hover:bg-violet-500 text-white rounded-lg flex items-center justify-center transition-colors"
              id="chat-send-btn"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
