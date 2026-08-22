import React, { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  Shield,
  Bell,
  Layers,
  Palette,
  Inbox,
  Settings,
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  ArrowRight,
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
  Clock,
  LogOut,
  ChevronRight,
  ExternalLink,
  Lock,
  Building2,
  Check,
  X,
  Smile,
  Baby,
  GraduationCap,
  Camera,
  Image as ImageIcon
} from 'lucide-react';
import { useCMS } from '../../context/CMSContext';
import { BrandLogo } from '../DecorativeShapes';
import { RoleType, PermissionInfo } from '../../types';
import { MediaAssetsManager } from '../admin/MediaAssetsManager';

export const AdminDashboard: React.FC = () => {
  const {
    settings,
    theme,
    announcement,
    sections,
    rooms,
    usersList,
    rolesList,
    permissionsList,
    enquiriesInbox,
    currentUser,
    setActiveView,
    logout,
    updateSettings,
    updateTheme,
    updateAnnouncement,
    toggleSectionVisibility,
    updateSectionVariant,
    updateSectionStatus,
    updateSectionMeta,
    reorderSections,
    updateRoom,
    gallery,
    createGalleryItem,
    updateGallery,
    deleteGalleryItem,
    routines,
    updateDailyRoutines,
    updateRolePermissions,
    createUser,
    updateUser,
    deleteUser,
    updateEnquiryStatus,
    resetToDefaults
  } = useCMS();

  const [activeTab, setActiveTab] = useState<
    'overview' | 'rbac' | 'announcements' | 'header_hero' | 'sections' | 'theme' | 'rooms' | 'gallery' | 'routines' | 'media' | 'inbox' | 'settings'
  >('overview');

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Gallery Form State
  const [isAddPhotoOpen, setIsAddPhotoOpen] = useState(false);
  const [newPhotoTitle, setNewPhotoTitle] = useState('');
  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [newPhotoCategory, setNewPhotoCategory] = useState<string>('creative');
  const [newPhotoAlt, setNewPhotoAlt] = useState('');
  const [newPhotoCaption, setNewPhotoCaption] = useState('');

  // Daily Routine Form State
  const [isAddRoutineOpen, setIsAddRoutineOpen] = useState(false);
  const [newRoutineTime, setNewRoutineTime] = useState('');
  const [newRoutineTitle, setNewRoutineTitle] = useState('');
  const [newRoutineCategory, setNewRoutineCategory] = useState<string>('learning');
  const [newRoutineDesc, setNewRoutineDesc] = useState('');
  const [newRoutineIcon, setNewRoutineIcon] = useState('Sparkles');

  // User Creation Form State
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState<RoleType>('guardian');
  const [newUserPhone, setNewUserPhone] = useState('');

  // Selected Role for Permission Matrix
  const [selectedRoleTab, setSelectedRoleTab] = useState<string>('guardian');

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName || !newUserEmail) return;
    createUser({
      fullName: newUserName,
      email: newUserEmail,
      phone: newUserPhone,
      role: rolesList.find(r => r.name === newUserRole)
    });
    setNewUserName('');
    setNewUserEmail('');
    setNewUserPhone('');
    setIsAddUserOpen(false);
    showToast('New user created successfully');
  };

  const handleMoveSection = (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= sections.length) return;
    const newSections = [...sections];
    const temp = newSections[index];
    newSections[index] = newSections[newIndex];
    newSections[newIndex] = temp;
    reorderSections(newSections);
    showToast('Section order updated');
  };

  const handleAddGalleryPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPhotoUrl) {
      showToast('Please provide an image URL or choose from Media');
      return;
    }
    await createGalleryItem({
      src: newPhotoUrl,
      title: newPhotoTitle || 'Nursery Activity',
      alt: newPhotoAlt || newPhotoTitle || 'Children learning and playing at Falgoon Nursery',
      category: newPhotoCategory,
      caption: newPhotoCaption || newPhotoTitle
    });
    setNewPhotoUrl('');
    setNewPhotoTitle('');
    setNewPhotoAlt('');
    setNewPhotoCaption('');
    setIsAddPhotoOpen(false);
    showToast('New photo added to Gallery');
  };

  const handleDeleteGalleryPhoto = async (id: string, title?: string) => {
    if (window.confirm(`Delete "${title || 'this photo'}" from the gallery?`)) {
      await deleteGalleryItem(id);
      showToast('Photo removed from Gallery');
    }
  };

  const handleAddRoutineStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoutineTime || !newRoutineTitle) {
      showToast('Please enter both time and title');
      return;
    }
    const newStep = {
      id: `step-${Date.now()}`,
      timeSlot: newRoutineTime,
      title: newRoutineTitle,
      category: newRoutineCategory,
      description: newRoutineDesc,
      icon: newRoutineIcon
    };
    updateDailyRoutines([...routines, newStep]);
    setNewRoutineTime('');
    setNewRoutineTitle('');
    setNewRoutineDesc('');
    setIsAddRoutineOpen(false);
    showToast('Daily routine step added');
  };

  const handleDeleteRoutineStep = (index: number) => {
    const updated = routines.filter((_, i) => i !== index);
    updateDailyRoutines(updated);
    showToast('Routine step removed');
  };

  const handleMoveRoutineStep = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= routines.length) return;
    const updated = [...routines];
    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;
    updateDailyRoutines(updated);
    showToast('Routine order updated');
  };

  const handleTogglePermission = (roleId: string, permName: string) => {
    const role = rolesList.find(r => r.id === roleId);
    if (!role) return;
    const currentPermNames = role.permissions?.map(p => p.name) || [];
    let updatedPermNames: string[];
    if (currentPermNames.includes(permName)) {
      updatedPermNames = currentPermNames.filter(name => name !== permName);
    } else {
      updatedPermNames = [...currentPermNames, permName];
    }
    updateRolePermissions(roleId, updatedPermNames);
    showToast(`Updated permissions for ${role.displayName}`);
  };

  // Group permissions by category
  const permissionsByCategory: Record<string, PermissionInfo[]> = (permissionsList || []).reduce<Record<string, PermissionInfo[]>>((acc, perm) => {
    if (!acc[perm.category]) {
      acc[perm.category] = [];
    }
    acc[perm.category].push(perm);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-[#F4F7F6] text-[#263638] flex flex-col">
      {/* Top Admin Header Bar */}
      <header className="bg-white border-b border-[#E2ECEB] sticky top-0 z-30 px-4 sm:px-8 py-3 flex items-center justify-between shadow-2xs">
        <div className="flex items-center gap-3">
          <BrandLogo />
          <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-[#DDF4F2] text-[#087681] text-xs font-bold">
            Platform Admin Control Hub
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveView('public')}
            className="px-4 py-2 rounded-full border border-[#159EAA] text-[#087681] hover:bg-[#DDF4F2] text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-4 h-4" />
            <span>View Public Website</span>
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

      {/* Main Admin Grid */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Sidebar Navigation */}
        <aside className="lg:col-span-3 space-y-1">
          <div className="bg-white rounded-3xl p-4 shadow-sm border border-[#E2ECEB] space-y-1">
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-all cursor-pointer ${
                activeTab === 'overview' ? 'bg-[#159EAA] text-white shadow-md' : 'text-[#657477] hover:bg-[#F4F7F6] hover:text-[#263638]'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Overview & KPIs</span>
            </button>

            <button
              onClick={() => setActiveTab('rbac')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-all cursor-pointer ${
                activeTab === 'rbac' ? 'bg-[#159EAA] text-white shadow-md' : 'text-[#657477] hover:bg-[#F4F7F6] hover:text-[#263638]'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>Users & RBAC Matrix</span>
            </button>

            <button
              onClick={() => setActiveTab('announcements')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-all cursor-pointer ${
                activeTab === 'announcements' ? 'bg-[#159EAA] text-white shadow-md' : 'text-[#657477] hover:bg-[#F4F7F6] hover:text-[#263638]'
              }`}
            >
              <Bell className="w-4 h-4" />
              <span>Top Announcement Bar</span>
            </button>

            <button
              onClick={() => setActiveTab('header_hero')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-all cursor-pointer ${
                activeTab === 'header_hero' ? 'bg-[#159EAA] text-white shadow-md' : 'text-[#657477] hover:bg-[#F4F7F6] hover:text-[#263638]'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Header & Hero Variants</span>
            </button>

            <button
              onClick={() => setActiveTab('sections')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-all cursor-pointer ${
                activeTab === 'sections' ? 'bg-[#159EAA] text-white shadow-md' : 'text-[#657477] hover:bg-[#F4F7F6] hover:text-[#263638]'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Page Sections Layout</span>
            </button>

            <button
              onClick={() => setActiveTab('theme')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-all cursor-pointer ${
                activeTab === 'theme' ? 'bg-[#159EAA] text-white shadow-md' : 'text-[#657477] hover:bg-[#F4F7F6] hover:text-[#263638]'
              }`}
            >
              <Palette className="w-4 h-4" />
              <span>Design Tokens & Theme</span>
            </button>

            <button
              onClick={() => setActiveTab('rooms')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-all cursor-pointer ${
                activeTab === 'rooms' ? 'bg-[#159EAA] text-white shadow-md' : 'text-[#657477] hover:bg-[#F4F7F6] hover:text-[#263638]'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Nursery Rooms & Ratios</span>
            </button>

            <button
              onClick={() => setActiveTab('gallery')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-all cursor-pointer ${
                activeTab === 'gallery' ? 'bg-[#159EAA] text-white shadow-md' : 'text-[#657477] hover:bg-[#F4F7F6] hover:text-[#263638]'
              }`}
            >
              <Camera className="w-4 h-4" />
              <span>Photo Gallery CMS</span>
            </button>

            <button
              onClick={() => setActiveTab('routines')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-all cursor-pointer ${
                activeTab === 'routines' ? 'bg-[#159EAA] text-white shadow-md' : 'text-[#657477] hover:bg-[#F4F7F6] hover:text-[#263638]'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>Daily Rhythm Schedule</span>
            </button>

            <button
              onClick={() => setActiveTab('media')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-all cursor-pointer ${
                activeTab === 'media' ? 'bg-[#159EAA] text-white shadow-md' : 'text-[#657477] hover:bg-[#F4F7F6] hover:text-[#263638]'
              }`}
            >
              <ImageIcon className="w-4 h-4" />
              <span>Media Assets & Uploads</span>
            </button>

            <button
              onClick={() => setActiveTab('inbox')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-all cursor-pointer ${
                activeTab === 'inbox' ? 'bg-[#159EAA] text-white shadow-md' : 'text-[#657477] hover:bg-[#F4F7F6] hover:text-[#263638]'
              }`}
            >
              <Inbox className="w-4 h-4" />
              <span>Tours & Enquiries Inbox</span>
              {enquiriesInbox.filter(e => e.status === 'new').length > 0 && (
                <span className="ml-auto px-2 py-0.5 rounded-full bg-[#F27D88] text-white text-xs font-bold">
                  {enquiriesInbox.filter(e => e.status === 'new').length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-all cursor-pointer ${
                activeTab === 'settings' ? 'bg-[#159EAA] text-white shadow-md' : 'text-[#657477] hover:bg-[#F4F7F6] hover:text-[#263638]'
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>Site Info & Footer</span>
            </button>
          </div>

          {/* Quick System Reset */}
          <div className="p-4 bg-white rounded-3xl border border-[#E2ECEB] text-center space-y-2">
            <p className="text-xs text-[#657477]">Need to restore approved initial state?</p>
            <button
              onClick={() => {
                if (window.confirm('Reset all CMS content and RBAC permissions to approved defaults?')) {
                  resetToDefaults();
                  showToast('Restored approved defaults');
                }
              }}
              className="w-full py-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restore Defaults</span>
            </button>
          </div>
        </aside>

        {/* Right Main Content Panel */}
        <main className="lg:col-span-9 space-y-6">
          
          {/* Toast Notification */}
          {toastMessage && (
            <div className="p-4 rounded-2xl bg-[#E7F5E9] text-[#2E7D32] border border-[#A5D6A7] font-bold text-sm flex items-center gap-2 animate-fadeIn shadow-sm">
              <CheckCircle className="w-5 h-5" />
              <span>{toastMessage}</span>
            </div>
          )}

          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Top Banner */}
              <div className="bg-gradient-to-r from-[#087681] to-[#159EAA] text-white p-6 sm:p-8 rounded-3xl shadow-lg relative overflow-hidden">
                <div className="relative z-10 space-y-2">
                  <h2 className="text-2xl sm:text-3xl font-bold font-heading">
                    Welcome back, {currentUser?.fullName || 'Nursery Director'}
                  </h2>
                  <p className="text-white/80 text-sm max-w-xl">
                    Live dynamic CMS with Enterprise RBAC. Control site layouts, page section variants, top bar announcements, design tokens, and role permissions.
                  </p>
                </div>
              </div>

              {/* KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-3xl border border-[#E2ECEB] shadow-2xs">
                  <p className="text-xs font-bold text-[#657477] uppercase">Total Enquiries</p>
                  <p className="text-3xl font-bold font-heading text-[#263638] mt-1">{enquiriesInbox.length}</p>
                  <p className="text-xs text-[#087681] mt-1">
                    {enquiriesInbox.filter(e => e.status === 'new').length} require response
                  </p>
                </div>

                <div className="bg-white p-5 rounded-3xl border border-[#E2ECEB] shadow-2xs">
                  <p className="text-xs font-bold text-[#657477] uppercase">Page Sections</p>
                  <p className="text-3xl font-bold font-heading text-[#263638] mt-1">{sections.length}</p>
                  <p className="text-xs text-[#2E7D32] mt-1">
                    {sections.filter(s => s.isVisible).length} active sections
                  </p>
                </div>

                <div className="bg-white p-5 rounded-3xl border border-[#E2ECEB] shadow-2xs">
                  <p className="text-xs font-bold text-[#657477] uppercase">System Users</p>
                  <p className="text-3xl font-bold font-heading text-[#263638] mt-1">{usersList.length}</p>
                  <p className="text-xs text-[#657477] mt-1">3 system roles</p>
                </div>

                <div className="bg-white p-5 rounded-3xl border border-[#E2ECEB] shadow-2xs">
                  <p className="text-xs font-bold text-[#657477] uppercase">Top Announcement</p>
                  <p className="text-base font-bold font-heading text-[#263638] mt-1 line-clamp-1">
                    {announcement.isActive ? 'Active & Live' : 'Disabled'}
                  </p>
                  <p className="text-xs text-[#657477] mt-1 line-clamp-1">{announcement.message}</p>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white p-6 rounded-3xl border border-[#E2ECEB] shadow-2xs space-y-4">
                <h3 className="text-base font-bold text-[#263638]">Quick CMS Controls</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    onClick={() => setActiveTab('header_hero')}
                    className="p-4 rounded-2xl border border-[#E2ECEB] hover:border-[#159EAA] hover:bg-[#DDF4F2]/30 text-left transition-all cursor-pointer"
                  >
                    <p className="font-bold text-sm text-[#263638]">Switch Header / Hero Layout</p>
                    <p className="text-xs text-[#657477] mt-1">Current: {settings.headerVariant || 'default'}</p>
                  </button>

                  <button
                    onClick={() => setActiveTab('announcements')}
                    className="p-4 rounded-2xl border border-[#E2ECEB] hover:border-[#F5CB59] hover:bg-[#FFF4CF]/30 text-left transition-all cursor-pointer"
                  >
                    <p className="font-bold text-sm text-[#263638]">Edit Announcement Bar</p>
                    <p className="text-xs text-[#657477] mt-1">Update top banner notice</p>
                  </button>

                  <button
                    onClick={() => setActiveTab('rbac')}
                    className="p-4 rounded-2xl border border-[#E2ECEB] hover:border-[#F27D88] hover:bg-[#FDECEE]/30 text-left transition-all cursor-pointer"
                  >
                    <p className="font-bold text-sm text-[#263638]">Manage RBAC Matrix</p>
                    <p className="text-xs text-[#657477] mt-1">Guardian & Tutor permissions</p>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: RBAC MATRIX & USERS */}
          {activeTab === 'rbac' && (
            <div className="space-y-6">
              {/* Users List & Add User */}
              <div className="bg-white p-6 rounded-3xl border border-[#E2ECEB] shadow-2xs space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-[#263638]">Registered Platform Users</h3>
                    <p className="text-xs text-[#657477]">Manage administrator, guardian, and tutor accounts</p>
                  </div>
                  <button
                    onClick={() => setIsAddUserOpen(!isAddUserOpen)}
                    className="px-4 py-2 rounded-full bg-[#159EAA] hover:bg-[#087681] text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Create User</span>
                  </button>
                </div>

                {/* Add User Modal / Inline Form */}
                {isAddUserOpen && (
                  <form onSubmit={handleCreateUser} className="p-4 rounded-2xl bg-[#F4F7F6] border border-[#E2ECEB] space-y-3">
                    <p className="text-xs font-bold text-[#263638]">Add New User</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        placeholder="Full Name"
                        value={newUserName}
                        onChange={e => setNewUserName(e.target.value)}
                        className="px-3 py-2 bg-white rounded-xl border border-[#D5E2E1] text-xs focus:outline-none focus:border-[#159EAA]"
                      />
                      <input
                        type="email"
                        required
                        placeholder="Email Address"
                        value={newUserEmail}
                        onChange={e => setNewUserEmail(e.target.value)}
                        className="px-3 py-2 bg-white rounded-xl border border-[#D5E2E1] text-xs focus:outline-none focus:border-[#159EAA]"
                      />
                      <input
                        type="text"
                        placeholder="Phone Number"
                        value={newUserPhone}
                        onChange={e => setNewUserPhone(e.target.value)}
                        className="px-3 py-2 bg-white rounded-xl border border-[#D5E2E1] text-xs focus:outline-none focus:border-[#159EAA]"
                      />
                      <select
                        value={newUserRole}
                        onChange={e => setNewUserRole(e.target.value as RoleType)}
                        className="px-3 py-2 bg-white rounded-xl border border-[#D5E2E1] text-xs focus:outline-none focus:border-[#159EAA]"
                      >
                        <option value="guardian">Guardian (Parent)</option>
                        <option value="tutor">Tutor (Early Years Educator)</option>
                        <option value="platform_admin">Platform Admin</option>
                      </select>
                    </div>
                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setIsAddUserOpen(false)}
                        className="px-3 py-1.5 rounded-xl border border-[#D5E2E1] text-xs font-bold text-[#657477]"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-1.5 rounded-xl bg-[#159EAA] text-white text-xs font-bold"
                      >
                        Save User
                      </button>
                    </div>
                  </form>
                )}

                {/* Users Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#E2ECEB] text-[#657477] uppercase">
                        <th className="py-2.5 px-3">User</th>
                        <th className="py-2.5 px-3">Role</th>
                        <th className="py-2.5 px-3">Contact</th>
                        <th className="py-2.5 px-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2ECEB]">
                      {usersList.map(u => (
                        <tr key={u.id} className="hover:bg-[#FFFDF8]/50 transition-colors">
                          <td className="py-3 px-3">
                            <div className="flex items-center gap-2.5">
                              <img
                                src={u.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop'}
                                alt={u.fullName}
                                className="w-8 h-8 rounded-full object-cover border border-[#E2ECEB]"
                              />
                              <div>
                                <p className="font-bold text-[#263638]">{u.fullName}</p>
                                <p className="text-[11px] text-[#657477]">{u.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-3">
                            <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                              u.role.name === 'platform_admin' ? 'bg-[#263638] text-white' :
                              u.role.name === 'guardian' ? 'bg-[#FFF4CF] text-[#8C6B00]' :
                              'bg-[#DDF4F2] text-[#087681]'
                            }`}>
                              {u.role.displayName}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-[#657477]">
                            {u.phone || '—'}
                          </td>
                          <td className="py-3 px-3 text-right">
                            {u.role.name !== 'platform_admin' && (
                              <button
                                onClick={() => {
                                  if (window.confirm(`Delete user ${u.fullName}?`)) {
                                    deleteUser(u.id);
                                    showToast('User deleted');
                                  }
                                }}
                                className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg cursor-pointer"
                                title="Delete user"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* RBAC Permission Matrix */}
              <div className="bg-white p-6 rounded-3xl border border-[#E2ECEB] shadow-2xs space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-[#263638]">Role & Permission Matrix</h3>
                  <p className="text-xs text-[#657477]">
                    Control resource & action authorizations across application roles. Changes persist immediately.
                  </p>
                </div>

                {/* Role Switcher Tabs */}
                <div className="flex gap-2 border-b border-[#E2ECEB] pb-3">
                  {rolesList.map(r => (
                    <button
                      key={r.id}
                      onClick={() => setSelectedRoleTab(r.name)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        selectedRoleTab === r.name
                          ? 'bg-[#263638] text-white shadow-xs'
                          : 'bg-[#F4F7F6] text-[#657477] hover:text-[#263638]'
                      }`}
                    >
                      {r.displayName}
                    </button>
                  ))}
                </div>

                {/* Permission Checkboxes Grouped by Category */}
                <div className="space-y-6">
                  {Object.entries(permissionsByCategory).map(([category, perms]) => {
                    const activeRole = rolesList.find(r => r.name === selectedRoleTab);
                    const rolePerms = activeRole?.permissions?.map(p => p.name) || [];
                    const isSuperAdmin = activeRole?.name === 'platform_admin';

                    return (
                      <div key={category} className="p-4 rounded-2xl bg-[#F4F7F6]/60 border border-[#E2ECEB] space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#087681]">
                          {category} Permissions
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {perms.map(perm => {
                            const isChecked = isSuperAdmin || rolePerms.includes(perm.name);
                            return (
                              <label
                                key={perm.id}
                                className={`flex items-start gap-2.5 p-2.5 rounded-xl border bg-white cursor-pointer transition-all ${
                                  isChecked ? 'border-[#159EAA]/60 bg-[#DDF4F2]/20' : 'border-[#E2ECEB]'
                                } ${isSuperAdmin ? 'opacity-80 cursor-not-allowed' : ''}`}
                              >
                                <input
                                  type="checkbox"
                                  disabled={isSuperAdmin}
                                  checked={isChecked}
                                  onChange={() => activeRole && handleTogglePermission(activeRole.id, perm.name)}
                                  className="mt-0.5 w-4 h-4 rounded text-[#159EAA] focus:ring-[#159EAA]"
                                />
                                <div>
                                  <p className="text-xs font-bold text-[#263638]">{perm.displayName}</p>
                                  <p className="text-[11px] text-[#657477] leading-tight mt-0.5">{perm.description}</p>
                                </div>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: ANNOUNCEMENTS */}
          {activeTab === 'announcements' && (
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E2ECEB] shadow-2xs space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-[#263638]">Top Announcement Bar</h3>
                  <p className="text-xs text-[#657477]">Configure the dismissible top banner that greets visitors</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const nextActive = !announcement.isActive;
                    updateAnnouncement({ isActive: nextActive });
                    showToast(`Top announcement bar is now ${nextActive ? 'Active & Visible' : 'Disabled & Hidden'}`);
                  }}
                  className={`px-5 py-2.5 rounded-full font-bold text-xs transition-all cursor-pointer shadow-sm flex items-center gap-2 ${
                    announcement.isActive ? 'bg-[#2E7D32] hover:bg-[#256629] text-white' : 'bg-[#D5E2E1] hover:bg-[#c2d3d2] text-[#3E4F51]'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${announcement.isActive ? 'bg-white animate-pulse' : 'bg-[#657477]'}`} />
                  <span>{announcement.isActive ? 'Active (Live on Website)' : 'Disabled (Hidden from Website)'}</span>
                </button>
              </div>

              {/* Live Preview Box */}
              <div className="p-4 rounded-2xl bg-[#F4F7F6] border border-[#E2ECEB] space-y-2">
                <div className="flex items-center justify-between text-[11px] font-bold text-[#657477] uppercase tracking-wider">
                  <span>Live Banner Preview</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] ${announcement.isActive ? 'bg-[#DDF4F2] text-[#087681]' : 'bg-[#E2ECEB] text-[#657477]'}`}>
                    {announcement.isActive ? 'Status: Visible' : 'Status: Hidden'}
                  </span>
                </div>

                <div
                  className="w-full rounded-xl py-2 px-4 border flex items-center justify-between gap-2 text-xs transition-all"
                  style={{
                    backgroundColor: announcement.bgColor || '#FFF4CF',
                    color: announcement.textColor || '#263638',
                    borderColor: 'rgba(0,0,0,0.08)'
                  }}
                >
                  <div className="flex items-center gap-2 flex-wrap">
                    {announcement.badgeText && (
                      <span
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold shadow-2xs"
                        style={{
                          backgroundColor: 'rgba(255,255,255,0.7)',
                          color: announcement.textColor || '#263638'
                        }}
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>{announcement.badgeText}</span>
                      </span>
                    )}
                    <span className="font-semibold">{announcement.message || 'Sample announcement text...'}</span>
                    {announcement.linkLabel && (
                      <span className="inline-flex items-center gap-1 font-bold underline cursor-pointer">
                        <span>{announcement.linkLabel}</span>
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                  <div className="p-1 rounded-full bg-black/5 opacity-60">
                    <X className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>

              {/* Active Toggle Banner */}
              <div className="flex items-center justify-between p-4 rounded-2xl bg-[#FFFDF8] border border-[#F5CB59]">
                <div>
                  <p className="font-bold text-sm text-[#263638]">Banner Display Status</p>
                  <p className="text-xs text-[#657477]">Show or hide the announcement bar across all public pages</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const nextActive = !announcement.isActive;
                    updateAnnouncement({ isActive: nextActive });
                    showToast(`Announcement is now ${nextActive ? 'Active' : 'Disabled'}`);
                  }}
                  className={`px-4 py-2 rounded-full font-bold text-xs transition-all cursor-pointer ${
                    announcement.isActive ? 'bg-[#2E7D32] text-white' : 'bg-[#D5E2E1] text-[#657477]'
                  }`}
                >
                  {announcement.isActive ? 'Active (Visible)' : 'Disabled (Hidden)'}
                </button>
              </div>

              {/* Banner Details Form */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#263638] mb-1">Badge Text</label>
                  <input
                    type="text"
                    value={announcement.badgeText || ''}
                    onChange={e => updateAnnouncement({ badgeText: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#D5E2E1] text-xs focus:outline-none focus:border-[#159EAA]"
                    placeholder="e.g. London Day Nursery"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#263638] mb-1">Icon Style</label>
                  <select
                    value={announcement.iconName || 'Sparkles'}
                    onChange={e => updateAnnouncement({ iconName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#D5E2E1] text-xs focus:outline-none focus:border-[#159EAA]"
                  >
                    <option value="Sparkles">Sparkles ✨</option>
                    <option value="Bell">Bell 🔔</option>
                    <option value="Star">Star ⭐</option>
                    <option value="Heart">Heart 💖</option>
                    <option value="Calendar">Calendar 📅</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#263638] mb-1">Main Message</label>
                  <textarea
                    rows={2}
                    value={announcement.message || ''}
                    onChange={e => updateAnnouncement({ message: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#D5E2E1] text-xs focus:outline-none focus:border-[#159EAA]"
                    placeholder="Announcement copy..."
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#263638] mb-1">Link Label (CTA)</label>
                  <input
                    type="text"
                    value={announcement.linkLabel || ''}
                    onChange={e => updateAnnouncement({ linkLabel: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#D5E2E1] text-xs focus:outline-none focus:border-[#159EAA]"
                    placeholder="e.g. Funded Hours Accepted"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#263638] mb-1">Link URL / Target</label>
                  <input
                    type="text"
                    value={announcement.linkUrl || ''}
                    onChange={e => updateAnnouncement({ linkUrl: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#D5E2E1] text-xs focus:outline-none focus:border-[#159EAA]"
                    placeholder="e.g. #fees"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#263638] mb-1">Background Color</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={announcement.bgColor || '#FFF4CF'}
                      onChange={e => updateAnnouncement({ bgColor: e.target.value })}
                      className="w-10 h-10 rounded-xl border border-[#D5E2E1] cursor-pointer"
                    />
                    <input
                      type="text"
                      value={announcement.bgColor || '#FFF4CF'}
                      onChange={e => updateAnnouncement({ bgColor: e.target.value })}
                      className="flex-1 px-3 py-2 rounded-xl border border-[#D5E2E1] text-xs font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#263638] mb-1">Text Color</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={announcement.textColor || '#263638'}
                      onChange={e => updateAnnouncement({ textColor: e.target.value })}
                      className="w-10 h-10 rounded-xl border border-[#D5E2E1] cursor-pointer"
                    />
                    <input
                      type="text"
                      value={announcement.textColor || '#263638'}
                      onChange={e => updateAnnouncement({ textColor: e.target.value })}
                      className="flex-1 px-3 py-2 rounded-xl border border-[#D5E2E1] text-xs font-mono"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: HEADER & HERO VARIANTS */}
          {activeTab === 'header_hero' && (
            <div className="space-y-6">
              {/* Header Configuration */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E2ECEB] shadow-2xs space-y-4">
                <h3 className="text-lg font-bold text-[#263638]">Header Layout Variant</h3>
                <p className="text-xs text-[#657477]">
                  Choose from multiple architectural header variants. Changes reflect across all views instantly.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { id: 'default', name: 'Default Classic Nursery', desc: 'Logo left, full desktop dropdowns & Book Tour CTA' },
                    { id: 'centered_logo', name: 'Centered Brand Logo', desc: 'Symmetrical layout with split navigation and logo center' },
                    { id: 'minimal', name: 'Minimal Streamlined', desc: 'Clean compact bar with direct tour action' },
                    { id: 'split_navigation', name: 'Split Navigation & Contact', desc: 'Logo + quick phone links on right' }
                  ].map(v => (
                    <button
                      key={v.id}
                      onClick={() => {
                        updateSettings({ headerVariant: v.id as any });
                        showToast(`Header layout set to: ${v.name}`);
                      }}
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                        (settings.headerVariant || 'default') === v.id
                          ? 'border-[#159EAA] bg-[#DDF4F2]/30 ring-2 ring-[#159EAA]/20'
                          : 'border-[#E2ECEB] hover:border-[#159EAA]/50'
                      }`}
                    >
                      <p className="font-bold text-sm text-[#263638]">{v.name}</p>
                      <p className="text-xs text-[#657477] mt-0.5">{v.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Hero Configuration */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E2ECEB] shadow-2xs space-y-4">
                <h3 className="text-lg font-bold text-[#263638]">Hero Section Layout Variant</h3>
                <p className="text-xs text-[#657477]">
                  Control layout presentation for the primary hero banner
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'default', name: 'Default Playful Organic', desc: 'Approved organic layered photography & proof badges' },
                    { id: 'split', name: '50/50 Split Balanced', desc: 'Dual column layout with prominent typography' },
                    { id: 'full_width_image', name: 'Full-Width Image Overlay', desc: 'Immersive photo backdrop with card overlay' },
                    { id: 'centered', name: 'Centered Editorial', desc: 'Centered headline with centered photo frame' },
                    { id: 'minimal', name: 'Minimal Fast Text', desc: 'Compact headline and direct CTA buttons' }
                  ].map(v => {
                    const currentHero = sections.find(s => s.sectionKey === 'hero');
                    const currentVariant = currentHero?.variant || 'default';
                    return (
                      <button
                        key={v.id}
                        onClick={() => {
                          updateSectionVariant('hero', v.id);
                          showToast(`Hero layout set to: ${v.name}`);
                        }}
                        className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                          currentVariant === v.id
                            ? 'border-[#159EAA] bg-[#DDF4F2]/30 ring-2 ring-[#159EAA]/20'
                            : 'border-[#E2ECEB] hover:border-[#159EAA]/50'
                        }`}
                      >
                        <p className="font-bold text-sm text-[#263638]">{v.name}</p>
                        <p className="text-xs text-[#657477] mt-0.5">{v.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: PAGE SECTIONS & LAYOUT */}
          {activeTab === 'sections' && (
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E2ECEB] shadow-2xs space-y-4">
              <div>
                <h3 className="text-lg font-bold text-[#263638]">Page Layout & Section Manager</h3>
                <p className="text-xs text-[#657477]">
                  Reorder, toggle visibility, and adjust titles for all sections on the homepage.
                </p>
              </div>

              <div className="space-y-3">
                {sections.map((sec, idx) => (
                  <div
                    key={sec.id}
                    className={`p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                      sec.isVisible ? 'bg-white border-[#E2ECEB]' : 'bg-gray-50 border-gray-200 opacity-60'
                    }`}
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <span className="w-6 h-6 rounded-full bg-[#F4F7F6] text-[#657477] text-xs font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#263638] truncate">{sec.title || sec.sectionKey}</p>
                        <p className="text-xs text-[#657477] truncate">Type: {sec.sectionType} • Variant: {sec.variant || 'default'}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => handleMoveSection(idx, 'up')}
                        disabled={idx === 0}
                        className="p-1.5 rounded-lg border border-[#E2ECEB] text-[#657477] hover:text-[#263638] disabled:opacity-30 cursor-pointer"
                        title="Move Up"
                      >
                        <ArrowUp className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleMoveSection(idx, 'down')}
                        disabled={idx === sections.length - 1}
                        className="p-1.5 rounded-lg border border-[#E2ECEB] text-[#657477] hover:text-[#263638] disabled:opacity-30 cursor-pointer"
                        title="Move Down"
                      >
                        <ArrowDown className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          toggleSectionVisibility(sec.sectionKey);
                          showToast(`${sec.title || sec.sectionKey} is now ${sec.isVisible ? 'Hidden' : 'Visible'}`);
                        }}
                        className={`p-1.5 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                          sec.isVisible ? 'border-[#159EAA] text-[#087681] bg-[#DDF4F2]/50' : 'border-gray-300 text-gray-400'
                        }`}
                        title="Toggle Visibility"
                      >
                        {sec.isVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: THEME & DESIGN TOKENS */}
          {activeTab === 'theme' && (
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E2ECEB] shadow-2xs space-y-6">
              <div>
                <h3 className="text-lg font-bold text-[#263638]">Design Tokens & Theme Customizer</h3>
                <p className="text-xs text-[#657477]">
                  Real-time CSS variable updates for brand colors, card radius, and fonts.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {/* Primary Teal */}
                <div className="p-4 rounded-2xl bg-[#F4F7F6] border border-[#E2ECEB] space-y-2">
                  <label className="block text-xs font-bold text-[#263638]">Primary Teal</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={theme.colorPrimary}
                      onChange={e => updateTheme({ colorPrimary: e.target.value })}
                      className="w-9 h-9 rounded-xl border cursor-pointer"
                    />
                    <input
                      type="text"
                      value={theme.colorPrimary}
                      onChange={e => updateTheme({ colorPrimary: e.target.value })}
                      className="flex-1 px-3 py-1.5 bg-white rounded-xl border border-[#D5E2E1] text-xs font-mono"
                    />
                  </div>
                </div>

                {/* Sunshine Yellow */}
                <div className="p-4 rounded-2xl bg-[#F4F7F6] border border-[#E2ECEB] space-y-2">
                  <label className="block text-xs font-bold text-[#263638]">Sunshine Yellow (Secondary)</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={theme.colorSecondary}
                      onChange={e => updateTheme({ colorSecondary: e.target.value })}
                      className="w-9 h-9 rounded-xl border cursor-pointer"
                    />
                    <input
                      type="text"
                      value={theme.colorSecondary}
                      onChange={e => updateTheme({ colorSecondary: e.target.value })}
                      className="flex-1 px-3 py-1.5 bg-white rounded-xl border border-[#D5E2E1] text-xs font-mono"
                    />
                  </div>
                </div>

                {/* Soft Coral */}
                <div className="p-4 rounded-2xl bg-[#F4F7F6] border border-[#E2ECEB] space-y-2">
                  <label className="block text-xs font-bold text-[#263638]">Soft Coral (CTA Accent)</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={theme.colorAccentCoral}
                      onChange={e => updateTheme({ colorAccentCoral: e.target.value })}
                      className="w-9 h-9 rounded-xl border cursor-pointer"
                    />
                    <input
                      type="text"
                      value={theme.colorAccentCoral}
                      onChange={e => updateTheme({ colorAccentCoral: e.target.value })}
                      className="flex-1 px-3 py-1.5 bg-white rounded-xl border border-[#D5E2E1] text-xs font-mono"
                    />
                  </div>
                </div>

                {/* Warm Background */}
                <div className="p-4 rounded-2xl bg-[#F4F7F6] border border-[#E2ECEB] space-y-2">
                  <label className="block text-xs font-bold text-[#263638]">Page Background Tone</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={theme.colorBackground}
                      onChange={e => updateTheme({ colorBackground: e.target.value })}
                      className="w-9 h-9 rounded-xl border cursor-pointer"
                    />
                    <input
                      type="text"
                      value={theme.colorBackground}
                      onChange={e => updateTheme({ colorBackground: e.target.value })}
                      className="flex-1 px-3 py-1.5 bg-white rounded-xl border border-[#D5E2E1] text-xs font-mono"
                    />
                  </div>
                </div>

                {/* Card Radius */}
                <div className="p-4 rounded-2xl bg-[#F4F7F6] border border-[#E2ECEB] space-y-2">
                  <label className="block text-xs font-bold text-[#263638]">Card Corner Radius</label>
                  <input
                    type="text"
                    value={theme.radiusCard}
                    onChange={e => updateTheme({ radiusCard: e.target.value })}
                    className="w-full px-3 py-1.5 bg-white rounded-xl border border-[#D5E2E1] text-xs"
                    placeholder="e.g. 2rem"
                  />
                </div>

                {/* Button Radius */}
                <div className="p-4 rounded-2xl bg-[#F4F7F6] border border-[#E2ECEB] space-y-2">
                  <label className="block text-xs font-bold text-[#263638]">Button Radius</label>
                  <input
                    type="text"
                    value={theme.radiusButton}
                    onChange={e => updateTheme({ radiusButton: e.target.value })}
                    className="w-full px-3 py-1.5 bg-white rounded-xl border border-[#D5E2E1] text-xs"
                    placeholder="e.g. 9999px"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: ROOMS */}
          {activeTab === 'rooms' && (
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-3xl border border-[#E2ECEB] shadow-2xs space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#263638]">Nursery Rooms Management</h3>
                    <p className="text-xs text-[#657477]">Configure room descriptions, key features, ratios, and environments</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {rooms.map(room => (
                    <div key={room.id} className="p-5 rounded-2xl bg-[#FFFDF8] border border-[#E2ECEB] space-y-3 shadow-2xs flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="h-36 rounded-xl overflow-hidden relative group">
                          <img src={room.image} alt={room.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-[#657477] uppercase">Room Name</label>
                          <input
                            type="text"
                            value={room.name}
                            onChange={e => updateRoom({ ...room, name: e.target.value })}
                            className="w-full font-bold text-sm text-[#263638] bg-transparent border-b border-[#D5E2E1] focus:border-[#159EAA] outline-none py-1"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-[#657477] uppercase">Age Range</label>
                          <input
                            type="text"
                            value={room.ageGroup}
                            onChange={e => updateRoom({ ...room, ageGroup: e.target.value })}
                            className="w-full text-xs text-[#657477] bg-transparent border-b border-[#D5E2E1] focus:border-[#159EAA] outline-none py-1"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-[#657477] uppercase">Staff Ratio</label>
                          <input
                            type="text"
                            value={room.staffRatio}
                            onChange={e => updateRoom({ ...room, staffRatio: e.target.value })}
                            className="w-full text-xs text-[#087681] font-semibold bg-transparent border-b border-[#D5E2E1] focus:border-[#159EAA] outline-none py-1"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-[#657477] uppercase">Short Description</label>
                          <textarea
                            value={room.shortDescription}
                            onChange={e => updateRoom({ ...room, shortDescription: e.target.value })}
                            rows={2}
                            className="w-full text-xs text-[#263638] bg-white rounded-lg p-2 border border-[#D5E2E1] focus:border-[#159EAA] outline-none"
                          />
                        </div>
                      </div>
                      <button
                        onClick={() => showToast(`Saved updates for ${room.name}`)}
                        className="w-full mt-2 py-2 rounded-xl bg-[#DDF4F2] text-[#087681] font-bold text-xs hover:bg-[#159EAA] hover:text-white transition-colors cursor-pointer"
                      >
                        Save Room Changes
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB: GALLERY */}
          {activeTab === 'gallery' && (
            <div className="space-y-6">
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E2ECEB] shadow-2xs space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-[#263638]">Photo Gallery CMS</h3>
                    <p className="text-xs text-[#657477]">Manage nursery moments, filter categories, captions, and display order</p>
                  </div>
                  <button
                    onClick={() => setIsAddPhotoOpen(true)}
                    className="px-4 py-2 rounded-xl bg-[#159EAA] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs hover:bg-[#0e7b85] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Photo</span>
                  </button>
                </div>

                {/* Add Photo Modal / Inline Form */}
                {isAddPhotoOpen && (
                  <form onSubmit={handleAddGalleryPhoto} className="p-5 rounded-2xl bg-[#FFF9EE] border border-[#F5CB59]/40 space-y-4">
                    <h4 className="text-sm font-bold text-[#8C6B00]">Add New Gallery Image</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#263638] mb-1">Image URL / Path</label>
                        <input
                          type="text"
                          value={newPhotoUrl}
                          onChange={e => setNewPhotoUrl(e.target.value)}
                          placeholder="/uploads/... or https://..."
                          className="w-full px-3 py-2 bg-white rounded-xl border border-[#D5E2E1] text-xs"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#263638] mb-1">Category</label>
                        <select
                          value={newPhotoCategory}
                          onChange={e => setNewPhotoCategory(e.target.value)}
                          className="w-full px-3 py-2 bg-white rounded-xl border border-[#D5E2E1] text-xs"
                        >
                          <option value="creative">Creative & Sensory</option>
                          <option value="learning">Books & Learning</option>
                          <option value="outdoors">Outdoor Garden</option>
                          <option value="spaces">Cosy Rooms</option>
                          <option value="meals">Fresh Food</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#263638] mb-1">Title / Label</label>
                        <input
                          type="text"
                          value={newPhotoTitle}
                          onChange={e => setNewPhotoTitle(e.target.value)}
                          placeholder="e.g. Messy Play Exploration"
                          className="w-full px-3 py-2 bg-white rounded-xl border border-[#D5E2E1] text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#263638] mb-1">Alt Text (Accessibility)</label>
                        <input
                          type="text"
                          value={newPhotoAlt}
                          onChange={e => setNewPhotoAlt(e.target.value)}
                          placeholder="Detailed image description"
                          className="w-full px-3 py-2 bg-white rounded-xl border border-[#D5E2E1] text-xs"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold text-[#263638] mb-1">Caption</label>
                        <input
                          type="text"
                          value={newPhotoCaption}
                          onChange={e => setNewPhotoCaption(e.target.value)}
                          placeholder="Shown on image hover in the gallery"
                          className="w-full px-3 py-2 bg-white rounded-xl border border-[#D5E2E1] text-xs"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setIsAddPhotoOpen(false)}
                        className="px-4 py-2 rounded-xl text-xs font-bold text-[#657477] bg-white border cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#159EAA] cursor-pointer"
                      >
                        Save Photo
                      </button>
                    </div>
                  </form>
                )}

                {/* Gallery List Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {gallery.map(item => (
                    <div key={item.id} className="p-4 rounded-2xl bg-white border border-[#E2ECEB] shadow-2xs space-y-3 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="h-40 rounded-xl overflow-hidden relative group">
                          <img src={item.src} alt={item.alt} className="w-full h-full object-cover" />
                          <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-[#263638]/70 text-white text-[10px] uppercase font-bold tracking-wider">
                            {item.category}
                          </span>
                        </div>
                        <input
                          type="text"
                          value={item.title || ''}
                          onChange={e => {
                            const updated = gallery.map(g => g.id === item.id ? { ...g, title: e.target.value } : g);
                            updateGallery(updated);
                          }}
                          className="w-full font-bold text-sm text-[#263638] bg-transparent border-b border-[#D5E2E1] outline-none"
                          placeholder="Title"
                        />
                        <input
                          type="text"
                          value={item.caption || ''}
                          onChange={e => {
                            const updated = gallery.map(g => g.id === item.id ? { ...g, caption: e.target.value } : g);
                            updateGallery(updated);
                          }}
                          className="w-full text-xs text-[#657477] bg-transparent border-b border-[#D5E2E1] outline-none"
                          placeholder="Caption"
                        />
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-[#F0F5F5]">
                        <span className="text-[11px] text-[#657477]">Category: {item.category}</span>
                        <button
                          onClick={() => handleDeleteGalleryPhoto(item.id, item.title)}
                          className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg cursor-pointer"
                          title="Delete Photo"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB: DAILY ROUTINES */}
          {activeTab === 'routines' && (
            <div className="space-y-6">
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E2ECEB] shadow-2xs space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-[#263638]">Daily Rhythm Schedule CMS</h3>
                    <p className="text-xs text-[#657477]">Configure the daily sequence, time intervals, icons, and activity descriptions</p>
                  </div>
                  <button
                    onClick={() => setIsAddRoutineOpen(true)}
                    className="px-4 py-2 rounded-xl bg-[#159EAA] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs hover:bg-[#0e7b85] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Time Slot</span>
                  </button>
                </div>

                {isAddRoutineOpen && (
                  <form onSubmit={handleAddRoutineStep} className="p-5 rounded-2xl bg-[#DDF4F2]/50 border border-[#159EAA]/30 space-y-4">
                    <h4 className="text-sm font-bold text-[#087681]">Add Routine Time Slot</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#263638] mb-1">Time Interval</label>
                        <input
                          type="text"
                          value={newRoutineTime}
                          onChange={e => setNewRoutineTime(e.target.value)}
                          placeholder="e.g. 08:00 - 08:45"
                          className="w-full px-3 py-2 bg-white rounded-xl border border-[#D5E2E1] text-xs"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#263638] mb-1">Activity Title</label>
                        <input
                          type="text"
                          value={newRoutineTitle}
                          onChange={e => setNewRoutineTitle(e.target.value)}
                          placeholder="e.g. Morning Welcome & Breakfast"
                          className="w-full px-3 py-2 bg-white rounded-xl border border-[#D5E2E1] text-xs"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#263638] mb-1">Category</label>
                        <select
                          value={newRoutineCategory}
                          onChange={e => setNewRoutineCategory(e.target.value)}
                          className="w-full px-3 py-2 bg-white rounded-xl border border-[#D5E2E1] text-xs"
                        >
                          <option value="care">Care & Settling</option>
                          <option value="learning">Focused Learning</option>
                          <option value="meal">Nutritious Meal</option>
                          <option value="outdoor">Outdoor Play</option>
                        </select>
                      </div>
                      <div className="sm:col-span-3">
                        <label className="block text-xs font-bold text-[#263638] mb-1">Description</label>
                        <textarea
                          value={newRoutineDesc}
                          onChange={e => setNewRoutineDesc(e.target.value)}
                          placeholder="Describe the developmental and social rhythm for this time slot"
                          rows={2}
                          className="w-full px-3 py-2 bg-white rounded-xl border border-[#D5E2E1] text-xs"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setIsAddRoutineOpen(false)}
                        className="px-4 py-2 rounded-xl text-xs font-bold text-[#657477] bg-white border cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#159EAA] cursor-pointer"
                      >
                        Save Step
                      </button>
                    </div>
                  </form>
                )}

                <div className="space-y-3">
                  {routines.map((step, idx) => (
                    <div
                      key={step.id || `${step.timeSlot}-${idx}`}
                      className="p-4 rounded-2xl bg-white border border-[#E2ECEB] flex flex-wrap items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-[240px]">
                        <span className="w-7 h-7 rounded-full bg-[#DDF4F2] text-[#087681] text-xs font-bold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <div>
                          <p className="text-sm font-bold text-[#263638]">
                            {step.timeSlot} — {step.title}
                          </p>
                          <p className="text-xs text-[#657477] line-clamp-1">{step.description}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleMoveRoutineStep(idx, 'up')}
                          disabled={idx === 0}
                          className="p-1.5 rounded-lg border border-[#E2ECEB] text-[#657477] hover:text-[#263638] disabled:opacity-30 cursor-pointer"
                          title="Move Up"
                        >
                          <ArrowUp className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleMoveRoutineStep(idx, 'down')}
                          disabled={idx === routines.length - 1}
                          className="p-1.5 rounded-lg border border-[#E2ECEB] text-[#657477] hover:text-[#263638] disabled:opacity-30 cursor-pointer"
                          title="Move Down"
                        >
                          <ArrowDown className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteRoutineStep(idx)}
                          className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg cursor-pointer"
                          title="Delete Step"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB: MEDIA ASSETS */}
          {activeTab === 'media' && (
            <MediaAssetsManager />
          )}

          {/* TAB 8: INBOX */}
          {activeTab === 'inbox' && (
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E2ECEB] shadow-2xs space-y-4">
              <h3 className="text-lg font-bold text-[#263638]">Tour Bookings & Registrations Inbox</h3>
              <div className="divide-y divide-[#E2ECEB]">
                {enquiriesInbox.map(item => (
                  <div key={item.id} className="py-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
                          item.type === 'tour' ? 'bg-[#DDF4F2] text-[#087681]' : 'bg-[#FFF4CF] text-[#8C6B00]'
                        }`}>
                          {item.type.toUpperCase()}
                        </span>
                        <p className="font-bold text-sm text-[#263638]">{item.senderName}</p>
                      </div>
                      <p className="text-xs text-[#657477]">📧 {item.email} • 📞 {item.phone}</p>
                      <p className="text-xs text-[#263638]">{item.dateOrStage}</p>
                      <p className="text-xs text-[#657477] italic">"{item.messageOrNotes}"</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={item.status}
                        onChange={e => {
                          updateEnquiryStatus(item.id, e.target.value as any);
                          showToast(`Status updated to ${e.target.value}`);
                        }}
                        className="px-3 py-1.5 rounded-xl border border-[#D5E2E1] text-xs font-bold focus:outline-none"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="closed">Closed</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 9: SETTINGS & FOOTER */}
          {activeTab === 'settings' && (
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E2ECEB] shadow-2xs space-y-6">
              <h3 className="text-lg font-bold text-[#263638]">Nursery Contact Information & Footer</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#263638] mb-1">Business Name</label>
                  <input
                    type="text"
                    value={settings.businessName}
                    onChange={e => updateSettings({ businessName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#D5E2E1] text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#263638] mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={settings.contactPhone}
                    onChange={e => updateSettings({ contactPhone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#D5E2E1] text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#263638] mb-1">Contact Email</label>
                  <input
                    type="email"
                    value={settings.contactEmail}
                    onChange={e => updateSettings({ contactEmail: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#D5E2E1] text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#263638] mb-1">Footer Layout Variant</label>
                  <select
                    value={settings.footerVariant || 'default'}
                    onChange={e => updateSettings({ footerVariant: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl border border-[#D5E2E1] text-xs"
                  >
                    <option value="default">Default (4 Columns)</option>
                    <option value="centered">Centered Modern</option>
                    <option value="minimal">Minimal Single Bar</option>
                  </select>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
};
