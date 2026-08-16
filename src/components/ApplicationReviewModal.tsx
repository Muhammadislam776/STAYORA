import React, { useState } from 'react';
import { Hotel } from '../types';
import { useApp } from '../context/AppContext';
import { StatusBadge } from './StatusBadge';
import {
  X,
  CheckCircle2,
  XCircle,
  HelpCircle,
  FileText,
  User,
  Building,
  MapPin,
  Image as ImageIcon,
  ShieldCheck,
  Eye
} from 'lucide-react';

interface ApplicationReviewModalProps {
  hotel: Hotel;
  isOpen: boolean;
  onClose: () => void;
}

export const ApplicationReviewModal: React.FC<ApplicationReviewModalProps> = ({
  hotel,
  isOpen,
  onClose,
}) => {
  const { approveHotel, rejectHotel, requestHotelInfo } = useApp();
  const [activeTab, setActiveTab] = useState<'info' | 'docs' | 'images'>('info');
  const [rejectReasonInput, setRejectReasonInput] = useState('');
  const [showRejectForm, setShowRejectForm] = useState(false);
  const [requestInfoInput, setRequestInfoInput] = useState('');
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleApprove = () => {
    approveHotel(hotel.id);
    onClose();
  };

  const handleRejectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectReasonInput.trim()) return;
    rejectHotel(hotel.id, rejectReasonInput);
    onClose();
  };

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requestInfoInput.trim()) return;
    requestHotelInfo(hotel.id, requestInfoInput);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-navy/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full border border-gold/30 shadow-2xl overflow-hidden my-8 animate-fadeIn">
        
        {/* MODAL HEADER */}
        <div className="bg-navy p-6 text-white flex items-center justify-between border-b border-gold/20">
          <div>
            <div className="flex items-center space-x-3">
              <h3 className="font-serif text-2xl font-bold text-white">{hotel.name}</h3>
              <StatusBadge status={hotel.status} />
            </div>
            <p className="text-xs text-slate-300 mt-1">
              Submitted by <span className="text-gold font-semibold">{hotel.ownerName}</span> ({hotel.ownerEmail}) • {new Date(hotel.submittedAt).toLocaleDateString()}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-gold hover:text-navy text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* TABS HEADER */}
        <div className="bg-ivory border-b border-slate-200 px-6 flex space-x-6 text-xs font-bold uppercase tracking-wider text-slate-500">
          <button
            onClick={() => setActiveTab('info')}
            className={`py-3 flex items-center space-x-2 border-b-2 transition-colors ${
              activeTab === 'info' ? 'border-gold text-navy font-extrabold' : 'border-transparent hover:text-navy'
            }`}
          >
            <Building className="w-4 h-4 text-gold" />
            <span>Application Details</span>
          </button>

          <button
            onClick={() => setActiveTab('docs')}
            className={`py-3 flex items-center space-x-2 border-b-2 transition-colors ${
              activeTab === 'docs' ? 'border-gold text-navy font-extrabold' : 'border-transparent hover:text-navy'
            }`}
          >
            <FileText className="w-4 h-4 text-gold" />
            <span>Documents Verification</span>
          </button>

          <button
            onClick={() => setActiveTab('images')}
            className={`py-3 flex items-center space-x-2 border-b-2 transition-colors ${
              activeTab === 'images' ? 'border-gold text-navy font-extrabold' : 'border-transparent hover:text-navy'
            }`}
          >
            <ImageIcon className="w-4 h-4 text-gold" />
            <span>Logo & Gallery ({hotel.galleryImages.length + 1})</span>
          </button>
        </div>

        {/* TAB 1: DETAILS */}
        {activeTab === 'info' && (
          <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto text-xs">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* OWNER INFO */}
              <div className="bg-ivory rounded-2xl p-4 border border-gold/15 space-y-2">
                <h4 className="font-serif text-sm font-bold text-navy flex items-center space-x-2">
                  <User className="w-4 h-4 text-gold" />
                  <span>Owner & Contact Details</span>
                </h4>
                <div className="space-y-1 text-slate-700">
                  <p><span className="font-semibold text-navy">Business Name:</span> {hotel.ownerName}</p>
                  <p><span className="font-semibold text-navy">Email:</span> {hotel.ownerEmail}</p>
                  <p><span className="font-semibold text-navy">Phone:</span> {hotel.ownerPhone}</p>
                </div>
              </div>

              {/* HOTEL INFO */}
              <div className="bg-ivory rounded-2xl p-4 border border-gold/15 space-y-2">
                <h4 className="font-serif text-sm font-bold text-navy flex items-center space-x-2">
                  <Building className="w-4 h-4 text-gold" />
                  <span>Property Specifications</span>
                </h4>
                <div className="space-y-1 text-slate-700">
                  <p><span className="font-semibold text-navy">Category:</span> {hotel.category}</p>
                  <p><span className="font-semibold text-navy">Room Capacity:</span> {hotel.roomsCount} Rooms</p>
                  <p><span className="font-semibold text-navy">Rating:</span> {hotel.rating > 0 ? `${hotel.rating} / 5.0` : 'New Listing'}</p>
                </div>
              </div>

              {/* LOCATION */}
              <div className="bg-ivory rounded-2xl p-4 border border-gold/15 space-y-2 md:col-span-2">
                <h4 className="font-serif text-sm font-bold text-navy flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-gold" />
                  <span>Location & Map Coordinates</span>
                </h4>
                <div className="space-y-1 text-slate-700">
                  <p><span className="font-semibold text-navy">Street Address:</span> {hotel.address}</p>
                  <p><span className="font-semibold text-navy">City & Country:</span> {hotel.city}, {hotel.country}</p>
                  {hotel.googleMapsUrl && (
                    <a
                      href={hotel.googleMapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-royal font-semibold hover:underline inline-block mt-1"
                    >
                      View on Google Maps →
                    </a>
                  )}
                </div>
              </div>

              {/* DESCRIPTION */}
              <div className="bg-ivory rounded-2xl p-4 border border-gold/15 space-y-2 md:col-span-2">
                <h4 className="font-serif text-sm font-bold text-navy">Hotel Description</h4>
                <p className="text-slate-700 leading-relaxed">{hotel.description}</p>
              </div>

            </div>
          </div>
        )}

        {/* TAB 2: DOCUMENTS */}
        {activeTab === 'docs' && (
          <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="bg-ivory rounded-2xl p-4 border border-gold/20 space-y-3">
                <h4 className="font-serif text-sm font-bold text-navy flex items-center space-x-2">
                  <FileText className="w-4 h-4 text-gold" />
                  <span>Commercial Business License</span>
                </h4>
                <div className="relative h-48 bg-slate-200 rounded-xl overflow-hidden border border-slate-300">
                  <img
                    src={hotel.businessLicenseUrl || 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80'}
                    alt="Business License"
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => setPreviewImage(hotel.businessLicenseUrl || 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80')}
                    className="absolute inset-0 bg-navy/50 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center text-white font-bold text-xs"
                  >
                    <Eye className="w-5 h-5 mr-1" /> View High-Res
                  </button>
                </div>
              </div>

              <div className="bg-ivory rounded-2xl p-4 border border-gold/20 space-y-3">
                <h4 className="font-serif text-sm font-bold text-navy flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-gold" />
                  <span>CNIC / Owner Identity Verification</span>
                </h4>
                <div className="relative h-48 bg-slate-200 rounded-xl overflow-hidden border border-slate-300">
                  <img
                    src={hotel.cnicUrl || 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80'}
                    alt="CNIC Verification"
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => setPreviewImage(hotel.cnicUrl || 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80')}
                    className="absolute inset-0 bg-navy/50 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center text-white font-bold text-xs"
                  >
                    <Eye className="w-5 h-5 mr-1" /> View High-Res
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 3: IMAGES */}
        {activeTab === 'images' && (
          <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
            <div className="space-y-4">
              <div>
                <h4 className="font-serif text-sm font-bold text-navy mb-2">Cover Image</h4>
                <img
                  src={hotel.coverImageUrl}
                  alt="Cover"
                  className="w-full h-48 object-cover rounded-2xl border border-gold/20 shadow-md"
                />
              </div>

              <div>
                <h4 className="font-serif text-sm font-bold text-navy mb-2">Gallery Showcase</h4>
                <div className="grid grid-cols-3 gap-3">
                  {hotel.galleryImages.map((img, idx) => (
                    <img
                      key={idx}
                      src={img}
                      alt={`Gallery ${idx + 1}`}
                      className="w-full h-28 object-cover rounded-xl border border-slate-200 shadow-sm"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* REJECTION REASON INPUT FORM */}
        {showRejectForm && (
          <form onSubmit={handleRejectSubmit} className="p-6 bg-rose-50 border-t border-rose-200 space-y-3">
            <h4 className="font-serif text-sm font-bold text-rose-900">Provide Rejection Rationale</h4>
            <p className="text-xs text-rose-700">Specify what the owner needs to revise (e.g. "Business license scan is blurry").</p>
            <textarea
              required
              rows={3}
              value={rejectReasonInput}
              onChange={(e) => setRejectReasonInput(e.target.value)}
              placeholder="Enter reason for rejection..."
              className="w-full p-3 text-xs bg-white border border-rose-300 rounded-xl focus:outline-none focus:border-rose-600"
            />
            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setShowRejectForm(false)}
                className="px-4 py-2 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-rose-600 text-white font-bold text-xs hover:bg-rose-700 shadow-md"
              >
                Confirm Rejection
              </button>
            </div>
          </form>
        )}

        {/* REQUEST INFO FORM */}
        {showRequestForm && (
          <form onSubmit={handleRequestSubmit} className="p-6 bg-amber-50 border-t border-amber-200 space-y-3">
            <h4 className="font-serif text-sm font-bold text-amber-900">Request Additional Information</h4>
            <textarea
              required
              rows={3}
              value={requestInfoInput}
              onChange={(e) => setRequestInfoInput(e.target.value)}
              placeholder="Specify required information..."
              className="w-full p-3 text-xs bg-white border border-amber-300 rounded-xl focus:outline-none focus:border-amber-600"
            />
            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setShowRequestForm(false)}
                className="px-4 py-2 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-amber-600 text-white font-bold text-xs hover:bg-amber-700 shadow-md"
              >
                Send Request
              </button>
            </div>
          </form>
        )}

        {/* FOOTER ACTIONS */}
        {!showRejectForm && !showRequestForm && (
          <div className="p-6 bg-ivory border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowRequestForm(true)}
                className="px-4 py-2.5 rounded-xl border border-amber-500/40 text-amber-700 bg-amber-500/10 hover:bg-amber-500 hover:text-white font-bold text-xs transition-colors flex items-center space-x-1.5"
              >
                <HelpCircle className="w-4 h-4" />
                <span>Request Info</span>
              </button>
            </div>

            <div className="flex items-center space-x-3 w-full sm:w-auto">
              <button
                onClick={() => setShowRejectForm(true)}
                className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl border border-rose-500/40 text-rose-700 bg-rose-500/10 hover:bg-rose-600 hover:text-white font-bold text-xs transition-colors flex items-center justify-center space-x-1.5"
              >
                <XCircle className="w-4 h-4" />
                <span>Reject Application</span>
              </button>

              <button
                onClick={handleApprove}
                className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 text-white font-bold text-xs hover:shadow-lg transition-all flex items-center justify-center space-x-1.5 shadow-emerald-500/20"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Approve & Activate Hotel</span>
              </button>
            </div>
          </div>
        )}

      </div>

      {/* FULLSCREEN IMAGE PREVIEW OVERLAY */}
      {previewImage && (
        <div
          onClick={() => setPreviewImage(null)}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 cursor-pointer"
        >
          <img src={previewImage} alt="Document View" className="max-h-[90vh] max-w-full rounded-lg shadow-2xl" />
        </div>
      )}
    </div>
  );
};
