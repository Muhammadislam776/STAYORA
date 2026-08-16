-- ==============================================================================
-- STAYORA - HOTEL BOOKING & OWNER APPROVAL PLATFORM
-- COMPLETE SUPABASE POSTGRESQL SCHEMA, SEED DATA, STORAGE BUCKETS & RLS POLICIES
-- ==============================================================================

-- 1. EXTENSIONS & ENUMS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

DO $$ BEGIN
    CREATE TYPE user_role AS ENUM ('ADMIN', 'HOTEL_OWNER', 'CUSTOMER');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE hotel_status AS ENUM ('DRAFT', 'PENDING_APPROVAL', 'APPROVED', 'ACTIVE', 'REJECTED', 'SUSPENDED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE booking_status AS ENUM ('PENDING', 'CONFIRMED', 'REJECTED', 'CHECKED_IN', 'COMPLETED', 'CANCELLED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE cleaning_status AS ENUM ('ELIGIBLE', 'REQUESTED', 'ASSIGNED', 'IN_PROGRESS', 'COMPLETED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- 2. USERS TABLE
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  phone TEXT,
  role user_role NOT NULL DEFAULT 'CUSTOMER',
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. HOTELS TABLE
CREATE TABLE IF NOT EXISTS public.hotels (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  owner_name TEXT NOT NULL,
  owner_email TEXT NOT NULL,
  owner_phone TEXT,
  name TEXT NOT NULL,
  description TEXT,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  country TEXT NOT NULL,
  google_maps_url TEXT,
  rooms_count INT NOT NULL DEFAULT 10,
  category TEXT NOT NULL DEFAULT '5-Star Luxury Resort',
  status hotel_status NOT NULL DEFAULT 'PENDING_APPROVAL',
  rejection_reason TEXT,
  business_license_url TEXT,
  cnic_url TEXT,
  logo_url TEXT,
  cover_image_url TEXT,
  gallery_images TEXT[] DEFAULT ARRAY[]::TEXT[],
  rating NUMERIC(3, 2) DEFAULT 4.8,
  reviews_count INT DEFAULT 0,
  submitted_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. HOTEL DOCUMENTS TABLE
CREATE TABLE IF NOT EXISTS public.hotel_documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  hotel_id UUID REFERENCES public.hotels(id) ON DELETE CASCADE,
  document_type TEXT NOT NULL,
  file_url TEXT NOT NULL,
  uploaded_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. HOTEL IMAGES TABLE
CREATE TABLE IF NOT EXISTS public.hotel_images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  hotel_id UUID REFERENCES public.hotels(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  caption TEXT,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. ROOM CATEGORIES
CREATE TABLE IF NOT EXISTS public.room_categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  hotel_id UUID REFERENCES public.hotels(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  base_price NUMERIC(10, 2) NOT NULL,
  capacity INT NOT NULL DEFAULT 2,
  size_sqft INT DEFAULT 450
);

-- 7. ROOMS TABLE
CREATE TABLE IF NOT EXISTS public.rooms (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  hotel_id UUID REFERENCES public.hotels(id) ON DELETE CASCADE,
  category_id UUID REFERENCES public.room_categories(id) ON DELETE SET NULL,
  room_number TEXT NOT NULL,
  name TEXT NOT NULL,
  price_per_night NUMERIC(10, 2) NOT NULL,
  capacity INT NOT NULL DEFAULT 2,
  is_available BOOLEAN DEFAULT TRUE,
  amenities TEXT[] DEFAULT ARRAY['Free Wi-Fi', 'King Bed', 'Ocean View', 'Air Conditioning'],
  images TEXT[] DEFAULT ARRAY[]::TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. ROOM IMAGES TABLE
CREATE TABLE IF NOT EXISTS public.room_images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  room_id UUID REFERENCES public.rooms(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. BOOKINGS TABLE
CREATE TABLE IF NOT EXISTS public.bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  hotel_id UUID REFERENCES public.hotels(id) ON DELETE CASCADE,
  hotel_name TEXT NOT NULL,
  room_id UUID REFERENCES public.rooms(id) ON DELETE CASCADE,
  room_name TEXT NOT NULL,
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  guests_count INT NOT NULL DEFAULT 1,
  total_amount NUMERIC(10, 2) NOT NULL,
  status booking_status NOT NULL DEFAULT 'PENDING',
  cleaning_status cleaning_status DEFAULT 'ELIGIBLE',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. REVIEWS TABLE
CREATE TABLE IF NOT EXISTS public.reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  booking_id UUID REFERENCES public.bookings(id) ON DELETE CASCADE,
  customer_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  customer_name TEXT NOT NULL,
  customer_avatar TEXT,
  hotel_id UUID REFERENCES public.hotels(id) ON DELETE CASCADE,
  rating INT CHECK (rating >= 1 AND rating <= 5),
  comment TEXT NOT NULL,
  owner_reply TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. CLEANING TEAMS TABLE
CREATE TABLE IF NOT EXISTS public.cleaning_teams (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  hotel_id UUID REFERENCES public.hotels(id) ON DELETE CASCADE,
  team_name TEXT NOT NULL,
  lead_name TEXT NOT NULL,
  contact_phone TEXT NOT NULL
);

-- 12. CLEANING REQUESTS TABLE
CREATE TABLE IF NOT EXISTS public.cleaning_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  booking_id UUID REFERENCES public.bookings(id) ON DELETE CASCADE,
  hotel_id UUID REFERENCES public.hotels(id) ON DELETE CASCADE,
  room_id UUID REFERENCES public.rooms(id) ON DELETE CASCADE,
  room_name TEXT NOT NULL,
  assigned_team_id UUID REFERENCES public.cleaning_teams(id) ON DELETE SET NULL,
  assigned_team_name TEXT,
  status cleaning_status NOT NULL DEFAULT 'REQUESTED',
  requested_at TIMESTAMPTZ DEFAULT NOW()
);

-- 13. NOTIFICATIONS TABLE
CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT DEFAULT 'INFO',
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 14. ACTIVITY LOGS TABLE
CREATE TABLE IF NOT EXISTS public.activity_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  details TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);


-- ==============================================================================
-- INITIAL REALISTIC SEED DATA
-- ==============================================================================

-- Seed Users
INSERT INTO public.users (id, email, full_name, phone, role) VALUES
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'admin@stayora.com', 'Platform Administrator', '+1 (555) 000-1111', 'ADMIN'),
  ('b0eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'alexander@horizonresort.com', 'Alexander Sterling', '+1 (555) 234-5678', 'HOTEL_OWNER'),
  ('c0eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', 'harrison.blake@luxurytravel.com', 'Lord Harrison Blake', '+1 (555) 999-8888', 'CUSTOMER')
ON CONFLICT (email) DO NOTHING;

-- Seed Hotels
INSERT INTO public.hotels (id, owner_id, owner_name, owner_email, owner_phone, name, description, address, city, country, rooms_count, category, status, logo_url, cover_image_url, rating, reviews_count) VALUES
  (
    'd0eebc99-9c0b-4ef8-bb6d-6bb9bd380a44',
    'b0eebc99-9c0b-4ef8-bb6d-6bb9bd380a22',
    'Alexander Sterling',
    'alexander@horizonresort.com',
    '+1 (555) 234-5678',
    'The Grand Horizon Resort & Spa',
    'Experience refined elegance overlooking the Azure coastline. Complete with Michelin-star dining, heated infinity pools, and private butler service.',
    '144 Promenade des Anglais',
    'Nice',
    'France',
    42,
    '5-Star Luxury Resort',
    'ACTIVE',
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=300&q=80',
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=80',
    4.9,
    128
  ),
  (
    'e0eebc99-9c0b-4ef8-bb6d-6bb9bd380a55',
    'b0eebc99-9c0b-4ef8-bb6d-6bb9bd380a22',
    'Elena Rostova',
    'elena@aurariviera.com',
    '+377 98 98 00 00',
    'Aura Riviera Suites',
    'An exclusive cliffside sanctuary boasting panoramic harbor views, private yacht charters, and bespoke wellness treatments.',
    '2 Avenue des Spélugues',
    'Monte Carlo',
    'Monaco',
    28,
    'Boutique Hotel',
    'ACTIVE',
    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=300&q=80',
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80',
    4.8,
    94
  ),
  (
    'f0eebc99-9c0b-4ef8-bb6d-6bb9bd380a66',
    'b0eebc99-9c0b-4ef8-bb6d-6bb9bd380a22',
    'Marcus Vance',
    'marcus@vestacoastal.com',
    '+39 081 837 3888',
    'Vesta Coastal Haven',
    'A cliff-carved sanctuary on the Amalfi Coast offering private plunge pools and organic lemon grove dining.',
    'Via Cristoforo Colombo 30',
    'Positano',
    'Italy',
    20,
    'Boutique Resort',
    'PENDING_APPROVAL',
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=300&q=80',
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80',
    0.0,
    0
  )
ON CONFLICT (id) DO NOTHING;

-- Seed Rooms
INSERT INTO public.rooms (id, hotel_id, room_number, name, price_per_night, capacity, is_available) VALUES
  ('11eebc99-9c0b-4ef8-bb6d-6bb9bd380a77', 'd0eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', '101', 'Royal Ocean Suite', 750.00, 2, true),
  ('22eebc99-9c0b-4ef8-bb6d-6bb9bd380a88', 'd0eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', '102', 'Presidential Penthouse', 1450.00, 4, true)
ON CONFLICT (id) DO NOTHING;


-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hotels ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hotel_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hotel_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cleaning_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Helper to check Admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.users
    WHERE id = auth.uid() AND role = 'ADMIN'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- RLS POLICIES FOR PUBLIC & USERS
CREATE POLICY "Public select approved/active hotels"
  ON public.hotels FOR SELECT
  USING (status IN ('APPROVED', 'ACTIVE') OR is_admin() OR owner_id = auth.uid());

CREATE POLICY "Owners update own hotel"
  ON public.hotels FOR UPDATE
  USING (owner_id = auth.uid() OR is_admin());

CREATE POLICY "Owners insert hotel"
  ON public.hotels FOR INSERT
  WITH CHECK (owner_id = auth.uid() OR is_admin());

CREATE POLICY "Public view reviews" ON public.reviews FOR SELECT USING (TRUE);
