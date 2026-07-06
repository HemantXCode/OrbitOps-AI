'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useDb } from '../context/DbContext';
import { Shield, Users, User as UserIcon, Sun, Moon, LogOut, ChevronDown, Activity } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { currentUser, theme, toggleTheme, logout, switchUserRole } = useDb();
  const pathname = usePathname();
  const router = useRouter();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const isDashboard = pathname.startsWith('/admin') || pathname.startsWith('/portal') || pathname.startsWith('/employee');

  const handleRoleChange = (role: 'admin' | 'employee' | 'customer') => {
    switchUserRole(role);
    setDropdownOpen(false);
    // Redirect to the correct portal view
    if (role === 'admin') router.push('/admin');
    else if (role === 'employee') router.push('/employee');
    else router.push('/portal');
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin':
        return <Shield className="w-4 h-4 text-violet-400" />;
      case 'employee':
        return <Users className="w-4 h-4 text-emerald-400" />;
      default:
        return <UserIcon className="w-4 h-4 text-blue-400" />;
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#030014]/60 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-violet-600 to-emerald-500 shadow-md transition-all group-hover:scale-105">
            <Activity className="h-5 w-5 text-white" />
            <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            OrbitOps<span className="text-emerald-400 font-extrabold font-mono text-sm tracking-widest ml-1">AI</span>
          </span>
        </Link>

        {/* Center Nav for Landing Page */}
        {!isDashboard && (
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#overview" className="hover:text-emerald-400 transition-colors">Overview</a>
            <a href="#ai-playground" className="hover:text-emerald-400 transition-colors">AI Capabilities</a>
            <a href="#features" className="hover:text-emerald-400 transition-colors">Features</a>
            <a href="#pricing" className="hover:text-emerald-400 transition-colors">Pricing</a>
            <a href="#contact" className="hover:text-emerald-400 transition-colors">Contact</a>
          </nav>
        )}

        {/* Right side items */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            id="theme-toggle-btn"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {currentUser ? (
            <div className="relative">
              {/* Role Quick Switch & Profile pill */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 py-1.5 pl-2 pr-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10"
                  id="profile-dropdown-btn"
                >
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="h-6 w-6 rounded-full object-cover border border-white/20"
                  />
                  <span className="hidden sm:inline max-w-[100px] truncate">{currentUser.name}</span>
                  <span className="rounded bg-violet-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-violet-400 uppercase border border-violet-500/20">
                    {currentUser.role}
                  </span>
                  <ChevronDown className="h-4 w-4 text-slate-400" />
                </button>
              </div>

              {/* Dropdown Menu */}
              {dropdownOpen && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setDropdownOpen(false)} />
                  <div className="absolute right-0 mt-2 w-56 origin-top-right rounded-xl border border-white/10 bg-[#0f0c29]/95 backdrop-blur-xl p-2 shadow-2xl ring-1 ring-black/5 focus:outline-none z-40">
                    <div className="px-3 py-2 border-b border-white/5 text-left">
                      <p className="text-xs text-slate-400">Signed in as</p>
                      <p className="text-sm font-semibold truncate text-white">{currentUser.name}</p>
                      <p className="text-xs text-slate-500 truncate">{currentUser.email}</p>
                    </div>

                    <div className="py-1">
                      <p className="px-3 py-1.5 text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                        Demonstrate Roles
                      </p>
                      <button
                        onClick={() => handleRoleChange('admin')}
                        className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-left transition-colors ${
                          currentUser.role === 'admin'
                            ? 'bg-violet-600/25 text-violet-300 font-medium'
                            : 'text-slate-300 hover:bg-white/5'
                        }`}
                      >
                        {getRoleIcon('admin')}
                        <span>Admin Dashboard</span>
                      </button>
                      <button
                        onClick={() => handleRoleChange('employee')}
                        className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-left transition-colors ${
                          currentUser.role === 'employee'
                            ? 'bg-emerald-600/25 text-emerald-300 font-medium'
                            : 'text-slate-300 hover:bg-white/5'
                        }`}
                      >
                        {getRoleIcon('employee')}
                        <span>Employee Panel</span>
                      </button>
                      <button
                        onClick={() => handleRoleChange('customer')}
                        className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-left transition-colors ${
                          currentUser.role === 'customer'
                            ? 'bg-blue-600/25 text-blue-300 font-medium'
                            : 'text-slate-300 hover:bg-white/5'
                        }`}
                      >
                        {getRoleIcon('customer')}
                        <span>Customer Portal</span>
                      </button>
                    </div>

                    <div className="border-t border-white/5 pt-1 mt-1">
                      <button
                        onClick={() => {
                          logout();
                          setDropdownOpen(false);
                          router.push('/');
                        }}
                        className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 transition-colors text-left"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ) : (
            <Link
              href="/auth"
              className="inline-flex h-9 items-center justify-center rounded-lg bg-gradient-to-r from-violet-600 to-emerald-500 px-4 text-sm font-medium text-white shadow-md transition-all hover:opacity-90 hover:shadow-emerald-500/10"
              id="login-nav-btn"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};
export default Navbar;
