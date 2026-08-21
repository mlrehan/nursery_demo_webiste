import React, { useState } from 'react';
import { X, User, Mail, Phone, Calendar, Baby, Check, ArrowRight, ArrowLeft, Sparkles, CheckCircle2 } from 'lucide-react';
import { MultiStepEnquiryData } from '../types';
import { nurseryApi } from '../services/api';
import { useCMS } from '../context/CMSContext';

interface MultiStepEnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MultiStepEnquiryModal: React.FC<MultiStepEnquiryModalProps> = ({ isOpen, onClose }) => {
  const { refreshInbox } = useCMS();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<MultiStepEnquiryData>({
    parentName: '',
    email: '',
    phone: '',
    postcode: '',
    childFirstName: '',
    childDobOrAge: '',
    desiredStartDate: '',
    daysNeeded: ['Monday', 'Tuesday', 'Wednesday'],
    carePattern: 'Full Day (07:30 – 18:00)',
    fundingInterest: true,
    specialDietOrNeeds: '',
    hearAboutUs: 'Online Search / Word of mouth',
    message: '',
    consent: false
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const toggleDay = (day: string) => {
    setFormData(prev => ({
      ...prev,
      daysNeeded: prev.daysNeeded.includes(day)
        ? prev.daysNeeded.filter(d => d !== day)
        : [...prev.daysNeeded, day]
    }));
  };

  const validateStep = (step: number) => {
    const errs: Record<string, string> = {};
    if (step === 1) {
      if (!formData.parentName.trim()) errs.parentName = 'Parent / Guardian name is required.';
      if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) errs.email = 'Valid email address is required.';
      if (!formData.phone.trim() || formData.phone.length < 9) errs.phone = 'Valid telephone number is required.';
    } else if (step === 2) {
      if (!formData.childFirstName.trim()) errs.childFirstName = "Child's name or reference is required.";
      if (!formData.childDobOrAge.trim()) errs.childDobOrAge = "Please provide your child's age or approximate DOB.";
      if (!formData.desiredStartDate.trim()) errs.desiredStartDate = 'Please select a desired start period.';
    } else if (step === 3) {
      if (formData.daysNeeded.length === 0) errs.daysNeeded = 'Please select at least one day.';
    } else if (step === 4) {
      if (!formData.consent) errs.consent = 'Please confirm consent to be contacted regarding your enquiry.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(4)) return;

    setIsSubmitting(true);
    try {
      await nurseryApi.submitRegistration(formData);
      refreshInbox();
      setIsSubmitting(false);
      setIsSubmitted(true);
    } catch (err) {
      console.error('Error submitting enquiry:', err);
      setIsSubmitting(false);
      setIsSubmitted(true);
    }
  };

  const resetForm = () => {
    setIsSubmitted(false);
    setCurrentStep(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#263638]/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-[36px] shadow-2xl border border-[#E2ECEB] p-6 sm:p-8 relative">
        
        {/* Close Button */}
        <button
          onClick={resetForm}
          className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-[#263638] transition-colors cursor-pointer"
          aria-label="Close form"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="text-center py-8 space-y-4 animate-in fade-in duration-300">
            <div className="w-16 h-16 rounded-full bg-[#E7F5E9] text-[#2E7D32] flex items-center justify-center mx-auto shadow-md">
              <Check className="w-8 h-8" />
            </div>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#263638]">
              Enquiry Received!
            </h3>
            <p className="text-sm text-[#657477] max-w-md mx-auto leading-relaxed">
              Thank you, <strong className="text-[#263638]">{formData.parentName}</strong>. Our admissions team will review availability for <strong className="text-[#087681]">{formData.childFirstName}</strong> and contact you shortly regarding next steps.
            </p>
            
            <div className="p-4 rounded-2xl bg-[#FFFDF8] border border-[#E2ECEB] text-left text-xs space-y-1 text-[#657477]">
              <div><strong>Desired Start:</strong> {formData.desiredStartDate}</div>
              <div><strong>Days:</strong> {formData.daysNeeded.join(', ')}</div>
              <div><strong>Care Pattern:</strong> {formData.carePattern}</div>
              {formData.fundingInterest && <div className="text-[#087681] font-semibold">✓ 15/30 Funded hours guidance requested</div>}
            </div>

            <button
              onClick={resetForm}
              className="mt-4 px-8 py-3 rounded-full bg-[#159EAA] hover:bg-[#087681] text-white font-bold text-xs shadow-teal-glow transition-all cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            {/* Header & Step Indicator */}
            <div className="pr-10 mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DDF4F2] text-[#087681] text-xs font-bold mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Nursery Place Enquiry</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#263638]">
                {currentStep === 1 && 'Step 1: About You'}
                {currentStep === 2 && 'Step 2: About Your Child'}
                {currentStep === 3 && 'Step 3: Days & Sessions'}
                {currentStep === 4 && 'Step 4: Message & Confirmation'}
              </h3>

              {/* Progress bar */}
              <div className="w-full bg-slate-100 h-2 rounded-full mt-3 overflow-hidden">
                <div 
                  className="bg-[#159EAA] h-full transition-all duration-300 rounded-full"
                  style={{ width: `${(currentStep / 4) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Step 1: Parent Details */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#263638] mb-1">Parent / Guardian Name *</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#657477] absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      value={formData.parentName}
                      onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                      placeholder="e.g. Emma Watson"
                      className="w-full pl-10 pr-3 py-2.5 text-sm rounded-xl border border-[#E2ECEB] bg-[#FFFDF8] focus:ring-2 focus:ring-[#159EAA]"
                    />
                  </div>
                  {errors.parentName && <p className="text-[11px] text-red-500 mt-1">{errors.parentName}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#263638] mb-1">Email Address *</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#657477] absolute left-3.5 top-3.5" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="parent@example.co.uk"
                      className="w-full pl-10 pr-3 py-2.5 text-sm rounded-xl border border-[#E2ECEB] bg-[#FFFDF8] focus:ring-2 focus:ring-[#159EAA]"
                    />
                  </div>
                  {errors.email && <p className="text-[11px] text-red-500 mt-1">{errors.email}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#263638] mb-1">Phone Number *</label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#657477] absolute left-3.5 top-3.5" />
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="07700 900000"
                        className="w-full pl-10 pr-3 py-2.5 text-sm rounded-xl border border-[#E2ECEB] bg-[#FFFDF8] focus:ring-2 focus:ring-[#159EAA]"
                      />
                    </div>
                    {errors.phone && <p className="text-[11px] text-red-500 mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#263638] mb-1">London Postcode Area</label>
                    <input
                      type="text"
                      value={formData.postcode}
                      onChange={(e) => setFormData({ ...formData, postcode: e.target.value })}
                      placeholder="e.g. E1 / N1 / SE10"
                      className="w-full px-3 py-2.5 text-sm rounded-xl border border-[#E2ECEB] bg-[#FFFDF8] focus:ring-2 focus:ring-[#159EAA]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Child Details */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#263638] mb-1">Child's First Name / Nickname *</label>
                  <div className="relative">
                    <Baby className="w-4 h-4 text-[#657477] absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      value={formData.childFirstName}
                      onChange={(e) => setFormData({ ...formData, childFirstName: e.target.value })}
                      placeholder="e.g. Maya"
                      className="w-full pl-10 pr-3 py-2.5 text-sm rounded-xl border border-[#E2ECEB] bg-[#FFFDF8] focus:ring-2 focus:ring-[#159EAA]"
                    />
                  </div>
                  {errors.childFirstName && <p className="text-[11px] text-red-500 mt-1">{errors.childFirstName}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#263638] mb-1">Child's Age or DOB *</label>
                    <input
                      type="text"
                      value={formData.childDobOrAge}
                      onChange={(e) => setFormData({ ...formData, childDobOrAge: e.target.value })}
                      placeholder="e.g. 15 months / Due Nov"
                      className="w-full px-3 py-2.5 text-sm rounded-xl border border-[#E2ECEB] bg-[#FFFDF8] focus:ring-2 focus:ring-[#159EAA]"
                    />
                    {errors.childDobOrAge && <p className="text-[11px] text-red-500 mt-1">{errors.childDobOrAge}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#263638] mb-1">Desired Start Period *</label>
                    <select
                      value={formData.desiredStartDate}
                      onChange={(e) => setFormData({ ...formData, desiredStartDate: e.target.value })}
                      className="w-full px-3 py-2.5 text-sm rounded-xl border border-[#E2ECEB] bg-[#FFFDF8] focus:ring-2 focus:ring-[#159EAA]"
                    >
                      <option value="">Select start timeline...</option>
                      <option value="Immediately / Next Month">Immediately / Next Month</option>
                      <option value="Autumn Term (September 2026)">Autumn Term (September 2026)</option>
                      <option value="Spring Term (January 2027)">Spring Term (January 2027)</option>
                      <option value="Summer Term (April 2027)">Summer Term (April 2027)</option>
                      <option value="Flexible / Future Year">Flexible / Future Year</option>
                    </select>
                    {errors.desiredStartDate && <p className="text-[11px] text-red-500 mt-1">{errors.desiredStartDate}</p>}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Days & Sessions */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#263638] mb-2">Preferred Days of the Week *</label>
                  <div className="grid grid-cols-5 gap-2">
                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(day => {
                      const isSelected = formData.daysNeeded.includes(day);
                      return (
                        <button
                          type="button"
                          key={day}
                          onClick={() => toggleDay(day)}
                          className={`py-2 px-1 rounded-xl text-xs font-bold transition-all cursor-pointer text-center ${
                            isSelected
                              ? 'bg-[#159EAA] text-white shadow-xs'
                              : 'bg-[#FFFDF8] text-[#263638] border border-[#E2ECEB]'
                          }`}
                        >
                          {day.slice(0, 3)}
                        </button>
                      );
                    })}
                  </div>
                  {errors.daysNeeded && <p className="text-[11px] text-red-500 mt-1">{errors.daysNeeded}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#263638] mb-1">Session Type</label>
                  <select
                    value={formData.carePattern}
                    onChange={(e) => setFormData({ ...formData, carePattern: e.target.value })}
                    className="w-full px-3 py-2.5 text-sm rounded-xl border border-[#E2ECEB] bg-[#FFFDF8] focus:ring-2 focus:ring-[#159EAA]"
                  >
                    <option value="Full Day (07:30 – 18:00)">Full Day Care (07:30 – 18:00)</option>
                    <option value="Morning Session (08:00 – 13:00)">Morning Session with Lunch</option>
                    <option value="Afternoon Session (13:00 – 18:00)">Afternoon Session with Tea</option>
                    <option value="Funded Only Hours Pattern">Funded Hours Session</option>
                  </select>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#FFF4CF]/60 border border-[#F5CB59]/40">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.fundingInterest}
                      onChange={(e) => setFormData({ ...formData, fundingInterest: e.target.checked })}
                      className="rounded text-[#159EAA] focus:ring-[#159EAA] w-4 h-4"
                    />
                    <span className="text-xs font-bold text-[#8C6B00]">
                      I would like guidance regarding 15 / 30 UK government funded childcare hours
                    </span>
                  </label>
                </div>
              </div>
            )}

            {/* Step 4: Notes & Consent */}
            {currentStep === 4 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#263638] mb-1">Any additional details or questions (Optional)</label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="e.g. Dietary preferences, languages spoken, sibling attending..."
                    className="w-full px-3 py-2 text-sm rounded-xl border border-[#E2ECEB] bg-[#FFFDF8] focus:ring-2 focus:ring-[#159EAA]"
                  ></textarea>
                </div>

                <div>
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.consent}
                      onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                      className="mt-1 rounded text-[#159EAA] focus:ring-[#159EAA] w-4 h-4 cursor-pointer"
                    />
                    <span className="text-xs text-[#657477] leading-tight">
                      I agree to Falgoon Little Star Nursery contacting me regarding this nursery registration enquiry in accordance with the Privacy Policy.
                    </span>
                  </label>
                  {errors.consent && <p className="text-[11px] text-red-500 mt-1">{errors.consent}</p>}
                </div>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex items-center justify-between pt-6 mt-6 border-t border-[#F0F5F5]">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={prevStep}
                  className="px-5 py-2.5 rounded-full border border-[#E2ECEB] text-xs font-bold text-[#657477] hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
              ) : (
                <div></div>
              )}

              {currentStep < 4 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="px-6 py-2.5 rounded-full bg-[#159EAA] hover:bg-[#087681] text-white font-bold text-xs shadow-teal-glow flex items-center gap-1.5 cursor-pointer ml-auto"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinalSubmit}
                  disabled={isSubmitting}
                  className="px-7 py-3 rounded-full bg-[#F27D88] hover:bg-[#e26975] text-white font-bold text-xs shadow-coral-glow flex items-center gap-1.5 cursor-pointer ml-auto"
                >
                  {isSubmitting ? (
                    <span className="inline-block animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></span>
                  ) : (
                    <>
                      <span>Submit Nursery Enquiry</span>
                      <Check className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
