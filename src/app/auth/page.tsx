'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useDb } from '../../context/DbContext';
import { Navbar } from '../../components/Navbar';
import { Sparkles, Shield, Users, User, ArrowRight, CheckCircle, Mail, Lock } from 'lucide-react';

export default function AuthPage() {
  const router = useRouter();
  const { login, signUp } = useDb();

  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const [role, setRole] = useState<'customer' | 'employee' | 'admin'>('customer');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    if (!email) {
      setError('Please provide an email address.');
      setLoading(false);
      return;
    }

    try {
      if (mode === 'login') {
        const ok = await login(email);
        if (ok) {
          // fetch user role to route
          const stored = localStorage.getItem('orbitops_current_user');
          if (stored) {
            const user = JSON.parse(stored);
            if (user.role === 'admin') router.push('/admin');
            else if (user.role === 'employee') router.push('/employee');
            else router.push('/portal');
          }
        } else {
          setError('Email not found. Use one of our Quick-Start accounts on the right!');
        }
      } else if (mode === 'signup') {
        if (!name) {
          setError('Please provide your full name.');
          setLoading(false);
          return;
        }
        const ok = await signUp(name, email, role);
        if (ok) {
          setSuccess('Account created successfully!');
          setTimeout(() => {
            if (role === 'admin') router.push('/admin');
            else if (role === 'employee') router.push('/employee');
            else router.push('/portal');
          }, 1000);
        } else {
          setError('Email already exists. Please choose another or login.');
        }
      } else {
        // Forgot password
        setSuccess('Password reset link sent to your email.');
        setTimeout(() => setMode('login'), 2000);
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = async (quickEmail: string, destPath: string) => {
    setLoading(true);
    const ok = await login(quickEmail);
    if (ok) {
      router.push(destPath);
    } else {
      setError('Failed to login with quick credential.');
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#030014]">
      {/* Background flares */}
      <div className="absolute top-0 right-1/4 -z-10 h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-10 left-1/4 -z-10 h-[400px] w-[400px] rounded-full bg-emerald-500/5 blur-[100px]" />

      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
          {/* Left Column Form */}
          <div className="lg:col-span-7 flex justify-center">
            <div className="w-full max-w-md glass-card rounded-2xl p-8 border border-white/10 relative overflow-hidden text-left">
              
              {/* Header Title */}
              <div className="mb-6">
                <h2 className="text-2xl font-bold tracking-tight text-white">
                  {mode === 'login' && 'Sign in to OrbitOps AI'}
                  {mode === 'signup' && 'Create your platform account'}
                  {mode === 'forgot' && 'Reset your password'}
                </h2>
                <p className="text-xs text-slate-400 mt-1.5">
                  {mode === 'login' && "Don't have an account? "}
                  {mode === 'login' && (
                    <button onClick={() => setMode('signup')} className="text-emerald-400 font-semibold hover:underline">
                      Register here
                    </button>
                  )}
                  {mode === 'signup' && 'Already registered? '}
                  {mode === 'signup' && (
                    <button onClick={() => setMode('login')} className="text-emerald-400 font-semibold hover:underline">
                      Log in here
                    </button>
                  )}
                  {mode === 'forgot' && (
                    <button onClick={() => setMode('login')} className="text-emerald-400 font-semibold hover:underline">
                      Back to login
                    </button>
                  )}
                </p>
              </div>

              {/* Status boxes */}
              {error && (
                <div className="mb-4 p-3 rounded-xl bg-red-500/15 border border-red-500/20 text-xs text-red-300">
                  ⚠️ {error}
                </div>
              )}
              {success && (
                <div className="mb-4 p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/20 text-xs text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>{success}</span>
                </div>
              )}

              {/* Authentication Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'signup' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full h-10 bg-black/40 border border-white/10 rounded-xl px-3 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors"
                      id="signup-name-input"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                    <input
                      type="email"
                      required
                      placeholder="email@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full h-10 bg-black/40 border border-white/10 rounded-xl pl-9 pr-3 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors"
                      id="auth-email-input"
                    />
                  </div>
                </div>

                {mode !== 'forgot' && (
                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="block text-xs font-semibold text-slate-300">Password</label>
                      {mode === 'login' && (
                        <button
                          type="button"
                          onClick={() => setMode('forgot')}
                          className="text-[10px] text-slate-400 hover:text-slate-200"
                        >
                          Forgot password?
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                      <input
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full h-10 bg-black/40 border border-white/10 rounded-xl pl-9 pr-3 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors"
                        id="auth-password-input"
                      />
                    </div>
                  </div>
                )}

                {/* Role selection for SignUp */}
                {mode === 'signup' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">Register Role Type</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'customer', label: 'Customer', icon: <User className="w-3.5 h-3.5" /> },
                        { id: 'employee', label: 'Employee', icon: <Users className="w-3.5 h-3.5" /> },
                        { id: 'admin', label: 'Admin', icon: <Shield className="w-3.5 h-3.5" /> }
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setRole(item.id as any)}
                          className={`flex items-center justify-center gap-1.5 py-2 px-3 border rounded-xl text-xs font-semibold transition-colors ${
                            role === item.id
                              ? 'border-violet-500 bg-violet-500/10 text-white'
                              : 'border-white/5 bg-white/5 text-slate-400 hover:bg-white/10'
                          }`}
                        >
                          {item.icon}
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-11 bg-gradient-to-r from-violet-600 to-emerald-500 hover:opacity-90 disabled:opacity-50 text-white rounded-xl text-sm font-semibold flex items-center justify-center gap-2 shadow-lg transition-all"
                  id="auth-submit-btn"
                >
                  {loading ? (
                    <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>
                        {mode === 'login' && 'Sign In'}
                        {mode === 'signup' && 'Create Account'}
                        {mode === 'forgot' && 'Send Reset Link'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Right Column Demo Quick access */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="glass-card rounded-2xl p-6 border border-white/10 space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-400" />
                <h3 className="text-lg font-bold text-white">Quick-Start Sandbox Accounts</h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Skip typing and test different user role interfaces immediately. Select a quick account to auto-generate context parameters and view live dashboard screens.
              </p>

              <div className="space-y-2.5 pt-2">
                {[
                  {
                    name: 'Alex Orbit (System Admin)',
                    email: 'admin@orbitops.ai',
                    role: 'Administrator Portal',
                    desc: 'Review total platform utilization, schedule staff, and consult AI Copilot recommendations.',
                    color: 'from-violet-500/20 to-fuchsia-500/20 border-violet-500/35 text-violet-300',
                    path: '/admin'
                  },
                  {
                    name: 'Dr. Sarah Jenkins (Employee)',
                    email: 'sarah.jenkins@orbitops.ai',
                    role: 'Employee Panel View',
                    desc: 'Track assigned clinical checkups, submit work availability, and view workload metrics.',
                    color: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/35 text-emerald-300',
                    path: '/employee'
                  },
                  {
                    name: 'Jane Doe (Regular Customer)',
                    email: 'customer@orbitops.ai',
                    role: 'Customer Portal',
                    desc: 'Request new pediatric visits, view active booking logs, and test natural language scheduling.',
                    color: 'from-blue-500/20 to-cyan-500/20 border-blue-500/35 text-blue-300',
                    path: '/portal'
                  }
                ].map((account) => (
                  <button
                    key={account.email}
                    disabled={loading}
                    onClick={() => handleQuickLogin(account.email, account.path)}
                    className={`w-full text-left p-4 rounded-xl border bg-gradient-to-tr hover:scale-[1.01] transition-transform ${account.color}`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-bold font-sans">{account.name}</span>
                      <span className="text-[9px] px-1.5 py-0.5 rounded-full border bg-white/5 uppercase font-mono tracking-wider font-semibold">
                        {account.role}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 font-light leading-normal">{account.desc}</p>
                    <div className="text-[9px] text-slate-500 font-mono mt-2 flex justify-between items-center">
                      <span>Login: {account.email}</span>
                      <span className="font-semibold text-emerald-400 flex items-center gap-0.5">Quick Sign In <ArrowRight className="w-2.5 h-2.5" /></span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
