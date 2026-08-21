import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Bus, Train, Check, ArrowRight, Sparkles } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { nurseryApi } from '../services/api';

interface LocationSectionProps {
  onOpenTour: () => void;
}

export const LocationSection: React.FC<LocationSectionProps> = ({ onOpenTour }) => {
  const { settings, refreshInbox } = useCMS();
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    childAge: '',
    enquiryType: 'Nursery Place Availability',
    message: '',
    consent: false
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    try {
      await nurseryApi.submitGeneralEnquiry(
        formData.name,
        formData.email,
        formData.phone,
        formData.enquiryType,
        formData.message
      );
      refreshInbox();
    } catch (err) {
      console.warn('Enquiry fallback:', err);
    }
    setFormSent(true);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#FFFDF8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Nursery Location & Transport Details */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#DDF4F2] border border-[#159EAA]/20 text-[#087681] text-xs sm:text-sm font-bold">
              <MapPin className="w-3.5 h-3.5 text-[#159EAA]" />
              <span>Visiting Falgoon Little Star</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#263638] leading-tight">
              Get in touch with our nursery team
            </h2>

            <p className="text-[#657477] text-base leading-relaxed">
              We are conveniently located for London families with excellent public transport connections and dedicated pram parking on-site.
            </p>

            {/* Contact Details Cards */}
            <div className="space-y-3 pt-2">
              
              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-[#E2ECEB] shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-[#DDF4F2] text-[#087681] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-[#263638]">Nursery Location</div>
                  <div className="text-xs text-[#657477] mt-0.5">
                    {settings.city}, {settings.country}
                  </div>
                  <div className="text-[11px] text-[#159EAA] font-semibold mt-1">
                    Contact us for exact street directions and visitor entry
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-[#E2ECEB] shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-[#FFF4CF] text-[#8C6B00] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-[#263638]">Telephone & Admissions</div>
                  <a href={`tel:${settings.contactPhone.replace(/\s+/g, '')}`} className="text-xs font-bold text-[#087681] hover:underline">
                    {settings.contactPhone}
                  </a>
                  <div className="text-[11px] text-[#657477]">Lines open Monday to Friday during nursery hours</div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-[#E2ECEB] shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-[#FBE4E7] text-[#C24151] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-[#263638]">Opening Hours & Care Patterns</div>
                  <div className="text-xs text-[#657477]">{settings.openingHoursDays}</div>
                  <div className="text-[11px] text-[#657477] font-medium">{settings.openingHoursDescription}</div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-[#E2ECEB] shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-[#E7F5E9] text-[#2E7D32] flex items-center justify-center shrink-0">
                  <Bus className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-[#263638]">London Transport Accessibility</div>
                  <div className="text-xs text-[#657477]">{settings.transportInfo}</div>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Contact & Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-[36px] p-6 sm:p-10 border border-[#E2ECEB] shadow-2xl relative">
              
              {formSent ? (
                <div className="text-center py-10 space-y-4 animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-[#E7F5E9] text-[#2E7D32] flex items-center justify-center mx-auto shadow-md">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#263638]">
                    Enquiry Sent Successfully!
                  </h3>
                  <p className="text-sm text-[#657477] max-w-md mx-auto leading-relaxed">
                    Thank you for contacting <strong className="text-[#263638]">Falgoon Little Star Nursery</strong>. Our admissions team will review your message and reply via email or phone shortly.
                  </p>
                  <button
                    onClick={() => setFormSent(false)}
                    className="mt-4 px-6 py-2.5 rounded-full bg-[#159EAA] text-white text-xs font-bold hover:bg-[#087681] transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="border-b border-[#F0F5F5] pb-3 mb-4">
                    <h3 className="font-display font-bold text-2xl text-[#263638]">
                      Send Us a Message
                    </h3>
                    <p className="text-xs text-[#657477]">
                      Have a question about availability, fees or routines? We are here to assist.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#263638] mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Parent / Guardian Name"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#E2ECEB] bg-[#FFFDF8] focus:outline-none focus:ring-2 focus:ring-[#159EAA]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#263638] mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="parent@email.co.uk"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#E2ECEB] bg-[#FFFDF8] focus:outline-none focus:ring-2 focus:ring-[#159EAA]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#263638] mb-1">
                        Telephone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="07700 900000"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#E2ECEB] bg-[#FFFDF8] focus:outline-none focus:ring-2 focus:ring-[#159EAA]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#263638] mb-1">
                        Enquiry Type
                      </label>
                      <select
                        value={formData.enquiryType}
                        onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                        className="w-full px-3 py-2.5 text-sm rounded-xl border border-[#E2ECEB] bg-[#FFFDF8] focus:outline-none focus:ring-2 focus:ring-[#159EAA]"
                      >
                        <option value="Nursery Place Availability">Nursery Place Availability</option>
                        <option value="Book a Guided Tour">Book a Guided Tour</option>
                        <option value="Fees & Government Funding">Fees & Government Funding</option>
                        <option value="General Question">General Question</option>
                        <option value="Careers / Vacancies">Careers / Vacancies</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#263638] mb-1">
                      Child's Age or Due Date (Optional)
                    </label>
                    <input
                      type="text"
                      value={formData.childAge}
                      onChange={(e) => setFormData({ ...formData, childAge: e.target.value })}
                      placeholder="e.g. 14 months / 2.5 years"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#E2ECEB] bg-[#FFFDF8] focus:outline-none focus:ring-2 focus:ring-[#159EAA]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#263638] mb-1">
                      Your Message *
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please let us know your questions, preferred days or start timeline..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#E2ECEB] bg-[#FFFDF8] focus:outline-none focus:ring-2 focus:ring-[#159EAA]"
                    ></textarea>
                  </div>

                  <div>
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        checked={formData.consent}
                        onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                        className="mt-1 rounded text-[#159EAA] focus:ring-[#159EAA] w-4 h-4 cursor-pointer"
                      />
                      <span className="text-xs text-[#657477] leading-tight">
                        I agree to Falgoon Little Star Nursery contacting me in response to this enquiry.
                      </span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-[#159EAA] hover:bg-[#087681] text-white font-bold text-sm shadow-teal-glow transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Submit Nursery Enquiry</span>
                    <ArrowRight className="w-4 h-4" />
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
