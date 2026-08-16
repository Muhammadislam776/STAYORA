import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UploadZone } from '../components/UploadZone';
import {
  User,
  Building,
  MapPin,
  FileText,
  Image as ImageIcon,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Save,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { HotelRegistrationDraft } from '../types';

export const OwnerRegister: React.FC<{ navigate: (path: string) => void }> = ({ navigate }) => {
  const { registrationDraft, saveRegistrationDraft, submitHotelRegistration } = useApp();
  const [currentStep, setCurrentStep] = useState(1);

  // Form State initialized from saved draft or defaults
  const [formData, setFormData] = useState<HotelRegistrationDraft>({
    ownerName: registrationDraft?.ownerName || '',
    email: registrationDraft?.email || '',
    phone: registrationDraft?.phone || '',
    hotelName: registrationDraft?.hotelName || '',
    category: registrationDraft?.category || '5-Star Luxury Resort',
    address: registrationDraft?.address || '',
    city: registrationDraft?.city || '',
    country: registrationDraft?.country || '',
    googleMapsUrl: registrationDraft?.googleMapsUrl || '',
    description: registrationDraft?.description || '',
    roomsCount: registrationDraft?.roomsCount || 20,
    businessLicense: registrationDraft?.businessLicense || null,
    cnic: registrationDraft?.cnic || null,
    logo: registrationDraft?.logo || null,
    coverImage: registrationDraft?.coverImage || null,
    galleryImages: registrationDraft?.galleryImages || [],
  });

  const steps = [
    { num: '01', title: 'Owner' },
    { num: '02', title: 'Hotel' },
    { num: '03', title: 'Location' },
    { num: '04', title: 'Details' },
    { num: '05', title: 'Documents' },
    { num: '06', title: 'Images' },
    { num: '07', title: 'Submit' },
  ];

  const updateField = (field: keyof HotelRegistrationDraft, value: any) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);
  };

  const handleNext = () => {
    if (currentStep < 7) {
      setCurrentStep((prev) => prev + 1);
      saveRegistrationDraft(formData);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSaveDraft = () => {
    saveRegistrationDraft(formData);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitHotelRegistration(formData);
    navigate('/owner/status');
  };

  return (
    <div className="min-h-screen bg-navy flex flex-col lg:flex-row">
      
      {/* LEFT SPLIT SCREEN - LUXURY HERO IMAGE & GOLD QUOTE */}
      <div className="lg:w-5/12 relative min-h-[400px] lg:min-h-screen bg-navy overflow-hidden flex flex-col justify-between p-8 sm:p-12 text-white">
        <img
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=80"
          alt="Luxury Sanctuary"
          className="absolute inset-0 w-full h-full object-cover opacity-30 animate-hero-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/40" />

        {/* TOP BRAND */}
        <div className="relative z-10 flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gold flex items-center justify-center text-navy shadow-gold-glow">
            <Sparkles className="w-6 h-6 fill-navy" />
          </div>
          <span className="font-serif text-2xl font-bold tracking-wider text-white">STAYORA</span>
        </div>

        {/* MIDDLE QUOTE */}
        <div className="relative z-10 my-auto py-12 space-y-4 max-w-md">
          <span className="text-xs uppercase font-mono text-gold tracking-widest block">Partner Portal</span>
          <blockquote className="font-serif text-3xl sm:text-4xl italic font-bold leading-tight text-white">
            "Every stay deserves to be extraordinary."
          </blockquote>
          <p className="text-xs text-slate-300 leading-relaxed font-light">
            Join Stayora’s curated global portfolio of luxury hotels, alpine chalets, and boutique retreats. Enjoy seamless verification, real-time analytics, and guaranteed guest satisfaction.
          </p>
        </div>

        {/* FOOTER BADGE */}
        <div className="relative z-10 text-xs text-slate-400 border-t border-white/10 pt-4 flex items-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-gold" />
          <span>Protected by 256-Bit SSL & Supabase Row Level Security</span>
        </div>
      </div>

      {/* RIGHT SPLIT SCREEN - MULTI-STEP WIZARD FORM */}
      <div className="lg:w-7/12 bg-ivory p-6 sm:p-12 flex flex-col justify-between">
        
        <div className="max-w-2xl mx-auto w-full space-y-8">
          
          {/* STEP PROGRESS INDICATOR */}
          <div className="space-y-4">
            <div className="flex items-center justify-between overflow-x-auto pb-2">
              {steps.map((s, idx) => {
                const stepNum = idx + 1;
                const isActive = currentStep === stepNum;
                const isComplete = currentStep > stepNum;

                return (
                  <div key={s.num} className="flex items-center space-x-2 flex-shrink-0">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                        isActive
                          ? 'bg-gold text-navy shadow-gold-glow scale-110'
                          : isComplete
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      {isComplete ? <CheckCircle className="w-4 h-4" /> : s.num}
                    </div>
                    <span
                      className={`text-xs font-semibold hidden sm:inline ${
                        isActive ? 'text-navy font-bold' : 'text-slate-400'
                      }`}
                    >
                      {s.title}
                    </span>
                    {idx < steps.length - 1 && <span className="text-slate-300 text-xs px-1">›</span>}
                  </div>
                );
              })}
            </div>
            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-gold to-gold-warm transition-all duration-500"
                style={{ width: `${(currentStep / 7) * 100}%` }}
              />
            </div>
          </div>

          {/* FORM CONTAINER CARD */}
          <div className="bg-white p-8 rounded-3xl border border-gold/20 shadow-xl space-y-6">
            
            {/* STEP 1: OWNER INFORMATION */}
            {currentStep === 1 && (
              <div className="space-y-4 animate-fadeIn">
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="font-serif text-2xl font-bold text-navy">01. Owner Information</h3>
                  <p className="text-xs text-slate-500">Provide legal owner or management authority details.</p>
                </div>

                <div className="space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-navy uppercase mb-1">Business / Owner Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alexander Sterling"
                      value={formData.ownerName}
                      onChange={(e) => updateField('ownerName', e.target.value)}
                      className="w-full px-4 py-3 bg-ivory border border-slate-300 rounded-xl focus:outline-none focus:border-gold font-semibold text-navy"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-navy uppercase mb-1">Contact Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="owner@hoteldomain.com"
                      value={formData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      className="w-full px-4 py-3 bg-ivory border border-slate-300 rounded-xl focus:outline-none focus:border-gold font-semibold text-navy"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-navy uppercase mb-1">Phone Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      className="w-full px-4 py-3 bg-ivory border border-slate-300 rounded-xl focus:outline-none focus:border-gold font-semibold text-navy"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: HOTEL INFORMATION */}
            {currentStep === 2 && (
              <div className="space-y-4 animate-fadeIn">
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="font-serif text-2xl font-bold text-navy">02. Hotel Information</h3>
                  <p className="text-xs text-slate-500">Name and category of your property.</p>
                </div>

                <div className="space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-navy uppercase mb-1">Hotel Property Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. The Grand Horizon Resort & Spa"
                      value={formData.hotelName}
                      onChange={(e) => updateField('hotelName', e.target.value)}
                      className="w-full px-4 py-3 bg-ivory border border-slate-300 rounded-xl focus:outline-none focus:border-gold font-semibold text-navy"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-navy uppercase mb-1">Hospitality Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => updateField('category', e.target.value)}
                      className="w-full px-4 py-3 bg-ivory border border-slate-300 rounded-xl focus:outline-none focus:border-gold font-semibold text-navy"
                    >
                      <option>5-Star Luxury Resort</option>
                      <option>Boutique Hotel</option>
                      <option>Alpine Chalet</option>
                      <option>Heritage Palace</option>
                      <option>Private Island Villa</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-navy uppercase mb-1">Number of Guest Rooms</label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={formData.roomsCount}
                      onChange={(e) => updateField('roomsCount', e.target.value)}
                      className="w-full px-4 py-3 bg-ivory border border-slate-300 rounded-xl focus:outline-none focus:border-gold font-semibold text-navy"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: LOCATION */}
            {currentStep === 3 && (
              <div className="space-y-4 animate-fadeIn">
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="font-serif text-2xl font-bold text-navy">03. Location & Address</h3>
                  <p className="text-xs text-slate-500">Geographic address for guest navigation.</p>
                </div>

                <div className="space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-navy uppercase mb-1">Street Address</label>
                    <input
                      type="text"
                      required
                      placeholder="144 Promenade des Anglais"
                      value={formData.address}
                      onChange={(e) => updateField('address', e.target.value)}
                      className="w-full px-4 py-3 bg-ivory border border-slate-300 rounded-xl focus:outline-none focus:border-gold font-semibold text-navy"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-navy uppercase mb-1">City</label>
                      <input
                        type="text"
                        required
                        placeholder="Nice"
                        value={formData.city}
                        onChange={(e) => updateField('city', e.target.value)}
                        className="w-full px-4 py-3 bg-ivory border border-slate-300 rounded-xl focus:outline-none focus:border-gold font-semibold text-navy"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-navy uppercase mb-1">Country</label>
                      <input
                        type="text"
                        required
                        placeholder="France"
                        value={formData.country}
                        onChange={(e) => updateField('country', e.target.value)}
                        className="w-full px-4 py-3 bg-ivory border border-slate-300 rounded-xl focus:outline-none focus:border-gold font-semibold text-navy"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-navy uppercase mb-1">Google Maps URL</label>
                    <input
                      type="url"
                      placeholder="https://maps.google.com/..."
                      value={formData.googleMapsUrl}
                      onChange={(e) => updateField('googleMapsUrl', e.target.value)}
                      className="w-full px-4 py-3 bg-ivory border border-slate-300 rounded-xl focus:outline-none focus:border-gold font-semibold text-navy"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: HOTEL DETAILS & DESCRIPTION */}
            {currentStep === 4 && (
              <div className="space-y-4 animate-fadeIn">
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="font-serif text-2xl font-bold text-navy">04. Property Description</h3>
                  <p className="text-xs text-slate-500">Provide an engaging summary for prospective guests.</p>
                </div>

                <div className="space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-navy uppercase mb-1">Hotel Overview Description</label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Describe your dining, spa, architecture, and luxury guest services..."
                      value={formData.description}
                      onChange={(e) => updateField('description', e.target.value)}
                      className="w-full p-4 bg-ivory border border-slate-300 rounded-xl focus:outline-none focus:border-gold font-semibold text-navy leading-relaxed"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 5: DOCUMENTS UPLOAD */}
            {currentStep === 5 && (
              <div className="space-y-4 animate-fadeIn">
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="font-serif text-2xl font-bold text-navy">05. Legal Documents Verification</h3>
                  <p className="text-xs text-slate-500">Required by Stayora Admin Audit for onboarding approval.</p>
                </div>

                <div className="space-y-6">
                  <UploadZone
                    label="Business / Commercial License"
                    type="document"
                    accept="image/*,application/pdf"
                    fileValue={formData.businessLicense}
                    onFileSelect={(val) => updateField('businessLicense', val)}
                    helperText="Upload official hotel registration business license scan"
                  />

                  <UploadZone
                    label="CNIC / Owner Identity Verification Document"
                    type="document"
                    accept="image/*,application/pdf"
                    fileValue={formData.cnic}
                    onFileSelect={(val) => updateField('cnic', val)}
                    helperText="Upload government identity card or passport scan"
                  />
                </div>
              </div>
            )}

            {/* STEP 6: IMAGES UPLOAD */}
            {currentStep === 6 && (
              <div className="space-y-4 animate-fadeIn">
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="font-serif text-2xl font-bold text-navy">06. Branding & Gallery Images</h3>
                  <p className="text-xs text-slate-500">High-resolution imagery for public hotel discovery page.</p>
                </div>

                <div className="space-y-6">
                  <UploadZone
                    label="Hotel Brand Logo"
                    type="image"
                    fileValue={formData.logo}
                    onFileSelect={(val) => updateField('logo', val)}
                    helperText="Upload high-resolution brand logo (PNG/JPG)"
                  />

                  <UploadZone
                    label="Hero Cover Image"
                    type="image"
                    fileValue={formData.coverImage}
                    onFileSelect={(val) => updateField('coverImage', val)}
                    helperText="Upload main landscape banner photo"
                  />
                </div>
              </div>
            )}

            {/* STEP 7: REVIEW & SUBMIT */}
            {currentStep === 7 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="font-serif text-2xl font-bold text-navy">07. Review & Submit Application</h3>
                  <p className="text-xs text-slate-500">Verify your information before sending to Stayora Admin Audit team.</p>
                </div>

                <div className="bg-ivory rounded-2xl p-6 border border-gold/20 space-y-4 text-xs">
                  <div className="grid grid-cols-2 gap-4 pb-4 border-b border-slate-200">
                    <div>
                      <span className="text-slate-400 font-bold uppercase block text-[10px]">Owner Name</span>
                      <span className="font-semibold text-navy">{formData.ownerName || 'Not provided'}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-bold uppercase block text-[10px]">Contact Email</span>
                      <span className="font-semibold text-navy">{formData.email || 'Not provided'}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pb-4 border-b border-slate-200">
                    <div>
                      <span className="text-slate-400 font-bold uppercase block text-[10px]">Hotel Name</span>
                      <span className="font-semibold text-navy">{formData.hotelName || 'Not provided'}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-bold uppercase block text-[10px]">Location</span>
                      <span className="font-semibold text-navy">{formData.city}, {formData.country}</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-slate-400 font-bold uppercase block text-[10px]">Verified Documents</span>
                    <span className="text-emerald-600 font-bold flex items-center space-x-1 mt-1">
                      <CheckCircle className="w-4 h-4" />
                      <span>Business License & CNIC attached</span>
                    </span>
                  </div>
                </div>

                <form onSubmit={handleSubmit}>
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-gold to-gold-warm text-navy font-bold text-sm uppercase tracking-wider shadow-gold-glow hover:scale-105 transition-all flex items-center justify-center space-x-2"
                  >
                    <ShieldCheck className="w-5 h-5" />
                    <span>Submit Hotel Registration Application</span>
                  </button>
                </form>
              </div>
            )}

          </div>

          {/* BOTTOM STEP CONTROLS */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-200">
            <button
              onClick={handleBack}
              disabled={currentStep === 1}
              className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-200 transition-colors disabled:opacity-30 flex items-center space-x-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <div className="flex items-center space-x-3">
              <button
                type="button"
                onClick={handleSaveDraft}
                className="px-4 py-2.5 rounded-xl border border-gold/40 text-navy font-bold text-xs hover:bg-gold/10 transition-colors flex items-center space-x-1.5"
              >
                <Save className="w-4 h-4 text-gold" />
                <span>Save Draft</span>
              </button>

              {currentStep < 7 && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-6 py-2.5 rounded-xl bg-navy text-gold font-bold text-xs hover:bg-navy-dark hover:shadow-gold-glow transition-all flex items-center space-x-1.5"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
