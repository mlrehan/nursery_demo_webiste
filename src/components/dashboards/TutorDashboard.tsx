import React, { useState } from 'react';
import {
  GraduationCap,
  Baby,
  Users,
  ShieldCheck,
  AlertTriangle,
  BookOpen,
  Sparkles,
  CheckCircle2,
  Plus,
  Clock,
  Send,
  Eye,
  LogOut,
  Heart,
  Smile,
  ListTodo
} from 'lucide-react';
import { useCMS } from '../../context/CMSContext';
import { BrandLogo } from '../DecorativeShapes';

interface ObservationNote {
  id: string;
  childName: string;
  eyfsArea: string;
  observation: string;
  timestamp: string;
}

export const TutorDashboard: React.FC = () => {
  const {
    currentUser,
    settings,
    announcement,
    setActiveView,
    logout
  } = useCMS();

  const [observations, setObservations] = useState<ObservationNote[]>([
    {
      id: 'obs-1',
      childName: 'Maya Jr.',
      eyfsArea: 'Communication & Language',
      observation: 'Used 3-word sentences during circle time to describe yellow flowers in the sensory garden.',
      timestamp: 'Today, 10:15 AM'
    },
    {
      id: 'obs-2',
      childName: 'Leo T.',
      eyfsArea: 'Physical Development',
      observation: 'Demonstrated confident balance traversing the wooden stepping logs independently.',
      timestamp: 'Today, 10:45 AM'
    }
  ]);

  const [childNameInput, setChildNameInput] = useState('');
  const [eyfsAreaInput, setEyfsAreaInput] = useState('Communication & Language');
  const [observationInput, setObservationInput] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleAddObservation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!childNameInput || !observationInput) return;

    const newNote: ObservationNote = {
      id: `obs-${Date.now()}`,
      childName: childNameInput,
      eyfsArea: eyfsAreaInput,
      observation: observationInput,
      timestamp: 'Just now'
    };

    setObservations([newNote, ...observations]);
    setChildNameInput('');
    setObservationInput('');
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#F7FAFC] text-[#263638] flex flex-col">
      {/* Top Bar */}
      <header className="bg-white border-b border-[#E2ECEB] sticky top-0 z-30 px-4 sm:px-8 py-3 flex items-center justify-between shadow-2xs">
        <div className="flex items-center gap-3">
          <BrandLogo />
          <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-[#DDF4F2] text-[#087681] text-xs font-bold">
            Tutor & Practitioner Workspace
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveView('public')}
            className="px-4 py-2 rounded-full border border-[#159EAA] text-[#087681] hover:bg-[#DDF4F2] text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-4 h-4" />
            <span>Nursery Website</span>
          </button>

          <button
            onClick={logout}
            className="p-2 text-[#657477] hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors cursor-pointer"
            title="Sign Out"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-8 space-y-6">
        
        {/* Active Announcement */}
        {announcement && announcement.isActive && (
          <div className="p-3.5 rounded-2xl bg-[#FFF4CF] border border-[#F5CB59] flex items-center gap-2 text-xs font-semibold text-[#263638]">
            <Sparkles className="w-4 h-4 text-[#8C6B00] shrink-0" />
            <span>{announcement.message}</span>
          </div>
        )}

        {/* Welcome Header */}
        <div className="bg-gradient-to-r from-[#2B6CB0] via-[#3182CE] to-[#4299E1] text-white p-6 sm:p-8 rounded-3xl shadow-md relative overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold backdrop-blur-xs">
                <GraduationCap className="w-3.5 h-3.5 text-[#F5CB59]" />
                <span>Early Years Educator Portal</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold font-heading">
                Welcome, {currentUser?.fullName || 'Claire Davies'}
              </h1>
              <p className="text-white/90 text-sm max-w-xl">
                Shining Toddlers Room Leader. Track EYFS learning journeys, room ratios, dietary alerts, and log live observations.
              </p>
            </div>

            {/* Room Ratio & Safety Compliance Pill */}
            <div className="md:col-span-4 bg-white/15 backdrop-blur-md p-4 rounded-2xl border border-white/20 space-y-2">
              <div className="flex items-center justify-between text-xs text-white">
                <span className="font-bold">Room Ratio:</span>
                <span className="px-2 py-0.5 rounded-full bg-[#48BB78] font-bold">1:4 (Compliant)</span>
              </div>
              <div className="flex items-center justify-between text-xs text-white">
                <span className="font-bold">Key Children Present:</span>
                <span className="font-bold">8 Toddlers</span>
              </div>
              <div className="flex items-center justify-between text-xs text-white">
                <span className="font-bold">Designated Safeguarding Lead:</span>
                <span className="text-[#F5CB59] font-bold">On Site</span>
              </div>
            </div>
          </div>
        </div>

        {/* Top 3 Metric & Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* 1. Room Dietary & Allergen Board */}
          <div className="bg-white p-6 rounded-3xl border border-[#E2ECEB] shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-red-100 text-red-600 flex items-center justify-center font-bold">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base text-[#263638]">Dietary & Allergen Board</h3>
              </div>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-red-50 text-red-600">
                Safety Priority
              </span>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="p-2.5 rounded-xl bg-red-50/70 border border-red-200">
                <p className="font-bold text-red-800">Maya Jr. (Key Child)</p>
                <p className="text-red-700 text-[11px]">Dairy Sensitive • Lactose-free milk provided</p>
              </div>

              <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200">
                <p className="font-bold text-amber-800">Leo T.</p>
                <p className="text-amber-700 text-[11px]">Nut Free Protocol • Strict allergen separation</p>
              </div>

              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200">
                <p className="font-bold text-emerald-800">Noah K.</p>
                <p className="text-emerald-700 text-[11px]">Gluten alternative option requested</p>
              </div>
            </div>
          </div>

          {/* 2. Today's EYFS 7 Areas Planning */}
          <div className="bg-white p-6 rounded-3xl border border-[#E2ECEB] shadow-2xs space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#DDF4F2] text-[#087681] flex items-center justify-center font-bold">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-[#263638]">EYFS Daily Focus Areas</h3>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-2 rounded-xl bg-[#F4F7F6] flex items-center justify-between">
                <span className="font-bold text-[#263638]">Communication & Language</span>
                <span className="text-[11px] text-[#087681] font-bold">Circle Rhymes</span>
              </div>
              <div className="p-2 rounded-xl bg-[#F4F7F6] flex items-center justify-between">
                <span className="font-bold text-[#263638]">Physical Development</span>
                <span className="text-[11px] text-[#087681] font-bold">Garden Stepping Stones</span>
              </div>
              <div className="p-2 rounded-xl bg-[#F4F7F6] flex items-center justify-between">
                <span className="font-bold text-[#263638]">PSED (Personal & Social)</span>
                <span className="text-[11px] text-[#087681] font-bold">Turn-Taking Water Play</span>
              </div>
              <div className="p-2 rounded-xl bg-[#F4F7F6] flex items-center justify-between">
                <span className="font-bold text-[#263638]">Expressive Arts & Design</span>
                <span className="text-[11px] text-[#087681] font-bold">Natural Leaf Painting</span>
              </div>
            </div>
          </div>

          {/* 3. Practitioner Resources & Safeguarding */}
          <div className="bg-white p-6 rounded-3xl border border-[#E2ECEB] shadow-2xs space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#E7F5E9] text-[#2E7D32] flex items-center justify-center font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-[#263638]">Statutory Safeguarding</h3>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#E7F5E9]/50 border border-[#A5D6A7] space-y-1 text-xs">
              <p className="font-bold text-[#2E7D32]">Emergency Safeguarding Line</p>
              <p className="text-[#657477]">Designated Safeguarding Lead (DSL): 020 8123 4567 ext 1</p>
            </div>

            <div className="space-y-1.5 pt-1 text-xs">
              <div className="flex items-center justify-between p-2 rounded-xl bg-[#F4F7F6]">
                <span className="text-[#657477]">First Aid Box Inspection:</span>
                <span className="font-bold text-[#2E7D32]">Completed Today</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-xl bg-[#F4F7F6]">
                <span className="text-[#657477]">Garden Safety Perimeter:</span>
                <span className="font-bold text-[#2E7D32]">Secure</span>
              </div>
            </div>
          </div>

        </div>

        {/* EYFS Observation Logger & Learning Notes */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Quick Observation Form */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-[#E2ECEB] shadow-2xs space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#DDF4F2] text-[#087681] flex items-center justify-center">
                <Plus className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base text-[#263638]">Log EYFS Observation</h3>
                <p className="text-xs text-[#657477]">Record child development milestone notes</p>
              </div>
            </div>

            {savedSuccess && (
              <div className="p-3 rounded-xl bg-[#E7F5E9] text-[#2E7D32] text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Observation logged successfully into child learning record!</span>
              </div>
            )}

            <form onSubmit={handleAddObservation} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#263638] mb-1">Child Name</label>
                <input
                  type="text"
                  required
                  value={childNameInput}
                  onChange={e => setChildNameInput(e.target.value)}
                  placeholder="e.g. Maya Jr."
                  className="w-full px-3 py-2 rounded-xl border border-[#D5E2E1] text-xs focus:outline-none focus:border-[#159EAA]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#263638] mb-1">EYFS Area of Learning</label>
                <select
                  value={eyfsAreaInput}
                  onChange={e => setEyfsAreaInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#D5E2E1] text-xs focus:outline-none focus:border-[#159EAA]"
                >
                  <option value="Communication & Language">Communication & Language</option>
                  <option value="Physical Development">Physical Development</option>
                  <option value="Personal, Social & Emotional (PSED)">Personal, Social & Emotional (PSED)</option>
                  <option value="Literacy">Literacy</option>
                  <option value="Mathematics">Mathematics</option>
                  <option value="Understanding the World">Understanding the World</option>
                  <option value="Expressive Arts & Design">Expressive Arts & Design</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#263638] mb-1">Observation Note</label>
                <textarea
                  rows={3}
                  required
                  value={observationInput}
                  onChange={e => setObservationInput(e.target.value)}
                  placeholder="Describe what the child did, said, or explored..."
                  className="w-full px-3 py-2 rounded-xl border border-[#D5E2E1] text-xs focus:outline-none focus:border-[#159EAA]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-full bg-[#159EAA] hover:bg-[#087681] text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Save Learning Observation</span>
              </button>
            </form>
          </div>

          {/* Live Observation Log Stream */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-[#E2ECEB] shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FFF4CF] text-[#8C6B00] flex items-center justify-center">
                  <ListTodo className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-[#263638]">Today's Observation Stream</h3>
                  <p className="text-xs text-[#657477]">Shining Toddlers Room records</p>
                </div>
              </div>
              <span className="text-xs text-[#657477] font-semibold">{observations.length} logged</span>
            </div>

            <div className="space-y-3">
              {observations.map(obs => (
                <div key={obs.id} className="p-4 rounded-2xl bg-[#F4F7F6] border border-[#E2ECEB] space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-[#263638]">{obs.childName}</span>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#DDF4F2] text-[#087681]">
                        {obs.eyfsArea}
                      </span>
                    </div>
                    <span className="text-[11px] text-[#657477]">{obs.timestamp}</span>
                  </div>
                  <p className="text-xs text-[#657477] leading-relaxed">
                    "{obs.observation}"
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
