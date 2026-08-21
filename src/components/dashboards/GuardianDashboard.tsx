import React, { useState } from 'react';
import {
  Heart,
  Baby,
  Calendar,
  Clock,
  Utensils,
  Sparkles,
  ShieldCheck,
  FileText,
  MessageSquare,
  Send,
  CheckCircle2,
  Phone,
  Mail,
  User,
  LogOut,
  Eye,
  AlertCircle,
  Award,
  Sun
} from 'lucide-react';
import { useCMS } from '../../context/CMSContext';
import { BrandLogo } from '../DecorativeShapes';

export const GuardianDashboard: React.FC = () => {
  const {
    currentUser,
    settings,
    announcement,
    enquiriesInbox,
    setActiveView,
    logout,
    submitEnquiry
  } = useCMS();

  const [messageSubject, setMessageSubject] = useState('');
  const [messageBody, setMessageBody] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageBody) return;
    submitEnquiry({
      type: 'enquiry',
      senderName: currentUser?.fullName || 'Guardian Parent',
      email: currentUser?.email || 'guardian@falgoonlittlestar.co.uk',
      phone: currentUser?.phone || '07700 900123',
      dateOrStage: 'Direct Key Person Message',
      messageOrNotes: `Subject: ${messageSubject} - ${messageBody}`
    });
    setIsSent(true);
    setMessageSubject('');
    setMessageBody('');
    setTimeout(() => setIsSent(false), 4000);
  };

  const myEnquiries = enquiriesInbox.filter(
    e => e.email === (currentUser?.email || 'guardian@falgoonlittlestar.co.uk')
  );

  return (
    <div className="min-h-screen bg-[#FFFDF8] text-[#263638] flex flex-col">
      {/* Top Header */}
      <header className="bg-white border-b border-[#E2ECEB] sticky top-0 z-30 px-4 sm:px-8 py-3 flex items-center justify-between shadow-2xs">
        <div className="flex items-center gap-3">
          <BrandLogo />
          <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-[#FFF4CF] text-[#8C6B00] text-xs font-bold">
            Guardian Parent Portal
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
        
        {/* Active Top Announcement if enabled */}
        {announcement && announcement.isActive && (
          <div className="p-4 rounded-2xl bg-[#FFF4CF] border border-[#F5CB59] flex items-center justify-between gap-3 text-xs sm:text-sm font-semibold text-[#263638]">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#8C6B00]" />
              <span>{announcement.message}</span>
            </div>
            {announcement.linkLabel && (
              <span className="text-[#087681] underline cursor-pointer">{announcement.linkLabel}</span>
            )}
          </div>
        )}

        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-[#087681] via-[#159EAA] to-[#2BA8B5] text-white p-6 sm:p-8 rounded-3xl shadow-md relative overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold backdrop-blur-xs">
                <Heart className="w-3.5 h-3.5 text-[#F5CB59]" />
                <span>Family Partnership</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold font-heading">
                Good morning, {currentUser?.fullName || 'Maya'}!
              </h1>
              <p className="text-white/90 text-sm max-w-xl">
                Welcome to your parent portal. View your child's daily schedule, nutritional menus, funded hours allocation, and stay in direct touch with your Key Person.
              </p>
            </div>

            {/* Child Profile Quick Pill */}
            <div className="md:col-span-4 bg-white/15 backdrop-blur-md p-4 rounded-2xl border border-white/20 space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white text-[#087681] flex items-center justify-center font-bold text-lg">
                  👶
                </div>
                <div>
                  <p className="text-xs font-semibold text-white/80">Enrolled Child</p>
                  <p className="text-sm font-bold text-white">Maya Jr. (2 yrs 4 mos)</p>
                </div>
              </div>
              <div className="pt-2 border-t border-white/10 text-xs text-white/90 space-y-0.5">
                <p>📍 <strong>Room:</strong> Shining Toddlers Room</p>
                <p>👩‍🏫 <strong>Key Person:</strong> Claire Davies (EYFS Lead)</p>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Core Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* 1. Daily Nursery Rhythm */}
          <div className="bg-white p-6 rounded-3xl border border-[#E2ECEB] shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#DDF4F2] text-[#087681] flex items-center justify-center font-bold">
                  <Clock className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base text-[#263638]">Today's Routine</h3>
              </div>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#E7F5E9] text-[#2E7D32]">
                In Progress
              </span>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-start gap-3 p-2 rounded-xl bg-[#F4F7F6]">
                <span className="font-bold text-[#087681] shrink-0">08:00</span>
                <div>
                  <p className="font-bold text-[#263638]">Gentle Welcome & Free Exploration</p>
                  <p className="text-[#657477]">Sensory tray & story corner</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-2 rounded-xl bg-[#FFFDF8] border border-[#F5CB59]/30">
                <span className="font-bold text-[#8C6B00] shrink-0">10:00</span>
                <div>
                  <p className="font-bold text-[#263638]">EYFS Outdoor Discovery Garden</p>
                  <p className="text-[#657477]">Mud kitchen & water flow play</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-2 rounded-xl bg-[#F4F7F6]">
                <span className="font-bold text-[#087681] shrink-0">11:45</span>
                <div>
                  <p className="font-bold text-[#263638]">Fresh Hot Lunch & Fruit</p>
                  <p className="text-[#657477]">Mild sweet potato curry & brown rice</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-2 rounded-xl bg-[#F4F7F6]">
                <span className="font-bold text-[#087681] shrink-0">12:45</span>
                <div>
                  <p className="font-bold text-[#263638]">Calm Rest & Nap Window</p>
                  <p className="text-[#657477]">Individual cosy sleep mats & lullabies</p>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Today's Nutritious Menu */}
          <div className="bg-white p-6 rounded-3xl border border-[#E2ECEB] shadow-2xs space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#FFF4CF] text-[#8C6B00] flex items-center justify-center font-bold">
                <Utensils className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-[#263638]">Today's Fresh Meals</h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-2xl bg-[#FFFDF8] border border-[#E2ECEB] space-y-1">
                <span className="text-[11px] font-bold text-[#8C6B00] uppercase">Morning Snack</span>
                <p className="font-bold text-[#263638]">Organic Apple Slices, Bananas & Whole Milk</p>
              </div>

              <div className="p-3 rounded-2xl bg-[#DDF4F2]/30 border border-[#159EAA]/20 space-y-1">
                <span className="text-[11px] font-bold text-[#087681] uppercase">Main Lunch</span>
                <p className="font-bold text-[#263638]">Baked Wild Salmon Fillet with Steamed Broccoli & Carrot Mash</p>
                <p className="text-[11px] text-[#657477]">Vegetarian alternative: Lentil & Butternut Squash Stew</p>
              </div>

              <div className="p-3 rounded-2xl bg-[#FDECEE]/40 border border-[#F27D88]/20 space-y-1">
                <span className="text-[11px] font-bold text-[#D94F5C] uppercase">Afternoon Tea</span>
                <p className="font-bold text-[#263638]">Wholemeal Pitta Pockets with Mild Hummus & Cucumber</p>
              </div>
            </div>
          </div>

          {/* 3. Government Funding & Enrolment Tracker */}
          <div className="bg-white p-6 rounded-3xl border border-[#E2ECEB] shadow-2xs space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#E7F5E9] text-[#2E7D32] flex items-center justify-center font-bold">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-[#263638]">15 & 30h Funding Tracker</h3>
            </div>

            <div className="p-4 rounded-2xl bg-[#E7F5E9]/50 border border-[#A5D6A7] space-y-2 text-xs">
              <div className="flex justify-between font-bold text-[#2E7D32]">
                <span>15 Hours Working Parent Scheme</span>
                <span>Active</span>
              </div>
              <div className="w-full bg-white rounded-full h-2 overflow-hidden border border-[#A5D6A7]">
                <div className="bg-[#2E7D32] h-full w-full rounded-full" />
              </div>
              <p className="text-[11px] text-[#657477]">
                Your government funding code is verified for the current term (Summer 2026).
              </p>
            </div>

            <div className="space-y-2 pt-1 text-xs">
              <div className="flex justify-between py-1.5 border-b border-[#E2ECEB]">
                <span className="text-[#657477]">Weekly Schedule:</span>
                <span className="font-bold text-[#263638]">Mon, Tue, Thu (Full Day)</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#E2ECEB]">
                <span className="text-[#657477]">Funded Allowance:</span>
                <span className="font-bold text-[#263638]">15.0 hrs / week</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-[#657477]">Next Term Invoice:</span>
                <span className="font-bold text-[#263638]">1st September 2026</span>
              </div>
            </div>
          </div>

        </div>

        {/* Direct Key Person Message & Enquiries History */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Send Message to Key Person */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-[#E2ECEB] shadow-2xs space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#DDF4F2] text-[#087681] flex items-center justify-center">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base text-[#263638]">Message Your Key Person</h3>
                <p className="text-xs text-[#657477]">Direct communication with Claire Davies & Room Educators</p>
              </div>
            </div>

            {isSent && (
              <div className="p-3 rounded-xl bg-[#E7F5E9] text-[#2E7D32] text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Message delivered to your room leader! We will reply promptly.</span>
              </div>
            )}

            <form onSubmit={handleSendMessage} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#263638] mb-1">Subject</label>
                <input
                  type="text"
                  required
                  value={messageSubject}
                  onChange={e => setMessageSubject(e.target.value)}
                  placeholder="e.g. Question regarding today's sleep schedule / dietary note"
                  className="w-full px-3 py-2 rounded-xl border border-[#D5E2E1] text-xs focus:outline-none focus:border-[#159EAA]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#263638] mb-1">Your Message</label>
                <textarea
                  rows={3}
                  required
                  value={messageBody}
                  onChange={e => setMessageBody(e.target.value)}
                  placeholder="Type your message to the nursery team..."
                  className="w-full px-3 py-2 rounded-xl border border-[#D5E2E1] text-xs focus:outline-none focus:border-[#159EAA]"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-[#159EAA] hover:bg-[#087681] text-white font-bold text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send to Room Leader</span>
              </button>
            </form>
          </div>

          {/* Tour Requests & Communications History */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-[#E2ECEB] shadow-2xs space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FFF4CF] text-[#8C6B00] flex items-center justify-center">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base text-[#263638]">My Booking & Enquiries</h3>
                <p className="text-xs text-[#657477]">Track status of registered visits</p>
              </div>
            </div>

            <div className="space-y-3">
              {myEnquiries.length > 0 ? (
                myEnquiries.map(item => (
                  <div key={item.id} className="p-3 rounded-2xl bg-[#F4F7F6] border border-[#E2ECEB] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase text-[#087681]">{item.type}</span>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#E7F5E9] text-[#2E7D32]">
                        {item.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-[#263638]">{item.dateOrStage}</p>
                    <p className="text-[11px] text-[#657477] line-clamp-2">{item.messageOrNotes}</p>
                  </div>
                ))
              ) : (
                <div className="p-4 rounded-2xl bg-[#F4F7F6] text-center space-y-1">
                  <p className="text-xs font-bold text-[#263638]">Tour Booked & Confirmed</p>
                  <p className="text-[11px] text-[#657477]">
                    Your family enrolment visit is on file. Please call {settings.contactPhone} if you need to reschedule.
                  </p>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
