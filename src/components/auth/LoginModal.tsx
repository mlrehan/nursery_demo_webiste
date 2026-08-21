import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  User, 
  Key, 
  CheckCircle2, 
  Sparkles, 
  Lock, 
  ArrowRight, 
  GraduationCap, 
  Heart,
  Crown,
  LogOut,
  Building2
} from 'lucide-react';
import { useCMS } from '../../context/CMSContext';
import { sampleUsers } from '../../services/api';

export const LoginModal: React.FC = () => {
  const { 
    isLoginModalOpen, 
    setIsLoginModalOpen, 
    currentUser, 
    loginAsUser, 
    switchUserRole, 
    logout,
    setActiveView 
  } = useCMS();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isLoginModalOpen) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage('');
    const success = await loginAsUser(email, password);
    setIsLoading(false);
    if (success) {
      setIsLoginModalOpen(false);
    } else {
      setErrorMessage('Invalid credentials. Please check your email and password or use one-click access below.');
    }
  };

  const handleQuickSwitch = async (userEmail: string) => {
    setIsLoading(true);
    await loginAsUser(userEmail, 'pass');
    setIsLoading(false);
    setIsLoginModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div 
        id="login-modal-container"
        className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#E2ECEB] relative overflow-hidden"
      >
        {/* Decorative Top Accent */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#159EAA] via-[#F5CB59] to-[#F27D88]" />

        {/* Close Button */}
        <button
          onClick={() => setIsLoginModalOpen(false)}
          className="absolute top-5 right-5 p-2 rounded-full text-[#657477] hover:text-[#263638] hover:bg-[#E7F5E9] transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#DDF4F2] text-[#087681] mb-3">
            <Lock className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold font-heading text-[#263638]">
            Falgoon Portal Sign In
          </h2>
          <p className="text-sm text-[#657477] mt-1">
            Access role-tailored dashboards for Platform Admins, Guardians, and Tutors
          </p>
        </div>

        {/* Current User Card if Logged In */}
        {currentUser && (
          <div className="mb-6 p-4 rounded-2xl bg-[#FFFDF8] border border-[#F5CB59]/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop'} 
                alt={currentUser.fullName}
                className="w-10 h-10 rounded-full object-cover border border-[#159EAA]"
              />
              <div>
                <p className="text-xs font-semibold text-[#657477]">Currently Signed In</p>
                <p className="text-sm font-bold text-[#263638]">{currentUser.fullName}</p>
                <span className="inline-block text-[11px] font-bold text-[#087681] bg-[#DDF4F2] px-2 py-0.5 rounded-md mt-0.5">
                  {currentUser.role.displayName}
                </span>
              </div>
            </div>
            <button
              onClick={() => {
                logout();
                setIsLoginModalOpen(false);
              }}
              className="p-2 text-xs font-bold text-red-600 hover:bg-red-50 rounded-xl transition-colors flex items-center gap-1 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        )}

        {/* Standard Login Form */}
        <form onSubmit={handleLogin} className="space-y-4 mb-6">
          <div>
            <label className="block text-xs font-bold text-[#263638] mb-1">Email Address</label>
            <div className="relative">
              <User className="w-4 h-4 text-[#657477] absolute left-3.5 top-3.5" />
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="name@falgoonlittlestar.co.uk"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#D5E2E1] focus:outline-none focus:border-[#159EAA] focus:ring-2 focus:ring-[#159EAA]/20 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#263638] mb-1">Password</label>
            <div className="relative">
              <Key className="w-4 h-4 text-[#657477] absolute left-3.5 top-3.5" />
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#D5E2E1] focus:outline-none focus:border-[#159EAA] focus:ring-2 focus:ring-[#159EAA]/20 text-sm"
              />
            </div>
          </div>

          {errorMessage && (
            <p className="text-xs text-red-600 font-semibold bg-red-50 p-2.5 rounded-xl">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-full bg-[#159EAA] hover:bg-[#087681] text-white font-bold text-sm shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            {isLoading ? 'Signing In...' : 'Sign In to Dashboard'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Quick Role Switcher for Seamless Testing & Evaluation */}
        <div className="border-t border-[#E2ECEB] pt-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#657477]">
              One-Click Role Demonstration
            </span>
            <span className="text-[11px] text-[#159EAA] font-semibold">Preconfigured Accounts</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {/* Platform Admin */}
            <button
              type="button"
              onClick={() => handleQuickSwitch('admin@falgoonlittlestar.co.uk')}
              className="p-3 rounded-2xl border border-[#E2ECEB] hover:border-[#159EAA] hover:bg-[#DDF4F2]/40 transition-all text-left group cursor-pointer"
            >
              <div className="flex items-center gap-2 mb-1">
                <Crown className="w-4 h-4 text-[#087681]" />
                <span className="text-xs font-bold text-[#263638] group-hover:text-[#087681]">
                  Platform Admin
                </span>
              </div>
              <p className="text-[11px] text-[#657477] line-clamp-1">Full CMS & RBAC</p>
            </button>

            {/* Guardian */}
            <button
              type="button"
              onClick={() => handleQuickSwitch('guardian@falgoonlittlestar.co.uk')}
              className="p-3 rounded-2xl border border-[#E2ECEB] hover:border-[#F5CB59] hover:bg-[#FFF4CF]/40 transition-all text-left group cursor-pointer"
            >
              <div className="flex items-center gap-2 mb-1">
                <Heart className="w-4 h-4 text-[#C99A16]" />
                <span className="text-xs font-bold text-[#263638] group-hover:text-[#8C6B00]">
                  Guardian Parent
                </span>
              </div>
              <p className="text-[11px] text-[#657477] line-clamp-1">Child Portal & Care</p>
            </button>

            {/* Tutor */}
            <button
              type="button"
              onClick={() => handleQuickSwitch('tutor@falgoonlittlestar.co.uk')}
              className="p-3 rounded-2xl border border-[#E2ECEB] hover:border-[#F27D88] hover:bg-[#FDECEE]/40 transition-all text-left group cursor-pointer"
            >
              <div className="flex items-center gap-2 mb-1">
                <GraduationCap className="w-4 h-4 text-[#D94F5C]" />
                <span className="text-xs font-bold text-[#263638] group-hover:text-[#D94F5C]">
                  Tutor Staff
                </span>
              </div>
              <p className="text-[11px] text-[#657477] line-clamp-1">Room Leader & EYFS</p>
            </button>
          </div>

          <div className="mt-3 text-center">
            <button
              onClick={() => {
                setActiveView('public');
                setIsLoginModalOpen(false);
              }}
              className="text-xs font-semibold text-[#657477] hover:text-[#263638] hover:underline cursor-pointer inline-flex items-center gap-1"
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Continue browsing Public Nursery Website</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
