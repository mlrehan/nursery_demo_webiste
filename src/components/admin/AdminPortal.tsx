import React, { useState } from 'react';
import {
  X,
  Lock,
  LayoutDashboard,
  Palette,
  Layers,
  Home,
  MessageSquareQuote,
  HelpCircle,
  Newspaper,
  ShieldAlert,
  Image,
  Inbox,
  Settings,
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  Plus,
  Trash2,
  CheckCircle,
  Save,
  RotateCcw,
  Sparkles,
  Phone,
  Mail,
  Calendar,
  User,
  Clock
} from 'lucide-react';
import { useCMS } from '../../context/CMSContext';
import { defaultThemeSettings } from '../../services/api';
import { MediaAssetsManager } from './MediaAssetsManager';

export function AdminPortal() {
  const {
    settings,
    theme,
    sections,
    rooms,
    testimonials,
    faqs,
    news,
    policies,
    gallery,
    enquiriesInbox,
    isAdminOpen,
    setIsAdminOpen,
    isAdminAuthenticated,
    adminLogin,
    adminLogout,
    updateSettings,
    updateTheme,
    toggleSectionVisibility,
    reorderSections,
    updateSectionMeta,
    updateRoom,
    updateTestimonials,
    updateFAQs,
    updateNews,
    updatePolicies,
    updateGallery,
    updateEnquiryStatus,
    resetToDefaults
  } = useCMS();

  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'theme' | 'sections' | 'rooms' | 'testimonials' | 'faqs' | 'news' | 'policies' | 'media' | 'inbox' | 'settings'
  >('dashboard');

  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState(false);
  const [saveToast, setSaveToast] = useState<string | null>(null);

  // Filter for inbox
  const [inboxFilter, setInboxFilter] = useState<'all' | 'tour' | 'registration' | 'enquiry'>('all');

  const showNotification = (msg: string) => {
    setSaveToast(msg);
    setTimeout(() => setSaveToast(null), 3000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const success = adminLogin(passwordInput);
    if (!success) {
      setLoginError(true);
    } else {
      setLoginError(false);
      setPasswordInput('');
      showNotification('Signed in as Super Administrator');
    }
  };

  if (!isAdminOpen) return null;

  // Login Modal if not authenticated
  if (!isAdminAuthenticated) {
    return (
      <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
        <div className="bg-[#FFFDF8] border border-[#E7E2D9] w-full max-w-md rounded-3xl p-8 shadow-2xl relative">
          <button
            onClick={() => setIsAdminOpen(false)}
            className="absolute top-5 right-5 p-2 rounded-full hover:bg-[#F0EBE1] text-[#657477] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-14 h-14 rounded-2xl bg-[#DDF4F2] text-[#087681] flex items-center justify-center mx-auto mb-5 shadow-sm">
            <Lock className="w-7 h-7" />
          </div>

          <h2 className="text-2xl font-bold font-display text-center text-[#263638] mb-2">
            Falgoon CMS Portal
          </h2>
          <p className="text-sm text-[#657477] text-center mb-6">
            Sign in with your administrative credentials to edit content, manage theme tokens, reorder sections, and review parent enquiries.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#657477] uppercase tracking-wider mb-1.5">
                Admin Password
              </label>
              <input
                type="password"
                value={passwordInput}
                onChange={e => {
                  setPasswordInput(e.target.value);
                  setLoginError(false);
                }}
                placeholder="Enter password (e.g. AdminPass123!*)"
                className="w-full px-4 py-3 rounded-xl border border-[#D5CFC4] bg-white text-[#263638] focus:outline-none focus:ring-2 focus:ring-[#159EAA] text-sm"
                autoFocus
              />
            </div>

            {loginError && (
              <p className="text-xs text-[#C24151] font-semibold bg-[#FBE4E7] p-2.5 rounded-lg text-center">
                Invalid admin credentials. Please try again.
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 bg-[#159EAA] hover:bg-[#087681] text-white font-bold rounded-xl transition-all shadow-md text-sm cursor-pointer"
            >
              Sign In to CMS Dashboard
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-[#E7E2D9] text-center text-xs text-[#8A9799]">
            Default credentials: <span className="font-mono text-[#263638] font-bold">AdminPass123!*</span>
          </div>
        </div>
      </div>
    );
  }

  // Section Reorder Handlers
  const moveSection = (index: number, direction: 'up' | 'down') => {
    const newSections = [...sections];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newSections.length) return;

    const temp = newSections[index];
    newSections[index] = newSections[targetIndex];
    newSections[targetIndex] = temp;

    // re-assign sortOrder
    newSections.forEach((s, idx) => {
      s.sortOrder = idx;
    });

    reorderSections(newSections);
    showNotification('Sections reordered successfully');
  };

  const filteredInbox = enquiriesInbox.filter(item => {
    if (inboxFilter === 'all') return true;
    return item.type === inboxFilter;
  });

  return (
    <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex flex-col md:flex-row items-stretch overflow-hidden">
      {/* Toast Notification */}
      {saveToast && (
        <div className="fixed top-6 right-6 z-[110] bg-[#159EAA] text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 font-semibold text-sm animate-bounce">
          <CheckCircle className="w-5 h-5 text-[#F5CB59]" />
          <span>{saveToast}</span>
        </div>
      )}

      {/* Sidebar Navigation */}
      <aside className="w-full md:w-72 bg-[#263638] text-white flex flex-col flex-shrink-0 border-r border-[#3E4F51] max-h-[25vh] md:max-h-full overflow-y-auto">
        <div className="p-5 border-b border-[#3E4F51] flex items-center justify-between">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#F5CB59] font-bold">Admin CMS</span>
            <h1 className="text-lg font-bold font-display text-white truncate">Falgoon Little Star</h1>
          </div>
          <button
            onClick={() => setIsAdminOpen(false)}
            className="md:hidden p-1.5 text-gray-300 hover:text-white bg-white/10 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="p-3 space-y-1 flex-1 overflow-y-auto">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              activeTab === 'dashboard' ? 'bg-[#159EAA] text-white shadow-sm' : 'text-gray-300 hover:bg-white/5'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Overview & Stats</span>
          </button>

          <button
            onClick={() => setActiveTab('inbox')}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              activeTab === 'inbox' ? 'bg-[#159EAA] text-white shadow-sm' : 'text-gray-300 hover:bg-white/5'
            }`}
          >
            <div className="flex items-center gap-3">
              <Inbox className="w-4 h-4" />
              <span>Enquiries & Tours</span>
            </div>
            {enquiriesInbox.filter(e => e.status === 'new').length > 0 && (
              <span className="px-2 py-0.5 text-xs font-bold bg-[#F27D88] text-white rounded-full">
                {enquiriesInbox.filter(e => e.status === 'new').length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('theme')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              activeTab === 'theme' ? 'bg-[#159EAA] text-white shadow-sm' : 'text-gray-300 hover:bg-white/5'
            }`}
          >
            <Palette className="w-4 h-4" />
            <span>Theme & Colors</span>
          </button>

          <button
            onClick={() => setActiveTab('sections')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              activeTab === 'sections' ? 'bg-[#159EAA] text-white shadow-sm' : 'text-gray-300 hover:bg-white/5'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Section Manager</span>
          </button>

          <button
            onClick={() => setActiveTab('rooms')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              activeTab === 'rooms' ? 'bg-[#159EAA] text-white shadow-sm' : 'text-gray-300 hover:bg-white/5'
            }`}
          >
            <Home className="w-4 h-4" />
            <span>Nursery Rooms</span>
          </button>

          <button
            onClick={() => setActiveTab('testimonials')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              activeTab === 'testimonials' ? 'bg-[#159EAA] text-white shadow-sm' : 'text-gray-300 hover:bg-white/5'
            }`}
          >
            <MessageSquareQuote className="w-4 h-4" />
            <span>Parent Testimonials</span>
          </button>

          <button
            onClick={() => setActiveTab('faqs')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              activeTab === 'faqs' ? 'bg-[#159EAA] text-white shadow-sm' : 'text-gray-300 hover:bg-white/5'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>FAQs Manager</span>
          </button>

          <button
            onClick={() => setActiveTab('news')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              activeTab === 'news' ? 'bg-[#159EAA] text-white shadow-sm' : 'text-gray-300 hover:bg-white/5'
            }`}
          >
            <Newspaper className="w-4 h-4" />
            <span>News & Articles</span>
          </button>

          <button
            onClick={() => setActiveTab('policies')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              activeTab === 'policies' ? 'bg-[#159EAA] text-white shadow-sm' : 'text-gray-300 hover:bg-white/5'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Policies & Docs</span>
          </button>

          <button
            onClick={() => setActiveTab('media')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              activeTab === 'media' ? 'bg-[#159EAA] text-white shadow-sm' : 'text-gray-300 hover:bg-white/5'
            }`}
          >
            <Image className="w-4 h-4" />
            <span>Media Library</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              activeTab === 'settings' ? 'bg-[#159EAA] text-white shadow-sm' : 'text-gray-300 hover:bg-white/5'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Site & Contact Info</span>
          </button>
        </nav>

        <div className="p-4 border-t border-[#3E4F51] bg-[#1F2C2E] space-y-2">
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span>Logged in as Super Admin</span>
            <button
              onClick={adminLogout}
              className="text-[#F27D88] hover:underline font-semibold"
            >
              Sign Out
            </button>
          </div>
          <button
            onClick={() => {
              if (confirm('Reset all CMS content and theme tokens to original defaults?')) {
                resetToDefaults();
                showNotification('All settings reset to defaults');
              }
            }}
            className="w-full text-xs text-gray-400 hover:text-white flex items-center justify-center gap-1.5 py-1.5 bg-white/5 rounded-lg"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset to Approved Defaults
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 bg-[#FFFDF8] flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-16 px-6 border-b border-[#E7E2D9] flex items-center justify-between bg-white flex-shrink-0">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold font-display text-[#263638] capitalize">
              {activeTab === 'dashboard' && 'Dashboard Overview'}
              {activeTab === 'inbox' && 'Parent Submissions & Tour Bookings'}
              {activeTab === 'theme' && 'Dynamic Styling & Theme Design Tokens'}
              {activeTab === 'sections' && 'Page Sections & Layout Order'}
              {activeTab === 'rooms' && 'Nursery Rooms & Age Milestones'}
              {activeTab === 'testimonials' && 'Parent Reviews & Testimonials'}
              {activeTab === 'faqs' && 'Frequently Asked Questions'}
              {activeTab === 'news' && 'News & Articles'}
              {activeTab === 'policies' && 'Statutory Policies Hub'}
              {activeTab === 'media' && 'Media Library & Uploads'}
              {activeTab === 'settings' && 'Site Identity & Contact Information'}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsAdminOpen(false)}
              className="px-4 py-2 bg-[#159EAA] hover:bg-[#087681] text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 shadow-sm"
            >
              <Eye className="w-4 h-4" />
              Preview Live Website
            </button>
            <button
              onClick={() => setIsAdminOpen(false)}
              className="p-2 rounded-xl text-[#657477] hover:bg-[#F0EBE1] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Tab Content Body */}
        <div className="flex-1 p-6 overflow-y-auto bg-[#FBF9F4]">
          {/* TAB 1: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="max-w-5xl space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-[#E7E2D9] shadow-sm">
                  <span className="text-xs font-bold text-[#657477] uppercase tracking-wider">Total Enquiries</span>
                  <div className="text-3xl font-extrabold text-[#263638] mt-1">{enquiriesInbox.length}</div>
                  <span className="text-xs text-[#159EAA] font-semibold mt-2 inline-block">
                    {enquiriesInbox.filter(e => e.status === 'new').length} requiring response
                  </span>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-[#E7E2D9] shadow-sm">
                  <span className="text-xs font-bold text-[#657477] uppercase tracking-wider">Active Rooms</span>
                  <div className="text-3xl font-extrabold text-[#263638] mt-1">{rooms.length}</div>
                  <span className="text-xs text-[#087681] font-semibold mt-2 inline-block">Babies, Toddlers & Preschool</span>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-[#E7E2D9] shadow-sm">
                  <span className="text-xs font-bold text-[#657477] uppercase tracking-wider">Visible Sections</span>
                  <div className="text-3xl font-extrabold text-[#263638] mt-1">
                    {sections.filter(s => s.isVisible).length} / {sections.length}
                  </div>
                  <span className="text-xs text-[#159EAA] font-semibold mt-2 inline-block">Full dynamic page flow</span>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-[#E7E2D9] shadow-sm">
                  <span className="text-xs font-bold text-[#657477] uppercase tracking-wider">Theme Status</span>
                  <div className="text-3xl font-extrabold text-[#263638] mt-1">Custom</div>
                  <span className="text-xs text-[#657477] font-semibold mt-2 inline-block">Active CSS variables injected</span>
                </div>
              </div>

              {/* Fast Actions */}
              <div className="bg-white p-6 rounded-2xl border border-[#E7E2D9] shadow-sm">
                <h3 className="text-lg font-bold text-[#263638] mb-4">Quick Management Actions</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    onClick={() => setActiveTab('inbox')}
                    className="p-4 rounded-xl border border-[#E7E2D9] hover:border-[#159EAA] text-left transition-all hover:shadow-sm"
                  >
                    <Inbox className="w-5 h-5 text-[#159EAA] mb-2" />
                    <div className="font-bold text-sm text-[#263638]">Review Tour Bookings</div>
                    <div className="text-xs text-[#657477] mt-1">View contact details and requested visit slots.</div>
                  </button>
                  <button
                    onClick={() => setActiveTab('theme')}
                    className="p-4 rounded-xl border border-[#E7E2D9] hover:border-[#159EAA] text-left transition-all hover:shadow-sm"
                  >
                    <Palette className="w-5 h-5 text-[#F5CB59] mb-2" />
                    <div className="font-bold text-sm text-[#263638]">Customize Theme Tokens</div>
                    <div className="text-xs text-[#657477] mt-1">Adjust primary teal, sunshine yellow, and card radii.</div>
                  </button>
                  <button
                    onClick={() => setActiveTab('sections')}
                    className="p-4 rounded-xl border border-[#E7E2D9] hover:border-[#159EAA] text-left transition-all hover:shadow-sm"
                  >
                    <Layers className="w-5 h-5 text-[#F27D88] mb-2" />
                    <div className="font-bold text-sm text-[#263638]">Reorder Page Sections</div>
                    <div className="text-xs text-[#657477] mt-1">Show, hide, or re-sequence homepage blocks.</div>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: INBOX */}
          {activeTab === 'inbox' && (
            <div className="max-w-5xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-[#E7E2D9]">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setInboxFilter('all')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      inboxFilter === 'all' ? 'bg-[#159EAA] text-white' : 'bg-[#F0EBE1] text-[#263638]'
                    }`}
                  >
                    All Submissions ({enquiriesInbox.length})
                  </button>
                  <button
                    onClick={() => setInboxFilter('tour')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      inboxFilter === 'tour' ? 'bg-[#159EAA] text-white' : 'bg-[#F0EBE1] text-[#263638]'
                    }`}
                  >
                    Tour Requests ({enquiriesInbox.filter(e => e.type === 'tour').length})
                  </button>
                  <button
                    onClick={() => setInboxFilter('registration')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      inboxFilter === 'registration' ? 'bg-[#159EAA] text-white' : 'bg-[#F0EBE1] text-[#263638]'
                    }`}
                  >
                    Admissions ({enquiriesInbox.filter(e => e.type === 'registration').length})
                  </button>
                  <button
                    onClick={() => setInboxFilter('enquiry')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      inboxFilter === 'enquiry' ? 'bg-[#159EAA] text-white' : 'bg-[#F0EBE1] text-[#263638]'
                    }`}
                  >
                    General ({enquiriesInbox.filter(e => e.type === 'enquiry').length})
                  </button>
                </div>
              </div>

              {filteredInbox.length === 0 ? (
                <div className="bg-white p-12 rounded-2xl border border-[#E7E2D9] text-center">
                  <Inbox className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <h3 className="font-bold text-lg text-[#263638]">No submissions found</h3>
                  <p className="text-sm text-[#657477]">Form submissions from the live website will appear here in real time.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredInbox.map(item => (
                    <div
                      key={item.id}
                      className={`bg-white p-5 rounded-2xl border transition-all ${
                        item.status === 'new' ? 'border-[#159EAA] shadow-sm ring-1 ring-[#159EAA]/20' : 'border-[#E7E2D9]'
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs ${
                              item.type === 'tour'
                                ? 'bg-[#DDF4F2] text-[#087681]'
                                : item.type === 'registration'
                                ? 'bg-[#FEF6DF] text-[#916E0A]'
                                : 'bg-[#FBE4E7] text-[#C24151]'
                            }`}
                          >
                            {item.type === 'tour' ? 'TOUR' : item.type === 'registration' ? 'REG' : 'ENQ'}
                          </div>
                          <div>
                            <h4 className="font-bold text-[#263638] text-base">{item.senderName}</h4>
                            <span className="text-xs text-[#657477]">
                              Received {new Date(item.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-[#657477]">Status:</span>
                          <select
                            value={item.status}
                            onChange={e => {
                              updateEnquiryStatus(item.id, e.target.value as any);
                              showNotification(`Marked as ${e.target.value}`);
                            }}
                            className={`text-xs font-bold px-3 py-1.5 rounded-lg border focus:outline-none ${
                              item.status === 'new'
                                ? 'bg-[#DDF4F2] text-[#087681] border-[#159EAA]/30'
                                : item.status === 'contacted'
                                ? 'bg-[#FEF6DF] text-[#916E0A] border-[#F5CB59]/50'
                                : 'bg-gray-100 text-gray-700 border-gray-200'
                            }`}
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="closed">Closed</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs bg-[#FBF9F4] p-3 rounded-xl mb-3">
                        <div className="flex items-center gap-2 text-[#263638]">
                          <Mail className="w-3.5 h-3.5 text-[#159EAA]" />
                          <a href={`mailto:${item.email}`} className="hover:underline font-semibold">{item.email}</a>
                        </div>
                        <div className="flex items-center gap-2 text-[#263638]">
                          <Phone className="w-3.5 h-3.5 text-[#159EAA]" />
                          <a href={`tel:${item.phone}`} className="hover:underline font-semibold">{item.phone}</a>
                        </div>
                        <div className="col-span-1 md:col-span-2 flex items-center gap-2 text-[#657477]">
                          <Calendar className="w-3.5 h-3.5 text-[#159EAA]" />
                          <span>{item.dateOrStage}</span>
                        </div>
                      </div>

                      {item.messageOrNotes && (
                        <div className="text-xs text-[#263638] bg-white p-3 rounded-lg border border-[#E7E2D9] whitespace-pre-line">
                          <span className="font-bold text-[#657477] block mb-1">Parent Note / Details:</span>
                          {item.messageOrNotes}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: THEME SETTINGS */}
          {activeTab === 'theme' && (
            <div className="max-w-4xl space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-[#E7E2D9] shadow-sm space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-[#263638]">Brand Color Palette</h3>
                  <p className="text-xs text-[#657477]">
                    Edit color tokens live. Changes instantly reflect across headers, buttons, cards, badges, and accents.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#657477] uppercase tracking-wider mb-1.5">
                      Primary Brand Teal
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={theme.colorPrimary}
                        onChange={e => updateTheme({ colorPrimary: e.target.value })}
                        className="w-10 h-10 rounded-lg cursor-pointer border border-[#E7E2D9]"
                      />
                      <input
                        type="text"
                        value={theme.colorPrimary}
                        onChange={e => updateTheme({ colorPrimary: e.target.value })}
                        className="flex-1 px-3 py-2 text-xs font-mono rounded-lg border border-[#D5CFC4]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#657477] uppercase tracking-wider mb-1.5">
                      Primary Deep Shade
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={theme.colorPrimaryDark}
                        onChange={e => updateTheme({ colorPrimaryDark: e.target.value })}
                        className="w-10 h-10 rounded-lg cursor-pointer border border-[#E7E2D9]"
                      />
                      <input
                        type="text"
                        value={theme.colorPrimaryDark}
                        onChange={e => updateTheme({ colorPrimaryDark: e.target.value })}
                        className="flex-1 px-3 py-2 text-xs font-mono rounded-lg border border-[#D5CFC4]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#657477] uppercase tracking-wider mb-1.5">
                      Secondary Sunshine Yellow
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={theme.colorSecondary}
                        onChange={e => updateTheme({ colorSecondary: e.target.value })}
                        className="w-10 h-10 rounded-lg cursor-pointer border border-[#E7E2D9]"
                      />
                      <input
                        type="text"
                        value={theme.colorSecondary}
                        onChange={e => updateTheme({ colorSecondary: e.target.value })}
                        className="flex-1 px-3 py-2 text-xs font-mono rounded-lg border border-[#D5CFC4]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#657477] uppercase tracking-wider mb-1.5">
                      Accent Soft Coral
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={theme.colorAccentCoral}
                        onChange={e => updateTheme({ colorAccentCoral: e.target.value })}
                        className="w-10 h-10 rounded-lg cursor-pointer border border-[#E7E2D9]"
                      />
                      <input
                        type="text"
                        value={theme.colorAccentCoral}
                        onChange={e => updateTheme({ colorAccentCoral: e.target.value })}
                        className="flex-1 px-3 py-2 text-xs font-mono rounded-lg border border-[#D5CFC4]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#657477] uppercase tracking-wider mb-1.5">
                      Canvas Warm Cream
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={theme.colorBackground}
                        onChange={e => updateTheme({ colorBackground: e.target.value })}
                        className="w-10 h-10 rounded-lg cursor-pointer border border-[#E7E2D9]"
                      />
                      <input
                        type="text"
                        value={theme.colorBackground}
                        onChange={e => updateTheme({ colorBackground: e.target.value })}
                        className="flex-1 px-3 py-2 text-xs font-mono rounded-lg border border-[#D5CFC4]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#657477] uppercase tracking-wider mb-1.5">
                      Typography Deep Slate
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={theme.colorText}
                        onChange={e => updateTheme({ colorText: e.target.value })}
                        className="w-10 h-10 rounded-lg cursor-pointer border border-[#E7E2D9]"
                      />
                      <input
                        type="text"
                        value={theme.colorText}
                        onChange={e => updateTheme({ colorText: e.target.value })}
                        className="flex-1 px-3 py-2 text-xs font-mono rounded-lg border border-[#D5CFC4]"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E7E2D9] grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#657477] uppercase tracking-wider mb-1.5">
                      Card Corner Radius
                    </label>
                    <select
                      value={theme.radiusCard}
                      onChange={e => updateTheme({ radiusCard: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-[#D5CFC4] text-xs bg-white"
                    >
                      <option value="1rem">Subtle (16px / 1rem)</option>
                      <option value="1.5rem">Rounded (24px / 1.5rem)</option>
                      <option value="2rem">Playful Soft (32px / 2rem - Default)</option>
                      <option value="2.5rem">Extra Pill-soft (40px / 2.5rem)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#657477] uppercase tracking-wider mb-1.5">
                      Button Geometry
                    </label>
                    <select
                      value={theme.radiusButton}
                      onChange={e => updateTheme({ radiusButton: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-[#D5CFC4] text-xs bg-white"
                    >
                      <option value="9999px">Pill / Full Capsule (Default)</option>
                      <option value="1rem">Rounded Corners (16px)</option>
                      <option value="0.5rem">Crisp Rounded (8px)</option>
                    </select>
                  </div>
                </div>

                <div className="p-4 bg-[#FBF9F4] rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-[#159EAA]" />
                    <span className="text-xs font-semibold text-[#263638]">
                      Real-time CSS variable bindings are active.
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      updateTheme(defaultThemeSettings);
                      showNotification('Theme restored to approved defaults');
                    }}
                    className="text-xs font-bold text-[#087681] hover:underline"
                  >
                    Restore Default Colors
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: SECTIONS MANAGER */}
          {activeTab === 'sections' && (
            <div className="max-w-4xl space-y-4">
              <div className="bg-white p-4 rounded-2xl border border-[#E7E2D9] flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-sm text-[#263638]">Homepage Section Hierarchy</h3>
                  <p className="text-xs text-[#657477]">
                    Toggle visibility on/off or reorder layout components with instant live preview.
                  </p>
                </div>
                <span className="text-xs font-bold px-3 py-1 bg-[#DDF4F2] text-[#087681] rounded-lg">
                  {sections.filter(s => s.isVisible).length} Active Sections
                </span>
              </div>

              <div className="space-y-2">
                {sections.map((section, idx) => (
                  <div
                    key={section.id || section.sectionKey}
                    className={`bg-white p-4 rounded-2xl border flex items-center justify-between gap-4 transition-all ${
                      section.isVisible ? 'border-[#E7E2D9]' : 'border-dashed border-gray-300 opacity-60 bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="flex flex-col gap-1">
                        <button
                          disabled={idx === 0}
                          onClick={() => moveSection(idx, 'up')}
                          className="p-1 text-gray-400 hover:text-[#159EAA] disabled:opacity-20"
                        >
                          <ArrowUp className="w-4 h-4" />
                        </button>
                        <button
                          disabled={idx === sections.length - 1}
                          onClick={() => moveSection(idx, 'down')}
                          className="p-1 text-gray-400 hover:text-[#159EAA] disabled:opacity-20"
                        >
                          <ArrowDown className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-[#8A9799]">#{idx + 1}</span>
                          <span className="font-bold text-sm text-[#263638] truncate">{section.title}</span>
                          {section.badge && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#DDF4F2] text-[#087681] font-semibold">
                              {section.badge}
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-[#8A9799] font-mono mt-0.5 truncate">
                          Key: {section.sectionKey} | Archetype: {section.sectionType}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleSectionVisibility(section.sectionKey)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors ${
                          section.isVisible
                            ? 'bg-[#E7F5E9] text-[#248232] hover:bg-[#D4EED8]'
                            : 'bg-[#FBE4E7] text-[#C24151] hover:bg-[#F7D2D7]'
                        }`}
                      >
                        {section.isVisible ? (
                          <>
                            <Eye className="w-3.5 h-3.5" />
                            <span>Visible</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3.5 h-3.5" />
                            <span>Hidden</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: ROOMS */}
          {activeTab === 'rooms' && (
            <div className="max-w-4xl space-y-6">
              {rooms.map(room => (
                <div key={room.id} className="bg-white p-6 rounded-2xl border border-[#E7E2D9] shadow-sm space-y-4">
                  <div className="flex items-center justify-between border-b border-[#E7E2D9] pb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: room.accentColor }}
                      />
                      <h3 className="font-bold text-base text-[#263638]">{room.name}</h3>
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#F0EBE1] text-[#263638]">
                        {room.ageGroup}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#657477] uppercase tracking-wider mb-1">
                        Room Name
                      </label>
                      <input
                        type="text"
                        value={room.name}
                        onChange={e => updateRoom({ ...room, name: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-[#D5CFC4]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#657477] uppercase tracking-wider mb-1">
                        Age Group
                      </label>
                      <input
                        type="text"
                        value={room.ageGroup}
                        onChange={e => updateRoom({ ...room, ageGroup: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-[#D5CFC4]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#657477] uppercase tracking-wider mb-1">
                        Staff Ratio
                      </label>
                      <input
                        type="text"
                        value={room.staffRatio}
                        onChange={e => updateRoom({ ...room, staffRatio: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-[#D5CFC4]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#657477] uppercase tracking-wider mb-1">
                        Accent Color Hex
                      </label>
                      <input
                        type="text"
                        value={room.accentColor}
                        onChange={e => updateRoom({ ...room, accentColor: e.target.value })}
                        className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-[#D5CFC4]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#657477] uppercase tracking-wider mb-1">
                      Short Overview Description
                    </label>
                    <textarea
                      rows={2}
                      value={room.shortDescription}
                      onChange={e => updateRoom({ ...room, shortDescription: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#D5CFC4]"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 6: TESTIMONIALS */}
          {activeTab === 'testimonials' && (
            <div className="max-w-4xl space-y-4">
              <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-[#E7E2D9]">
                <span className="font-bold text-sm text-[#263638]">Family Testimonials ({testimonials.length})</span>
                <button
                  onClick={() => {
                    const newItem = {
                      id: 'test_' + Date.now(),
                      parentQuote: 'Falgoon Little Star Nursery has been our child’s second home. The care, warmth, and learning are truly outstanding.',
                      childStage: 'Parents of New Child',
                      family_note: 'Attending full time',
                      location: 'London, UK',
                      familyNote: 'Attending 1 year'
                    };
                    updateTestimonials([newItem, ...testimonials]);
                    showNotification('New testimonial added');
                  }}
                  className="px-3 py-1.5 bg-[#159EAA] hover:bg-[#087681] text-white text-xs font-bold rounded-lg flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Add Review
                </button>
              </div>

              {testimonials.map((t, idx) => (
                <div key={t.id} className="bg-white p-5 rounded-2xl border border-[#E7E2D9] space-y-3">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-[#159EAA]">Review #{idx + 1}</span>
                    <button
                      onClick={() => {
                        updateTestimonials(testimonials.filter(item => item.id !== t.id));
                        showNotification('Testimonial removed');
                      }}
                      className="text-[#C24151] hover:bg-[#FBE4E7] p-1.5 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#657477] uppercase mb-1">Parent Quote</label>
                    <textarea
                      rows={3}
                      value={t.parentQuote}
                      onChange={e => {
                        const updated = testimonials.map(item => item.id === t.id ? { ...item, parentQuote: e.target.value } : item);
                        updateTestimonials(updated);
                      }}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#D5CFC4]"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-[#657477] uppercase mb-1">Parent Name / Stage</label>
                      <input
                        type="text"
                        value={t.childStage}
                        onChange={e => {
                          const updated = testimonials.map(item => item.id === t.id ? { ...item, childStage: e.target.value } : item);
                          updateTestimonials(updated);
                        }}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-[#D5CFC4]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-[#657477] uppercase mb-1">Family Attendance Note</label>
                      <input
                        type="text"
                        value={t.familyNote}
                        onChange={e => {
                          const updated = testimonials.map(item => item.id === t.id ? { ...item, familyNote: e.target.value } : item);
                          updateTestimonials(updated);
                        }}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-[#D5CFC4]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 7: FAQS */}
          {activeTab === 'faqs' && (
            <div className="max-w-4xl space-y-4">
              <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-[#E7E2D9]">
                <span className="font-bold text-sm text-[#263638]">Questions & Answers ({faqs.length})</span>
                <button
                  onClick={() => {
                    const newFaq = {
                      id: 'faq_' + Date.now(),
                      category: 'general' as const,
                      question: 'What are the nursery drop-off and collection procedures?',
                      answer: 'We provide secure biometric entry, key-person welcoming at your room door, and digital sign-in logs to ensure smooth transitions.'
                    };
                    updateFAQs([newFaq, ...faqs]);
                    showNotification('New FAQ added');
                  }}
                  className="px-3 py-1.5 bg-[#159EAA] hover:bg-[#087681] text-white text-xs font-bold rounded-lg flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Add FAQ
                </button>
              </div>

              {faqs.map((faq, idx) => (
                <div key={faq.id} className="bg-white p-5 rounded-2xl border border-[#E7E2D9] space-y-3">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-[#159EAA]">FAQ #{idx + 1} ({faq.category})</span>
                    <button
                      onClick={() => {
                        updateFAQs(faqs.filter(f => f.id !== faq.id));
                        showNotification('FAQ removed');
                      }}
                      className="text-[#C24151] hover:bg-[#FBE4E7] p-1.5 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#657477] uppercase mb-1">Question</label>
                    <input
                      type="text"
                      value={faq.question}
                      onChange={e => {
                        const updated = faqs.map(item => item.id === faq.id ? { ...item, question: e.target.value } : item);
                        updateFAQs(updated);
                      }}
                      className="w-full px-3 py-2 text-xs font-bold rounded-lg border border-[#D5CFC4]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#657477] uppercase mb-1">Answer</label>
                    <textarea
                      rows={3}
                      value={faq.answer}
                      onChange={e => {
                        const updated = faqs.map(item => item.id === faq.id ? { ...item, answer: e.target.value } : item);
                        updateFAQs(updated);
                      }}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#D5CFC4]"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 8: MEDIA LIBRARY */}
          {activeTab === 'media' && (
            <div className="max-w-5xl space-y-6">
              <MediaAssetsManager />
            </div>
          )}

          {/* TAB 9: SITE SETTINGS */}
          {activeTab === 'settings' && (
            <div className="max-w-4xl space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-[#E7E2D9] shadow-sm space-y-4">
                <h3 className="text-base font-bold text-[#263638]">Nursery Identity & Contact Information</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#657477] uppercase tracking-wider mb-1">
                      Nursery Name
                    </label>
                    <input
                      type="text"
                      value={settings.businessName}
                      onChange={e => updateSettings({ businessName: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#D5CFC4]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#657477] uppercase tracking-wider mb-1">
                      Brand Tagline
                    </label>
                    <input
                      type="text"
                      value={settings.tagline}
                      onChange={e => updateSettings({ tagline: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#D5CFC4]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#657477] uppercase tracking-wider mb-1">
                      Contact Telephone
                    </label>
                    <input
                      type="text"
                      value={settings.contactPhone}
                      onChange={e => updateSettings({ contactPhone: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#D5CFC4]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#657477] uppercase tracking-wider mb-1">
                      Enquiries Email
                    </label>
                    <input
                      type="email"
                      value={settings.contactEmail}
                      onChange={e => updateSettings({ contactEmail: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#D5CFC4]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#657477] uppercase tracking-wider mb-1">
                      Age Range
                    </label>
                    <input
                      type="text"
                      value={settings.ageRange}
                      onChange={e => updateSettings({ ageRange: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#D5CFC4]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#657477] uppercase tracking-wider mb-1">
                      Opening Days
                    </label>
                    <input
                      type="text"
                      value={settings.openingHoursDays}
                      onChange={e => updateSettings({ openingHoursDays: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#D5CFC4]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#657477] uppercase tracking-wider mb-1">
                    Transport & Parking Info
                  </label>
                  <textarea
                    rows={2}
                    value={settings.transportInfo}
                    onChange={e => updateSettings({ transportInfo: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#D5CFC4]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#657477] uppercase tracking-wider mb-1">
                    Government Funded Hours Statement (15 & 30 Hours)
                  </label>
                  <textarea
                    rows={2}
                    value={settings.fundedHoursSummary}
                    onChange={e => updateSettings({ fundedHoursSummary: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#D5CFC4]"
                  />
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => showNotification('Site settings updated')}
                    className="px-5 py-2.5 bg-[#159EAA] hover:bg-[#087681] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-sm"
                  >
                    <Save className="w-4 h-4" /> Save Settings
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Fallback for other tabs */}
          {(activeTab === 'news' || activeTab === 'policies') && (
            <div className="max-w-4xl bg-white p-8 rounded-2xl border border-[#E7E2D9] text-center">
              <h3 className="font-bold text-base text-[#263638] mb-2">Content Module Active</h3>
              <p className="text-xs text-[#657477]">
                Connected to SQLAlchemy models <code className="font-mono bg-gray-100 px-1 py-0.5 rounded">news_posts</code> and <code className="font-mono bg-gray-100 px-1 py-0.5 rounded">policies</code>.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
