export type UserRole = 'ADMIN' | 'HOTEL_OWNER' | 'CUSTOMER';

export type HotelStatus = 'DRAFT' | 'PENDING_APPROVAL' | 'APPROVED' | 'ACTIVE' | 'REJECTED' | 'SUSPENDED';

export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'REJECTED' | 'CHECKED_IN' | 'COMPLETED' | 'CANCELLED';

export type CleaningStatus = 'ELIGIBLE' | 'REQUESTED' | 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED';

export interface User {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  role: UserRole;
  avatarUrl?: string;
  createdAt: string;
}

export interface HotelDocument {
  id: string;
  hotelId: string;
  documentType: 'BUSINESS_LICENSE' | 'CNIC' | 'SAFETY_CERT';
  fileUrl: string;
  uploadedAt: string;
}

export interface HotelImage {
  id: string;
  hotelId: string;
  imageUrl: string;
  caption?: string;
  sortOrder: number;
}

export interface RoomCategory {
  id: string;
  hotelId: string;
  name: string;
  description: string;
  basePrice: number;
  capacity: number;
  sizeSqft: number;
}

export interface Room {
  id: string;
  hotelId: string;
  categoryId?: string;
  roomNumber: string;
  name: string;
  pricePerNight: number;
  capacity: number;
  isAvailable: boolean;
  amenities: string[];
  images: string[];
}

export interface Hotel {
  id: string;
  ownerId: string;
  ownerName: string;
  ownerEmail: string;
  ownerPhone: string;
  name: string;
  description: string;
  address: string;
  city: string;
  country: string;
  googleMapsUrl?: string;
  roomsCount: number;
  category: string;
  status: HotelStatus;
  rejectionReason?: string;
  businessLicenseUrl?: string;
  cnicUrl?: string;
  logoUrl?: string;
  coverImageUrl?: string;
  galleryImages: string[];
  rating: number;
  reviewsCount: number;
  submittedAt: string;
  updatedAt: string;
}

export interface HotelRegistrationDraft {
  ownerName: string;
  email: string;
  phone: string;
  hotelName: string;
  category: string;
  address: string;
  city: string;
  country: string;
  googleMapsUrl: string;
  description: string;
  roomsCount: number;
  businessLicense: File | string | null;
  cnic: File | string | null;
  logo: File | string | null;
  coverImage: File | string | null;
  galleryImages: (File | string)[];
}

export interface Booking {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  hotelId: string;
  hotelName: string;
  roomId: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  guestsCount: number;
  totalAmount: number;
  status: BookingStatus;
  cleaningStatus: CleaningStatus;
  createdAt: string;
}

export interface Review {
  id: string;
  bookingId: string;
  customerId: string;
  customerName: string;
  customerAvatar?: string;
  hotelId: string;
  rating: number;
  comment: string;
  ownerReply?: string;
  createdAt: string;
}

export interface CleaningTeam {
  id: string;
  hotelId: string;
  teamName: string;
  leadName: string;
  contactPhone: string;
}

export interface CleaningRequest {
  id: string;
  bookingId: string;
  hotelId: string;
  roomId: string;
  roomName: string;
  assignedTeamId?: string;
  assignedTeamName?: string;
  status: CleaningStatus;
  requestedAt: string;
}

export interface NotificationItem {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'SUCCESS' | 'WARNING' | 'INFO' | 'DANGER';
  isRead: boolean;
  createdAt: string;
}
