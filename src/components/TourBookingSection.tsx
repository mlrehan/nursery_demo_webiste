import React, { useState } from 'react';
import { Calendar, Clock, User, Mail, Phone, Baby, MessageSquare, Check, Sparkles, AlertCircle } from 'lucide-react';
import { TourBookingData } from '../types';
import { nurseryApi } from '../services/api';
import { useCMS } from '../context/CMSContext';

interface TourBookingSectionProps {
  onSuccess?: () => void;
}

export const TourBookingSection: React.FC<TourBookingSectionProps> = ({ onSuccess }) => {
  const { refreshInbox } = useCMS();
  const [formData, setFormData] = useState<TourBookingData>({
    parentName: '',
    email: '',
    phone: '',
    childAge: '',
    preferredDate: '',
    preferredTime: 'Morning (09:30 – 10:30)',
    childStage: 'Babies (3–18m)',
    notes: '',
    consent: false
  });

  const [errors, setErrors] = useState<Partial<Record<keyof TourBookingData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const errs: Partial<Record<keyof TourBookingData, string>> = {};
    if (!formData.parentName.trim()) errs.parentName = 'Please provide your full name.';
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) errs.email = 'Please provide a valid email address.';
    if (!formData.phone.trim() || formData.phone.length < 9) errs.phone = 'Please provide a valid UK telephone number.';
    if (!formData.preferredDate) errs.preferredDate = 'Please select your preferred visit date.';
    if (!formData.consent) errs.consent = 'Please confirm consent to be contacted regarding your tour.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await nurseryApi.submitTourBooking(formData);
      refreshInbox();
      setIsSubmitting(false);
      setIsSubmitted(true);
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error('Error submitting tour request:', err);
      setIsSubmitting(false);
      setIsSubmitted(true);
      if (onSuccess) onSuccess();
    }
  };

  return (
    <section id="book-a-tour" className="py-20 lg:py-28 bg-[#FFF9EE] relative overflow-hidden">
      
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#FFF4CF] blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-[#DDF4F2] blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Reassurance & Invitation */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FBE4E7] border border-[#F27D88]/30 text-[#C24151] text-xs sm:text-sm font-bold">
              <Calendar className="w-3.5 h-3.5" />
              <span>Personalised Nursery Visits</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#263638] leading-tight">
              Come and see what makes Falgoon special
            </h2>

            <p className="text-[#657477] text-base leading-relaxed">
              Nothing compares to experiencing our classrooms in person. During your visit, you'll walk through our rooms, meet our passionate educators, see our happy children at play, and discuss your family's exact childcare requirements.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-[#263638] bg-white p-3 rounded-2xl border border-[#E2ECEB]">
                <div className="w-8 h-8 rounded-xl bg-[#DDF4F2] text-[#087681] flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <span>Morning & Afternoon Tours Available</span>
              </div>

              <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-[#263638] bg-white p-3 rounded-2xl border border-[#E2ECEB]">
                <div className="w-8 h-8 rounded-xl bg-[#FFF4CF] text-[#8C6B00] flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <span>One-on-One Guided Discussion</span>
              </div>

              <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-[#263638] bg-white p-3 rounded-2xl border border-[#E2ECEB]">
                <div className="w-8 h-8 rounded-xl bg-[#FBE4E7] text-[#C24151] flex items-center justify-center shrink-0">
                  <Baby className="w-4 h-4" />
                </div>
                <span>Little ones are very welcome to attend!</span>
              </div>
            </div>

          </div>

          {/* Right Column: Tour Booking Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-[36px] p-6 sm:p-10 border border-[#E2ECEB] shadow-2xl relative">
              
              {isSubmitted ? (
                <div className="text-center py-10 space-y-4 animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-[#E7F5E9] text-[#2E7D32] flex items-center justify-center mx-auto shadow-md">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#263638]">
                    Tour Request Received!
                  </h3>
                  <p className="text-sm text-[#657477] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-[#263638]">{formData.parentName}</strong>. Our admissions team will review your requested visit on <strong className="text-[#087681]">{formData.preferredDate} ({formData.preferredTime})</strong> and contact you to confirm details.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        parentName: '',
                        email: '',
                        phone: '',
                        childAge: '',
                        preferredDate: '',
                        preferredTime: 'Morning (09:30 – 10:30)',
                        childStage: 'Babies (3–18m)',
                        notes: '',
                        consent: false
                      });
                    }}
                    className="mt-4 px-6 py-2.5 rounded-full bg-[#159EAA] text-white text-xs font-bold hover:bg-[#087681] transition-colors cursor-pointer"
                  >
                    Book Another Visit
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  
                  <div className="border-b border-[#F0F5F5] pb-3 mb-4">
                    <h3 className="font-display font-bold text-2xl text-[#263638]">
                      Request a Nursery Tour
                    </h3>
                    <p className="text-xs text-[#657477]">
                      Fill in your details below and our team will be delighted to welcome you.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Parent Name */}
                    <div>
                      <label className="block text-xs font-bold text-[#263638] mb-1">
                        Parent / Guardian Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-[#657477] absolute left-3.5 top-3.5" />
                        <input
                          type="text"
                          value={formData.parentName}
                          onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                          placeholder="e.g. Sarah Jenkins"
                          className={`w-full pl-10 pr-3 py-2.5 text-sm rounded-xl border bg-[#FFFDF8] focus:outline-none focus:ring-2 focus:ring-[#159EAA] transition-all ${
                            errors.parentName ? 'border-red-400 bg-red-50/20' : 'border-[#E2ECEB]'
                          }`}
                        />
                      </div>
                      {errors.parentName && <p className="text-[11px] text-red-500 mt-1">{errors.parentName}</p>}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-bold text-[#263638] mb-1">
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#657477] absolute left-3.5 top-3.5" />
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="parent@domain.co.uk"
                          className={`w-full pl-10 pr-3 py-2.5 text-sm rounded-xl border bg-[#FFFDF8] focus:outline-none focus:ring-2 focus:ring-[#159EAA] transition-all ${
                            errors.email ? 'border-red-400 bg-red-50/20' : 'border-[#E2ECEB]'
                          }`}
                        />
                      </div>
                      {errors.email && <p className="text-[11px] text-red-500 mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-bold text-[#263638] mb-1">
                        Contact Phone *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-[#657477] absolute left-3.5 top-3.5" />
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="e.g. 07700 900000"
                          className={`w-full pl-10 pr-3 py-2.5 text-sm rounded-xl border bg-[#FFFDF8] focus:outline-none focus:ring-2 focus:ring-[#159EAA] transition-all ${
                            errors.phone ? 'border-red-400 bg-red-50/20' : 'border-[#E2ECEB]'
                          }`}
                        />
                      </div>
                      {errors.phone && <p className="text-[11px] text-red-500 mt-1">{errors.phone}</p>}
                    </div>

                    {/* Child Age / Stage */}
                    <div>
                      <label className="block text-xs font-bold text-[#263638] mb-1">
                        Child's Stage / Age
                      </label>
                      <div className="relative">
                        <select
                          value={formData.childStage}
                          onChange={(e) => setFormData({ ...formData, childStage: e.target.value })}
                          className="w-full px-3 py-2.5 text-sm rounded-xl border border-[#E2ECEB] bg-[#FFFDF8] focus:outline-none focus:ring-2 focus:ring-[#159EAA]"
                        >
                          <option value="Babies (3–18m)">Babies (3–18 months)</option>
                          <option value="Toddlers (18m–3y)">Toddlers (18 months–3 years)</option>
                          <option value="Pre-School (3–5y)">Pre-School (3–5 years)</option>
                          <option value="Expecting / Newborn">Expecting / Newborn</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Preferred Date */}
                    <div>
                      <label className="block text-xs font-bold text-[#263638] mb-1">
                        Preferred Visit Date *
                      </label>
                      <input
                        type="date"
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className={`w-full px-3 py-2.5 text-sm rounded-xl border bg-[#FFFDF8] focus:outline-none focus:ring-2 focus:ring-[#159EAA] ${
                          errors.preferredDate ? 'border-red-400 bg-red-50/20' : 'border-[#E2ECEB]'
                        }`}
                      />
                      {errors.preferredDate && <p className="text-[11px] text-red-500 mt-1">{errors.preferredDate}</p>}
                    </div>

                    {/* Preferred Time */}
                    <div>
                      <label className="block text-xs font-bold text-[#263638] mb-1">
                        Preferred Time Window
                      </label>
                      <select
                        value={formData.preferredTime}
                        onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                        className="w-full px-3 py-2.5 text-sm rounded-xl border border-[#E2ECEB] bg-[#FFFDF8] focus:outline-none focus:ring-2 focus:ring-[#159EAA]"
                      >
                        <option value="Morning (09:30 – 10:30)">Morning (09:30 – 10:30)</option>
                        <option value="Mid-Day (11:30 – 12:30)">Mid-Day (11:30 – 12:30)</option>
                        <option value="Afternoon (14:30 – 15:30)">Afternoon (14:30 – 15:30)</option>
                        <option value="Late Afternoon (16:30 – 17:30)">Late Afternoon (16:30 – 17:30)</option>
                      </select>
                    </div>
                  </div>

                  {/* Notes / Message */}
                  <div>
                    <label className="block text-xs font-bold text-[#263638] mb-1">
                      Any questions or specific requirements? (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="e.g. Inquiring about funded hours, start date around September..."
                      className="w-full px-3 py-2 text-sm rounded-xl border border-[#E2ECEB] bg-[#FFFDF8] focus:outline-none focus:ring-2 focus:ring-[#159EAA]"
                    ></textarea>
                  </div>

                  {/* Consent Checkbox */}
                  <div>
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.consent}
                        onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                        className="mt-1 rounded text-[#159EAA] focus:ring-[#159EAA] w-4 h-4 cursor-pointer"
                      />
                      <span className="text-xs text-[#657477] leading-tight">
                        I agree to Falgoon Little Star Nursery contacting me regarding my tour request in accordance with the <span className="underline text-[#087681]">Privacy Policy</span>.
                      </span>
                    </label>
                    {errors.consent && <p className="text-[11px] text-red-500 mt-1">{errors.consent}</p>}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-full bg-[#F27D88] hover:bg-[#e46a76] text-white font-bold text-base shadow-coral-glow transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span className="inline-block animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></span>
                    ) : (
                      <>
                        <Calendar className="w-5 h-5" />
                        <span>Confirm Nursery Tour Request</span>
                      </>
                    )}
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
