import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  Hotel,
  HotelStatus,
  Booking,
  Review,
  Room,
  CleaningRequest,
  NotificationItem,
  UserRole,
  HotelRegistrationDraft
} from '../types';
import {
  INITIAL_HOTELS,
  INITIAL_ROOMS,
  INITIAL_BOOKINGS,
  INITIAL_REVIEWS,
  INITIAL_NOTIFICATIONS
} from '../services/mockData';
import { supabase, isSupabaseConfigured } from '../services/supabase';

interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message: string;
}

interface AppContextType {
  // Role & Current User State
  currentRole: UserRole | 'GUEST';
  setRole: (role: UserRole | 'GUEST') => void;
  currentUser: User | null;
  
  // Loading & Error States
  isLoading: boolean;
  dbError: string | null;
  isSupabaseActive: boolean;

  // Hotels State & Actions
  hotels: Hotel[];
  activeOwnerHotel: Hotel | null;
  submitHotelRegistration: (draft: HotelRegistrationDraft) => Promise<void>;
  approveHotel: (hotelId: string) => Promise<void>;
  rejectHotel: (hotelId: string, reason: string) => Promise<void>;
  requestHotelInfo: (hotelId: string, message: string) => Promise<void>;
  suspendHotel: (hotelId: string) => Promise<void>;
  reactivateHotel: (hotelId: string) => Promise<void>;
  adminCreateHotel: (hotelData: Partial<Hotel>, ownerCredentials?: { email: string; name: string }) => Promise<void>;
  updateHotelProfile: (hotelId: string, updates: Partial<Hotel>) => Promise<void>;
  
  // Registration Draft State
  registrationDraft: HotelRegistrationDraft | null;
  saveRegistrationDraft: (draft: Partial<HotelRegistrationDraft>) => void;
  clearRegistrationDraft: () => void;

  // Rooms State & Actions
  rooms: Room[];
  addRoom: (roomData: Omit<Room, 'id'>) => Promise<void>;
  updateRoom: (roomId: string, updates: Partial<Room>) => Promise<void>;
  deleteRoom: (roomId: string) => Promise<void>;

  // Bookings State & Actions
  bookings: Booking[];
  createBooking: (bookingData: Omit<Booking, 'id' | 'createdAt' | 'cleaningStatus'>) => Promise<void>;
  updateBookingStatus: (bookingId: string, status: Booking['status']) => Promise<void>;

  // Reviews State & Actions
  reviews: Review[];
  addReview: (reviewData: Omit<Review, 'id' | 'createdAt'>) => Promise<void>;
  replyToReview: (reviewId: string, replyText: string) => Promise<void>;

  // Cleaning Requests
  cleaningRequests: CleaningRequest[];
  requestCleaning: (bookingId: string, roomId: string, roomName: string, hotelId: string) => Promise<void>;
  assignCleaningTeam: (requestId: string, teamName: string) => Promise<void>;

  // Notifications & Toasts
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  toasts: ToastMessage[];
  showToast: (title: string, message: string, type?: ToastMessage['type']) => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const DRAFT_STORAGE_KEY = 'stayora_owner_registration_draft';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentRole, setCurrentRole] = useState<UserRole | 'GUEST'>('HOTEL_OWNER');
  const [hotels, setHotels] = useState<Hotel[]>(INITIAL_HOTELS);
  const [rooms, setRooms] = useState<Room[]>(INITIAL_ROOMS);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [cleaningRequests, setCleaningRequests] = useState<CleaningRequest[]>([
    {
      id: 'req-1',
      bookingId: 'bk-8922',
      hotelId: 'hotel-1',
      roomId: 'room-102',
      roomName: 'Presidential Penthouse',
      assignedTeamId: 'team-1',
      assignedTeamName: 'Gold Star Housekeeping',
      status: 'IN_PROGRESS',
      requestedAt: '2026-08-16T08:00:00Z',
    }
  ]);

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [dbError, setDbError] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [registrationDraft, setRegistrationDraftState] = useState<HotelRegistrationDraft | null>(null);

  // Initialize draft from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (saved) {
      try {
        setRegistrationDraftState(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved draft:', e);
      }
    }
  }, []);

  // Toast Alert Helper (Bottom-Right Popup for 5 seconds)
  const showToast = (title: string, message: string, type: ToastMessage['type'] = 'info') => {
    const newToast: ToastMessage = {
      id: `toast-${Date.now()}-${Math.random()}`,
      title,
      message,
      type
    };
    setToasts((prev) => [...prev, newToast]);
    setTimeout(() => {
      removeToast(newToast.id);
    }, 5000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Notification Helper (Creates Real Unread Notification Item)
  const pushNotification = (title: string, message: string, type: NotificationItem['type'] = 'INFO', userId: string = 'all') => {
    const notif: NotificationItem = {
      id: `notif-${Date.now()}-${Math.random()}`,
      userId,
      title,
      message,
      type,
      isRead: false,
      createdAt: new Date().toISOString(),
    };
    setNotifications((prev) => [notif, ...prev]);
  };

  // Fetch initial data from Supabase if configured
  useEffect(() => {
    const loadSupabaseData = async () => {
      if (!isSupabaseConfigured) {
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      try {
        const { data: dbHotels, error: hotelErr } = await supabase.from('hotels').select('*');
        if (!hotelErr && dbHotels && dbHotels.length > 0) {
          const mappedHotels: Hotel[] = dbHotels.map(h => ({
            id: h.id,
            ownerId: h.owner_id || 'owner-1',
            ownerName: h.owner_name || 'Alexander Sterling',
            ownerEmail: h.owner_email || 'alexander@horizonresort.com',
            ownerPhone: h.owner_phone || '+1 (555) 234-5678',
            name: h.name,
            description: h.description,
            address: h.address,
            city: h.city,
            country: h.country,
            googleMapsUrl: h.google_maps_url,
            roomsCount: h.rooms_count,
            category: h.category,
            status: h.status as HotelStatus,
            rejectionReason: h.rejection_reason,
            businessLicenseUrl: h.business_license_url,
            cnicUrl: h.cnic_url,
            logoUrl: h.logo_url,
            coverImageUrl: h.cover_image_url,
            galleryImages: h.gallery_images || [],
            rating: Number(h.rating) || 4.8,
            reviewsCount: h.reviews_count || 0,
            submittedAt: h.submitted_at || new Date().toISOString(),
            updatedAt: h.updated_at || new Date().toISOString(),
          }));
          setHotels(mappedHotels);
        }

        const { data: dbRooms, error: roomErr } = await supabase.from('rooms').select('*');
        if (!roomErr && dbRooms && dbRooms.length > 0) {
          const mappedRooms: Room[] = dbRooms.map(r => ({
            id: r.id,
            hotelId: r.hotel_id,
            categoryId: r.category_id,
            roomNumber: r.room_number,
            name: r.name,
            pricePerNight: Number(r.price_per_night),
            capacity: r.capacity,
            isAvailable: r.is_available,
            amenities: r.amenities || [],
            images: r.images || [],
          }));
          setRooms(mappedRooms);
        }
      } catch (err: any) {
        console.warn('Supabase fetch notice:', err.message);
        setDbError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadSupabaseData();
  }, []);

  // Mock Active User based on role
  const currentUser: User | null = (currentRole as string) === 'GUEST' ? null : {
    id: currentRole === 'ADMIN' ? 'admin-1' : currentRole === 'HOTEL_OWNER' ? 'owner-1' : 'cust-10',
    email: currentRole === 'ADMIN' ? 'admin@stayora.com' : currentRole === 'HOTEL_OWNER' ? 'alexander@horizonresort.com' : 'harrison.blake@luxurytravel.com',
    fullName: currentRole === 'ADMIN' ? 'Platform Administrator' : currentRole === 'HOTEL_OWNER' ? 'Alexander Sterling' : 'Lord Harrison Blake',
    role: currentRole as UserRole,
    createdAt: '2026-01-01T00:00:00Z',
  };

  // Current Owner's Active Hotel
  const activeOwnerHotel = hotels.find((h) => h.ownerId === currentUser?.id) || hotels[0];

  // Save Registration Draft
  const saveRegistrationDraft = (partialDraft: Partial<HotelRegistrationDraft>) => {
    const updated = { ...registrationDraft, ...partialDraft } as HotelRegistrationDraft;
    setRegistrationDraftState(updated);
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(updated));
    showToast('Draft Saved', 'Your registration details have been saved locally.', 'info');
  };

  const clearRegistrationDraft = () => {
    setRegistrationDraftState(null);
    localStorage.removeItem(DRAFT_STORAGE_KEY);
  };

  // Submit Hotel Registration Request (Option 2)
  const submitHotelRegistration = async (draft: HotelRegistrationDraft) => {
    const newHotelId = `hotel-${Date.now()}`;
    const newOwnerId = `owner-${Date.now()}`;
    
    const newHotel: Hotel = {
      id: newHotelId,
      ownerId: newOwnerId,
      ownerName: draft.ownerName,
      ownerEmail: draft.email,
      ownerPhone: draft.phone,
      name: draft.hotelName,
      category: draft.category || 'Luxury Hotel',
      address: draft.address,
      city: draft.city,
      country: draft.country,
      googleMapsUrl: draft.googleMapsUrl,
      description: draft.description,
      roomsCount: Number(draft.roomsCount) || 10,
      status: 'PENDING_APPROVAL',
      businessLicenseUrl: typeof draft.businessLicense === 'string' ? draft.businessLicense : 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80',
      cnicUrl: typeof draft.cnic === 'string' ? draft.cnic : 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80',
      logoUrl: typeof draft.logo === 'string' ? draft.logo : 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=300&q=80',
      coverImageUrl: typeof draft.coverImage === 'string' ? draft.coverImage : 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=80',
      galleryImages: draft.galleryImages.map(img => typeof img === 'string' ? img : 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80'),
      rating: 0,
      reviewsCount: 0,
      submittedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setHotels((prev) => [newHotel, ...prev]);

    if (isSupabaseConfigured) {
      try {
        await supabase.from('hotels').insert({
          id: newHotel.id,
          owner_name: newHotel.ownerName,
          owner_email: newHotel.ownerEmail,
          owner_phone: newHotel.ownerPhone,
          name: newHotel.name,
          category: newHotel.category,
          address: newHotel.address,
          city: newHotel.city,
          country: newHotel.country,
          description: newHotel.description,
          rooms_count: newHotel.roomsCount,
          status: 'PENDING_APPROVAL',
          business_license_url: newHotel.businessLicenseUrl,
          cnic_url: newHotel.cnicUrl,
          logo_url: newHotel.logoUrl,
          cover_image_url: newHotel.coverImageUrl,
        });
      } catch (err) {
        console.warn('Supabase insert notice:', err);
      }
    }

    clearRegistrationDraft();

    // Trigger REAL Notification & Toast Alert
    pushNotification('New Hotel Application', `${draft.hotelName} submitted a registration request for Admin review.`, 'WARNING');
    showToast('Application Submitted', `${draft.hotelName} is now pending Admin approval.`, 'success');
  };

  // Admin Approve Hotel
  const approveHotel = async (hotelId: string) => {
    setHotels((prev) =>
      prev.map((h) => (h.id === hotelId ? { ...h, status: 'APPROVED' as HotelStatus, updatedAt: new Date().toISOString() } : h))
    );

    if (isSupabaseConfigured) {
      try {
        await supabase.from('hotels').update({ status: 'APPROVED' }).eq('id', hotelId);
      } catch (err) {
        console.warn('Supabase update notice:', err);
      }
    }

    const targetHotel = hotels.find(h => h.id === hotelId);
    const name = targetHotel ? targetHotel.name : 'Hotel';
    
    // Trigger REAL Notification & Toast Alert
    pushNotification('Hotel Approved! 🎉', `${name} has been approved by Admin. Management dashboard unlocked.`, 'SUCCESS');
    showToast('Hotel Approved', `${name} is now APPROVED.`, 'success');
  };

  // Admin Reject Hotel
  const rejectHotel = async (hotelId: string, reason: string) => {
    setHotels((prev) =>
      prev.map((h) =>
        h.id === hotelId
          ? { ...h, status: 'REJECTED' as HotelStatus, rejectionReason: reason, updatedAt: new Date().toISOString() }
          : h
      )
    );

    if (isSupabaseConfigured) {
      try {
        await supabase.from('hotels').update({ status: 'REJECTED', rejection_reason: reason }).eq('id', hotelId);
      } catch (err) {
        console.warn('Supabase update notice:', err);
      }
    }

    const targetHotel = hotels.find(h => h.id === hotelId);
    const name = targetHotel ? targetHotel.name : 'Hotel';
    
    // Trigger REAL Notification & Toast Alert
    pushNotification('Application Revision Required', `Registration for ${name} rejected: ${reason}`, 'DANGER');
    showToast('Application Rejected', `Rejection notice sent for ${name}.`, 'warning');
  };

  // Admin Request Information
  const requestHotelInfo = async (hotelId: string, message: string) => {
    const targetHotel = hotels.find(h => h.id === hotelId);
    const name = targetHotel ? targetHotel.name : 'Hotel';

    pushNotification('Information Requested', `Admin audit notice for ${name}: ${message}`, 'INFO');
    showToast('Information Requested', 'Notification sent to hotel owner.', 'info');
  };

  // Admin Suspend & Reactivate
  const suspendHotel = async (hotelId: string) => {
    setHotels((prev) =>
      prev.map((h) => (h.id === hotelId ? { ...h, status: 'SUSPENDED' as HotelStatus } : h))
    );

    if (isSupabaseConfigured) {
      try {
        await supabase.from('hotels').update({ status: 'SUSPENDED' }).eq('id', hotelId);
      } catch (err) {
        console.warn('Supabase update notice:', err);
      }
    }

    pushNotification('Property Suspended', `Hotel ID ${hotelId} suspended by Admin.`, 'DANGER');
    showToast('Hotel Suspended', 'The hotel has been suspended.', 'error');
  };

  const reactivateHotel = async (hotelId: string) => {
    setHotels((prev) =>
      prev.map((h) => (h.id === hotelId ? { ...h, status: 'ACTIVE' as HotelStatus } : h))
    );

    if (isSupabaseConfigured) {
      try {
        await supabase.from('hotels').update({ status: 'ACTIVE' }).eq('id', hotelId);
      } catch (err) {
        console.warn('Supabase update notice:', err);
      }
    }

    pushNotification('Property Reactivated', `Hotel ID ${hotelId} reactivated to ACTIVE status.`, 'SUCCESS');
    showToast('Hotel Reactivated', 'The hotel is now ACTIVE.', 'success');
  };

  // Admin Option 1 Workflow (Direct Add Hotel)
  const adminCreateHotel = async (hotelData: Partial<Hotel>, ownerCredentials?: { email: string; name: string }) => {
    const newHotelId = `hotel-${Date.now()}`;
    const newOwnerId = `owner-${Date.now()}`;

    const newHotel: Hotel = {
      id: newHotelId,
      ownerId: newOwnerId,
      ownerName: ownerCredentials?.name || hotelData.ownerName || 'Hotel Manager',
      ownerEmail: ownerCredentials?.email || hotelData.ownerEmail || 'manager@hotel.com',
      ownerPhone: hotelData.ownerPhone || '+1 (555) 999-0000',
      name: hotelData.name || 'New Luxury Hotel',
      description: hotelData.description || 'Exclusive hospitality destination.',
      address: hotelData.address || '1 Luxury Boulevard',
      city: hotelData.city || 'Paris',
      country: hotelData.country || 'France',
      category: hotelData.category || 'Luxury Hotel',
      roomsCount: hotelData.roomsCount || 25,
      status: 'ACTIVE',
      coverImageUrl: hotelData.coverImageUrl || 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=80',
      logoUrl: hotelData.logoUrl || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=300&q=80',
      galleryImages: hotelData.galleryImages || ['https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80'],
      rating: 5.0,
      reviewsCount: 0,
      submittedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setHotels((prev) => [newHotel, ...prev]);

    pushNotification('Hotel Created (Option 1)', `${newHotel.name} created directly by Admin.`, 'SUCCESS');
    showToast('Hotel Created', `${newHotel.name} created and assigned to owner.`, 'success');
  };

  // Hotel Profile Updates
  const updateHotelProfile = async (hotelId: string, updates: Partial<Hotel>) => {
    setHotels((prev) =>
      prev.map((h) => (h.id === hotelId ? { ...h, ...updates, updatedAt: new Date().toISOString() } : h))
    );

    pushNotification('Profile Updated', 'Hotel specifications updated successfully.', 'INFO');
    showToast('Profile Updated', 'Hotel details updated successfully.', 'success');
  };

  // Room Actions
  const addRoom = async (roomData: Omit<Room, 'id'>) => {
    const newRoom: Room = {
      ...roomData,
      id: `room-${Date.now()}`,
    };
    setRooms((prev) => [newRoom, ...prev]);

    pushNotification('Room Inventory Updated', `${newRoom.name} (#${newRoom.roomNumber}) added to inventory.`, 'SUCCESS');
    showToast('Room Added', `${newRoom.name} added to inventory.`, 'success');
  };

  const updateRoom = async (roomId: string, updates: Partial<Room>) => {
    setRooms((prev) => prev.map((r) => (r.id === roomId ? { ...r, ...updates } : r)));
    showToast('Room Updated', 'Room specifications updated.', 'info');
  };

  const deleteRoom = async (roomId: string) => {
    setRooms((prev) => prev.filter((r) => r.id !== roomId));
    showToast('Room Removed', 'Room deleted from hotel inventory.', 'info');
  };

  // Booking Actions
  const createBooking = async (bookingData: Omit<Booking, 'id' | 'createdAt' | 'cleaningStatus'>) => {
    const newBooking: Booking = {
      ...bookingData,
      id: `bk-${Math.floor(1000 + Math.random() * 9000)}`,
      cleaningStatus: 'ELIGIBLE',
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [newBooking, ...prev]);

    // REAL NOTIFICATION CREATED & UNREAD COUNT INCREMENTED
    pushNotification('New Reservation Received! 🏨', `${bookingData.customerName} booked ${bookingData.roomName} at ${bookingData.hotelName} ($${bookingData.totalAmount}).`, 'SUCCESS');
    showToast('Reservation Confirmed', `Booking ${newBooking.id} created successfully!`, 'success');
  };

  const updateBookingStatus = async (bookingId: string, status: Booking['status']) => {
    setBookings((prev) => prev.map((b) => (b.id === bookingId ? { ...b, status } : b)));
    pushNotification('Booking Status Changed', `Reservation ${bookingId} updated to ${status}.`, 'INFO');
    showToast('Booking Updated', `Booking status changed to ${status}.`, 'info');
  };

  // Review Actions
  const addReview = async (reviewData: Omit<Review, 'id' | 'createdAt'>) => {
    const newReview: Review = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setReviews((prev) => [newReview, ...prev]);

    pushNotification('New Guest Review Received ⭐', `${reviewData.customerName} published a ${reviewData.rating}★ review.`, 'SUCCESS');
    showToast('Review Published', 'Thank you for sharing your experience!', 'success');
  };

  const replyToReview = async (reviewId: string, replyText: string) => {
    setReviews((prev) => prev.map((r) => (r.id === reviewId ? { ...r, ownerReply: replyText } : r)));
    pushNotification('Review Reply Published', 'Your owner response has been published.', 'INFO');
    showToast('Reply Sent', 'Your response to the review has been published.', 'success');
  };

  // Cleaning Service Actions
  const requestCleaning = async (bookingId: string, roomId: string, roomName: string, hotelId: string) => {
    const newReq: CleaningRequest = {
      id: `req-${Date.now()}`,
      bookingId,
      hotelId,
      roomId,
      roomName,
      status: 'REQUESTED',
      requestedAt: new Date().toISOString(),
    };
    setCleaningRequests((prev) => [newReq, ...prev]);
    setBookings((prev) => prev.map((b) => (b.id === bookingId ? { ...b, cleaningStatus: 'REQUESTED' } : b)));

    pushNotification('Housekeeping Requested 🧹', `Housekeeping turnaround requested for ${roomName}.`, 'WARNING');
    showToast('Cleaning Requested', `Cleaning team requested for ${roomName}.`, 'success');
  };

  const assignCleaningTeam = async (requestId: string, teamName: string) => {
    setCleaningRequests((prev) =>
      prev.map((r) =>
        r.id === requestId ? { ...r, assignedTeamName: teamName, status: 'ASSIGNED' as const } : r
      )
    );
    pushNotification('Housekeeping Team Dispatched', `${teamName} assigned to room turnaround request #${requestId}.`, 'SUCCESS');
    showToast('Team Assigned', `${teamName} dispatched for room turnaround.`, 'success');
  };

  // Mark single notification read (decrements unread count badge in Navbar!)
  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
  };

  // Mark all notifications read
  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    showToast('Notifications Cleared', 'All notifications marked as read.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        currentRole,
        setRole: setCurrentRole,
        currentUser,
        isLoading,
        dbError,
        isSupabaseActive: isSupabaseConfigured,
        hotels,
        activeOwnerHotel,
        submitHotelRegistration,
        approveHotel,
        rejectHotel,
        requestHotelInfo,
        suspendHotel,
        reactivateHotel,
        adminCreateHotel,
        updateHotelProfile,
        registrationDraft,
        saveRegistrationDraft,
        clearRegistrationDraft,
        rooms,
        addRoom,
        updateRoom,
        deleteRoom,
        bookings,
        createBooking,
        updateBookingStatus,
        reviews,
        addReview,
        replyToReview,
        cleaningRequests,
        requestCleaning,
        assignCleaningTeam,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        toasts,
        showToast,
        removeToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
