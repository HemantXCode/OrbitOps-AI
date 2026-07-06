'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Navbar } from '../components/Navbar';
import { useDb } from '../context/DbContext';
import { 
  Sparkles, Calendar, Users, Cpu, ShieldCheck, Zap, 
  ArrowRight, MessageSquare, Play, HelpCircle, CheckCircle, BarChart3, TrendingUp 
} from 'lucide-react';

export default function LandingPage() {
  const router = useRouter();
  const { currentUser } = useDb();
  const [activeTab, setActiveTab] = useState<'optimizer' | 'noshow' | 'forecast'>('optimizer');
  
  // Interactive pricing calculator state
  const [bookingCount, setBookingCount] = useState(500);
  
  // AI Sandbox state
  const [sandboxPrompt, setSandboxPrompt] = useState('Book a consultation tomorrow after 4 PM');
  const [sandboxResponse, setSandboxResponse] = useState<string>('');
  const [sandboxLoading, setSandboxLoading] = useState(false);
  const [selectedIndustry, setSelectedIndustry] = useState('Healthcare');

  const industries = [
    { name: 'Healthcare', icon: '🩺', desc: 'Auto-allocate doctors, predict patient no-shows, and reserve specialized examination rooms.' },
    { name: 'Professional Services', icon: '💼', desc: 'Match client consultants based on skillset, track utilization hours, and manage calendar conflicts.' },
    { name: 'Education & Tutoring', icon: '🎓', desc: 'Schedule classes, match tutors with students, and forecast exam-season peak booking demands.' },
    { name: 'Salons & Personal Care', icon: '💈', desc: 'Track stylist workloads, balance station rentals, and send automated confirmation texts.' },
    { name: 'Autonomous Car Rentals', icon: '🚗', desc: 'Coordinate electric fleet charging windows, manage cleaning schedules, and optimize vehicle capacity.' }
  ];

  const handleSandboxSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sandboxPrompt.trim()) return;
    setSandboxLoading(true);
    setSandboxResponse('');

    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'chat_agent',
          data: { prompt: sandboxPrompt }
        })
      });
      const data = await res.json();
      if (data.success) {
        setSandboxResponse(data.result.responseMessage);
      } else {
        setSandboxResponse('Error running inference. Please try again.');
      }
    } catch (err) {
      setSandboxResponse('Failed to contact NVIDIA NIM backend. Simulated mode fallback unavailable.');
    } finally {
      setSandboxLoading(false);
    }
  };

  // Pricing math
  const pricePerBooking = 0.15;
  const estimatedSavings = Math.round(bookingCount * 4.25);
  const subscriptionCost = Math.max(29, Math.round(bookingCount * pricePerBooking));

  return (
    <div className="flex flex-col min-h-screen bg-[#030014]">
      {/* Background ambient glowing spheres */}
      <div className="absolute top-0 left-1/4 -z-10 h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-[120px] animate-pulse-slow" />
      <div className="absolute top-1/3 right-1/4 -z-10 h-[600px] w-[600px] rounded-full bg-emerald-500/5 blur-[150px] animate-pulse-slow" />

      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative px-6 pt-16 pb-20 md:pt-24 md:pb-28 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column Text */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-300">
                <Sparkles className="h-3 w-3 text-violet-400" />
                <span>Powered by NVIDIA NIM Inference Models</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
                Intelligent Scheduling &{' '}
                <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-emerald-400 bg-clip-text text-transparent">
                  Workforce Optimization
                </span>
              </h1>
              <p className="text-lg md:text-xl text-slate-400 font-light max-w-xl">
                OrbitOps AI streamlines client bookings, skill-based employee assignments, and capacity planning. Backed by predictive models to eliminate appointment no-shows.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href={currentUser ? '/admin' : '/auth'}
                  className="inline-flex items-center gap-2 h-12 bg-gradient-to-r from-violet-600 to-emerald-500 hover:from-violet-500 hover:to-emerald-400 px-6 rounded-xl text-sm font-semibold text-white transition-all shadow-lg hover:shadow-emerald-500/10"
                >
                  <span>Launch Live Platform</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#ai-playground"
                  className="inline-flex items-center justify-center h-12 border border-white/10 bg-white/5 hover:bg-white/10 px-6 rounded-xl text-sm font-semibold text-slate-300 transition-colors"
                >
                  <Play className="h-4 w-4 mr-2 text-emerald-400" />
                  Try AI Playground
                </a>
              </div>

              {/* Minimal stats under hero */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/5 max-w-lg">
                <div>
                  <div className="text-2xl font-bold text-white">99.4%</div>
                  <div className="text-xs text-slate-500 uppercase">Scheduling Uptime</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-emerald-400">10x</div>
                  <div className="text-xs text-slate-500 uppercase">Faster Allocation</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-violet-400">-72%</div>
                  <div className="text-xs text-slate-500 uppercase">No-Show Rates</div>
                </div>
              </div>
            </div>

            {/* Right Column Interactive Preview */}
            <div className="lg:col-span-5 relative">
              <div className="glass-card rounded-2xl p-6 glow-indigo relative overflow-hidden border border-white/10">
                {/* Decorative dots */}
                <div className="absolute top-3 left-4 flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                </div>
                <div className="text-right text-[10px] text-slate-500 font-mono mb-4">orbitops-dashboard-v1.json</div>

                {/* Dashboard Widget Preview */}
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                        <Users className="w-4 h-4" />
                      </div>
                      <div className="text-left">
                        <p className="text-xs text-slate-400">Workforce Utilization</p>
                        <p className="text-lg font-bold text-white">78.2%</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      Optimized
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-violet-400 animate-pulse" />
                        <span className="text-xs font-semibold text-violet-300">NVIDIA NIM Predictor</span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-500">No-Show Risk Assessment</span>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-400 font-medium">Jane Smith (First-time customer)</span>
                        <span className="text-red-400 font-bold bg-red-500/10 px-2 py-0.5 rounded border border-red-500/25 text-xs">
                          72% Prob.
                        </span>
                      </div>
                      <div className="text-xs text-left bg-violet-500/5 p-2 rounded-lg border border-violet-500/10 text-slate-400">
                        💡 **Recommendation:** Push SMS double-confirmation link 2 hours before schedule to resolve occupancy vacancy.
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 text-left">
                    <p className="text-xs text-slate-400 mb-1">Capacity Optimization Suggestion</p>
                    <p className="text-sm font-semibold text-slate-200">
                      "Underutilization bottleneck in **Clinical Room 102** detected between 9 AM - 11 AM Thursdays. Shift Dr. Jenkins availability."
                    </p>
                  </div>
                </div>
              </div>

              {/* Backglow accent */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl -z-10" />
            </div>
          </div>
        </section>

        {/* AI PLAYGROUND SECTION */}
        <section id="ai-playground" className="py-20 bg-slate-950/40 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Interactive AI Copilot Playground</h2>
              <p className="text-slate-400 mt-3 font-light">
                Experience how our scheduling engine converts natural language prompts and customer histories into optimized system actions.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left Sandbox Column */}
              <div className="lg:col-span-5 flex flex-col justify-between glass-card p-6 rounded-2xl border border-white/10">
                <div>
                  <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                    <Cpu className="w-5 h-5 text-emerald-400" />
                    Conversational Agent Interface
                  </h3>
                  <p className="text-xs text-slate-400 mb-4">
                    Send instructions to the scheduler. Standard examples:
                  </p>
                  
                  <div className="space-y-2 mb-6 text-left">
                    {[
                      'Book a consultation tomorrow after 4 PM',
                      'Schedule a physics review with David Chen this Friday',
                      'Cancel Elena Rostova shift on Sunday',
                      'Find available slots in Room 101 next Monday'
                    ].map((sample, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSandboxPrompt(sample)}
                        className="w-full text-left p-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-slate-300 font-mono transition-colors border border-white/5"
                      >
                        ⚡ {sample}
                      </button>
                    ))}
                  </div>
                </div>

                <form onSubmit={handleSandboxSubmit} className="space-y-3">
                  <div className="relative">
                    <input
                      type="text"
                      value={sandboxPrompt}
                      onChange={(e) => setSandboxPrompt(e.target.value)}
                      placeholder="Type scheduling request..."
                      className="w-full h-11 bg-black/40 border border-white/15 rounded-xl px-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 transition-colors"
                      id="sandbox-input"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={sandboxLoading}
                    className="w-full h-11 bg-violet-600 hover:bg-violet-500 disabled:bg-violet-800 text-white rounded-xl text-sm font-semibold flex items-center justify-center gap-2 shadow-lg transition-colors"
                    id="sandbox-submit-btn"
                  >
                    {sandboxLoading ? (
                      <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>Run NVIDIA NIM Command</span>
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Right Response Column */}
              <div className="lg:col-span-7 bg-[#0b081e] border border-white/10 rounded-2xl p-6 flex flex-col justify-between font-mono text-left">
                <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
                  <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-violet-500" />
                    Inference Output Log
                  </span>
                  <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    STATUS: OK
                  </span>
                </div>

                <div className="flex-1 min-h-[180px] text-sm text-slate-300">
                  {sandboxLoading ? (
                    <div className="flex flex-col items-center justify-center h-full space-y-2 text-slate-400 text-xs">
                      <span className="h-6 w-6 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
                      <span>Synthesizing natural language command...</span>
                    </div>
                  ) : sandboxResponse ? (
                    <div className="space-y-4">
                      <div className="text-violet-300 font-semibold">{`>> Received System Action Request:`}</div>
                      <div className="bg-black/30 p-3 rounded-lg border border-white/5 text-xs font-sans text-slate-400">
                        {sandboxResponse}
                      </div>
                      <div className="text-xs text-slate-500">
                        🤖 Model returns structured instructions that get routed directly to the appointment databases.
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-slate-500 text-xs">
                      <span>Type or click a prompt on the left, then run the command to view structured operations output.</span>
                    </div>
                  )}
                </div>

                <div className="border-t border-white/5 pt-3 mt-4 text-[10px] text-slate-500 flex justify-between">
                  <span>API: POST /api/ai</span>
                  <span>Model: meta/llama-3.1-70b-instruct</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CORE CAPABILITIES (OPTIMIZER / NO SHOW / DEMAND FORECAST) */}
        <section id="overview" className="py-20 max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Full-Spectrum Core Modules</h2>
            <p className="text-slate-400 mt-3 font-light">
              Discover how OrbitOps AI acts as your workforce copilot to automate complex allocation tasks.
            </p>
          </div>

          {/* Selector Tabs */}
          <div className="flex justify-center gap-2 mb-10">
            {[
              { id: 'optimizer', label: 'Workforce Optimizer', desc: 'Shift Balancing' },
              { id: 'noshow', label: 'No-Show Engine', desc: 'Predict Attendance' },
              { id: 'forecast', label: 'Demand Forecaster', desc: 'Capacity Planning' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl border transition-all text-left ${
                  activeTab === tab.id
                    ? 'border-violet-500 bg-violet-600/10 text-white shadow-md'
                    : 'border-white/5 bg-white/5 text-slate-400 hover:bg-white/10'
                }`}
              >
                <p className="text-sm font-semibold">{tab.label}</p>
                <p className="text-[10px] text-slate-500 font-light">{tab.desc}</p>
              </button>
            ))}
          </div>

          {/* Active Tab Screen */}
          <div className="glass-card rounded-2xl p-8 border border-white/10 text-left">
            {activeTab === 'optimizer' && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-7 space-y-4">
                  <div className="h-10 w-10 rounded-xl bg-violet-500/20 flex items-center justify-center text-violet-400">
                    <Users className="w-5 h-5" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Smart Skill-Based Shift Allocations</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Automatically balance employee workloads and match job qualifications. The optimizer reviews staff experience, current workloads, and past rating performance to assign bookings to the most qualified available operator.
                  </p>
                  <ul className="space-y-2 text-sm text-slate-300 font-sans">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      Prevents staff burn-out via interactive workload quotas.
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      Dynamic rescheduling if an employee flags leave of absence.
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      Direct calendar notifications with mapping directions.
                    </li>
                  </ul>
                </div>
                <div className="md:col-span-5 bg-black/40 rounded-xl p-4 border border-white/5 font-mono text-xs">
                  <div className="text-slate-400 border-b border-white/5 pb-2 mb-2 font-bold">Optimization Algorithm Log</div>
                  <div className="space-y-2 text-slate-300">
                    <div className="flex justify-between"><span className="text-slate-500">[09:12]</span> <span>Fetching active crew registry...</span></div>
                    <div className="flex justify-between"><span className="text-slate-500">[09:12]</span> <span className="text-emerald-400">4 active specialists detected.</span></div>
                    <div className="flex justify-between"><span className="text-slate-500">[09:13]</span> <span>Evaluating credentials for Pediatric booking...</span></div>
                    <div className="flex justify-between"><span className="text-slate-500">[09:13]</span> <span>Recommended match: Dr. Sarah Jenkins (12y exp)</span></div>
                    <div className="flex justify-between"><span className="text-slate-500">[09:13]</span> <span className="text-violet-400">Assigning Clinical Room 101. Conflict resolved.</span></div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'noshow' && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-7 space-y-4">
                  <div className="h-10 w-10 rounded-xl bg-red-500/20 flex items-center justify-center text-red-400">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">No-Show Prediction Engine</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Protect revenues using predictive behavioral analytics. Our models evaluate booking patterns, cancellation history, and appointment characteristics to tag reservation drop risk.
                  </p>
                  <ul className="space-y-2 text-sm text-slate-300">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      Flags reservations as Low, Medium, or High risk profiles.
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      Triggers automated text text confirmations for high-risk flags.
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      Recommends resource overbooking strategies to preserve revenues.
                    </li>
                  </ul>
                </div>
                <div className="md:col-span-5 bg-black/40 rounded-xl p-4 border border-white/5">
                  <p className="text-xs text-slate-400 font-mono mb-2">RISK SCORE DISTRIBUTION</p>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs text-slate-300 mb-1"><span>Standard Appointments</span> <span>Low Risk</span></div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-emerald-400 h-full w-[75%]" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs text-slate-300 mb-1"><span>First-time clients</span> <span>Medium Risk</span></div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-yellow-400 h-full w-[20%]" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs text-slate-300 mb-1"><span>Late Night / Multi-cancellations</span> <span>High Risk</span></div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-red-400 h-full w-[5%]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'forecast' && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-7 space-y-4">
                  <div className="h-10 w-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Capacity & Demand Forecasting</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Forecast peak visitor hours and organize staffing resources preemptively. Our forecasting tool projects volume capacity requirements by evaluating historic weekly and seasonal booking patterns.
                  </p>
                  <ul className="space-y-2 text-sm text-slate-300">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      Provides resource bottleneck alerts (e.g. room or equipment shortages).
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      Generates staffing levels and shifts based on predicted loads.
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      Projects multi-month revenue streams matching capacity.
                    </li>
                  </ul>
                </div>
                <div className="md:col-span-5 bg-black/40 rounded-xl p-4 border border-white/5 flex flex-col justify-center items-center">
                  <TrendingUp className="w-8 h-8 text-emerald-400 mb-2 animate-bounce" />
                  <p className="text-lg font-bold text-white">Capacity Forecasting Score</p>
                  <p className="text-3xl font-extrabold text-emerald-400 mt-1">84%</p>
                  <p className="text-xs text-slate-500 mt-2 text-center">
                    Optimized capacity reduces overhead cost by 18% weekly.
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* TARGET INDUSTRIES SHOWCASE */}
        <section id="features" className="py-20 bg-slate-950/20 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left text Column */}
              <div className="lg:col-span-4 space-y-4 text-left">
                <h2 className="text-3xl md:text-4xl font-bold">Tailored to Your Industry</h2>
                <p className="text-slate-400 leading-relaxed font-light">
                  OrbitOps AI scales across diverse service industries. Toggle below to see specific operational templates.
                </p>
                <div className="flex flex-col gap-2 pt-4">
                  {industries.map((ind) => (
                    <button
                      key={ind.name}
                      onClick={() => setSelectedIndustry(ind.name)}
                      className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-left text-sm font-semibold transition-colors ${
                        selectedIndustry === ind.name
                          ? 'bg-gradient-to-r from-violet-600/20 to-emerald-500/20 border border-white/10 text-white'
                          : 'text-slate-400 hover:bg-white/5 border border-transparent'
                      }`}
                    >
                      <span className="text-lg">{ind.icon}</span>
                      <span>{ind.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Right Showcase Column */}
              <div className="lg:col-span-8">
                <div className="glass-card rounded-2xl p-8 border border-white/10 text-left h-full min-h-[300px] flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold text-emerald-400 tracking-widest uppercase">
                      Operational Schema Template
                    </span>
                    <h3 className="text-2xl font-bold text-white mt-2">
                      {selectedIndustry} Scheduling Engine
                    </h3>
                    <p className="text-slate-300 mt-4 leading-relaxed">
                      {industries.find(i => i.name === selectedIndustry)?.desc}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 mt-8 border-t border-white/5">
                    <div className="bg-white/5 p-3 rounded-lg border border-white/5 text-xs text-slate-400">
                      🔐 **Supabase RBAC Role**<br />
                      Mapped dynamically to domain
                    </div>
                    <div className="bg-white/5 p-3 rounded-lg border border-white/5 text-xs text-slate-400">
                      📅 **Resource Sync**<br />
                      Locks matching room/asset
                    </div>
                    <div className="bg-white/5 p-3 rounded-lg border border-white/5 text-xs text-slate-400">
                      ⚡ **NVIDIA NIM Trigger**<br />
                      Computes optimal staff slot
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING SLIDER INTERACTIVE */}
        <section id="pricing" className="py-20 max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Predictable, Success-Based Pricing</h2>
            <p className="text-slate-400 mt-3 font-light">
              Pay as you scale. Adjust the slider to estimate monthly fees and operational cost savings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
            {/* Slider Widget */}
            <div className="md:col-span-7 glass-card p-8 rounded-2xl border border-white/10 text-left space-y-6">
              <div>
                <label className="text-sm font-semibold text-slate-300 flex justify-between">
                  <span>Estimated Monthly Bookings</span>
                  <span className="text-emerald-400 font-mono font-bold text-base">{bookingCount} appointments</span>
                </label>
                <input
                  type="range"
                  min="100"
                  max="5000"
                  step="100"
                  value={bookingCount}
                  onChange={(e) => setBookingCount(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer mt-3 accent-violet-500"
                  id="pricing-slider"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                  <span>100</span>
                  <span>2,500</span>
                  <span>5,000</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <p className="text-xs text-slate-500 uppercase">Estimated Monthly Savings</p>
                  <p className="text-2xl font-extrabold text-emerald-400 mt-1">${estimatedSavings.toLocaleString()}</p>
                  <p className="text-[10px] text-slate-500 mt-1">Fewer no-shows & optimized staff allocation</p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <p className="text-xs text-slate-500 uppercase">Interactive Pay-As-You-Scale</p>
                  <p className="text-2xl font-extrabold text-violet-400 mt-1">${subscriptionCost.toLocaleString()}/mo</p>
                  <p className="text-[10px] text-slate-500 mt-1">Flat rate of $0.15 per booking transaction</p>
                </div>
              </div>
            </div>

            {/* Flat Card Plan */}
            <div className="md:col-span-5 bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] p-8 rounded-2xl border border-white/10 text-left relative overflow-hidden shadow-2xl">
              <div className="absolute top-4 right-4 bg-emerald-400 text-black font-extrabold text-[9px] px-2 py-0.5 rounded uppercase tracking-wider">
                Popular
              </div>
              <h3 className="text-xl font-bold text-white">OrbitOps Scale Plan</h3>
              <p className="text-xs text-slate-300 mt-1">All features included, ready to optimize.</p>
              
              <div className="my-6">
                <span className="text-4xl font-extrabold text-white">${subscriptionCost}</span>
                <span className="text-slate-300 text-xs">/month</span>
              </div>

              <ul className="space-y-3 text-xs text-slate-200 border-t border-white/10 pt-4 mb-6">
                <li className="flex items-center gap-2">✔️ Full NVIDIA NIM Predictors</li>
                <li className="flex items-center gap-2">✔️ Unlimited Room & Resource Management</li>
                <li className="flex items-center gap-2">✔️ Supabase Database Synced Setup</li>
                <li className="flex items-center gap-2">✔️ Unlimited Customer Booking Access</li>
                <li className="flex items-center gap-2">✔️ 24/7 Operations AI Copilot Support</li>
              </ul>

              <Link
                href={currentUser ? '/admin' : '/auth'}
                className="w-full inline-flex h-11 items-center justify-center bg-white text-[#24243e] font-bold rounded-xl text-sm transition-all hover:bg-slate-100"
              >
                Start Demonstrating
              </Link>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-20 bg-slate-950/40 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-12">Trusted by Operations Teams</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              {[
                { name: 'Dr. Evelyn Martinez', role: 'Clinic Director, HealthLink', text: 'OrbitOps AI predicted patient no-shows with remarkable precision. By shifting automated WhatsApp confirmations, we cut slot vacancies by 42% in six weeks.', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80' },
                { name: 'Raymond Vance', role: 'COO, DriveCharge Fleet', text: 'Car rental fleet logistics require precise charging windows. Using the NVIDIA NIM capacity optimizer, our Tesla routes are clean, charged, and utilized efficiently.', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80' },
                { name: 'Sasha Petrova', role: 'Owner, Starlight Beauty', text: 'Stylists love the balance score notifications. They feel their workloads are finally balanced, and client bookings are double what they were under manual calendars.', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80' }
              ].map((test, idx) => (
                <div key={idx} className="glass-card p-6 rounded-2xl border border-white/10 space-y-4">
                  <p className="text-sm text-slate-300 font-light italic leading-relaxed">
                    "{test.text}"
                  </p>
                  <div className="flex items-center gap-3">
                    <img src={test.avatar} alt={test.name} className="w-9 h-9 rounded-full object-cover border border-white/10" />
                    <div>
                      <h4 className="text-xs font-bold text-white">{test.name}</h4>
                      <p className="text-[10px] text-slate-500">{test.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ENTERPRISE CONTACT */}
        <section id="contact" className="py-20 max-w-5xl mx-auto px-6">
          <div className="glass-card rounded-2xl p-8 border border-white/10 md:p-12 text-center space-y-6 bg-gradient-to-tr from-slate-950 via-[#0f0c29]/50 to-slate-950">
            <h2 className="text-3xl md:text-4xl font-bold">Ready to Optimize Your Workspace?</h2>
            <p className="text-slate-400 text-sm max-w-xl mx-auto font-light">
              Get started instantly using our pre-seeded demonstration data. Test customer bookings, review live admin analytics, and ask the AI Copilot direct business questions.
            </p>

            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <Link
                href="/auth"
                className="inline-flex h-12 bg-gradient-to-r from-violet-600 to-emerald-500 hover:from-violet-500 hover:to-emerald-400 px-8 items-center rounded-xl text-sm font-semibold text-white shadow-lg transition-all"
              >
                Sign Up For Free Account
              </Link>
              <Link
                href={currentUser ? `/${currentUser.role}` : '/auth'}
                className="inline-flex h-12 border border-white/10 bg-white/5 hover:bg-white/10 px-8 items-center rounded-xl text-sm font-semibold text-slate-300 transition-all"
              >
                Enter Sandbox Environment
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-8 text-center text-xs text-slate-600">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} OrbitOps AI Inc. Designed for elite hackathon deployment.</p>
          <div className="flex gap-6 text-slate-500">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-400 transition-colors">NVIDIA Partner Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
