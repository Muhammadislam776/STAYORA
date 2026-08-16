# 🏰 STAYORA — Luxury Hotel Booking & Owner Onboarding Platform

> **Tagline:** *"Where Exceptional Stays Begin."*  
> **Architecture:** React 18 + TypeScript + Vite + Tailwind CSS + Supabase PostgreSQL & Row Level Security (RLS)

---

## 🌟 Executive Summary

**Stayora** is a portfolio-level, production-grade luxury hospitality platform that combines a **Booking.com-style hotel discovery experience** for guests, a **modern SaaS management dashboard** for hotel owners, and an **executive audit console** for platform administrators.

Built with a **Deep Navy (`#0B1F33`)**, **Royal Blue (`#1D4ED8`)**, and **Luxury Gold (`#D4A72C`)** aesthetic, Stayora supports dual onboarding workflows: **Admin Direct Creation (Option 1)** and **Self-Registration 7-Step Application Wizard (Option 2)** with strict status transitions (`DRAFT` $\rightarrow$ `PENDING_APPROVAL` $\rightarrow$ `APPROVED` $\rightarrow$ `ACTIVE` / `REJECTED` / `SUSPENDED`).

---

## ✨ Key Platform Features

### 1. 🌐 Public Hotel Discovery & Search Experience
- **Luxury Hero Showcase**: Full-bleed hero backdrop with slow zoom micro-animations, navy gradient overlay, and floating search bar (Destination, Check-in, Check-out, Guests).
- **Multi-Filter Hotel Search (`/hotels`)**: Search by keyword or filter by City, Country, Category, Price Range, Room Capacity, and Minimum Rating with real-time sorting.
- **Hotel Details & Fullscreen Gallery Modal (`/hotels/:id`)**: Showcase property specifications, resort amenities, available rooms grid, and interactive fullscreen hero photo gallery with zoom and thumbnail controls.
- **Guest Room Reservation Engine**: Instant date calculation, tax breakdown, guest selection, and confirmation modal.

### 2. ✍️ 7-Step Hotel Owner Registration Wizard (`/register-owner`)
- **Split-Screen Luxury Design**:
  - *Left*: Full-height luxury imagery with dark gradient overlay, gold typography, and quote *"Every stay deserves to be extraordinary."*
  - *Right*: Ivory card with floating labels, icons, upload drop zones, and progress step bar.
- **Progress Tracking Steps**:
  - `01 Owner` — Business owner name, email, phone number.
  - `02 Hotel` — Property name, category, room count.
  - `03 Location` — Street address, city, country, Google Maps link.
  - `04 Details` — Property overview description.
  - `05 Documents` — Commercial Business License & CNIC identity verification drop zones.
  - `06 Images` — Brand logo & hero cover image uploads.
  - `07 Submit` — Application review and submission.
- **Draft Persistence**: Built-in `localStorage` auto-save ensures information is never lost when navigating steps.

### 3. ⌛ Interactive Onboarding Status Timeline (`/owner/status`)
- **Live Status Tracking**: Animated progress indicators tracking `Submitted` $\rightarrow$ `Under Review` $\rightarrow$ `Approved` $\rightarrow$ `Active`.
- **Rejection Revision Flow**: Displays exact admin feedback rationale (e.g. *"Business license scan is illegible"*) with a 1-click **Edit Application & Resubmit** trigger.
- **Access Guard**: Pending, Rejected, or Suspended hotel owners cannot publish room inventory or accept bookings until approved.

### 4. 🛡️ Executive Admin Audit Console (`/admin/dashboard`)
- **3D Flip Statistic Cards**: Interactive perspective cards (Front: metrics value; Back: monthly growth & trend analysis).
- **Multi-Tab Application Inspection Modal**:
  - Inspect owner information, specs, address, and maps location.
  - Document verifier for commercial business licenses and CNIC identity scans.
  - Logo and multi-image gallery inspector.
  - **Approve**: Sets status to `APPROVED` / `ACTIVE`, unlocks owner management console, and notifies owner.
  - **Reject**: Mandates rejection reason input before updating status to `REJECTED`.
  - **Request Information**: Sends notice requesting document or spec revisions.
  - **Suspend / Reactivate**: Instant control over hotel visibility.
- **Option 1 Direct Onboarding**: Admin modal to create a hotel profile and provision owner login credentials directly.
- **Housekeeping Management**: Assign cleaning teams (`Gold Star Housekeeping`) to room turnarounds.
- **Recharts Revenue Analytics**: Monthly booking revenue trend charts.

### 5. 👑 Approved Hotel Owner Dashboard (`/owner/dashboard`)
- **Profile & Gallery Management**: Edit hotel overview specs and manage unlimited gallery photo uploads.
- **Room & Category Inventory**: Add room categories, set pricing per night, toggle availability, and delete rooms.
- **Color-Coded Availability Calendar**: Interactive calendar tracking `Available` (Emerald), `Reserved` (Royal Blue), `Blocked` (Amber), and `Maintenance` slots.
- **Guest Reservation Table**: Track check-in/out dates, guest counts, amounts, and request housekeeping turnarounds.
- **Guest Reviews**: View star ratings and publish official owner responses.

### 6. 🔔 Real-Time Notification & Alert Engine
- **5-Second Toast Alerts**: Any platform activity triggers a toast alert in the **bottom-right corner** that automatically dismisses after 5 seconds.
- **Unread Counter Badge**: Every action generates an unread notification item (`isRead: false`), increasing the badge count on the Bell icon in the top header.
- **Live Decrement**: Clicking a notification in the flyout drawer marks it as read (`isRead: true`), immediately decreasing the unread counter badge.

---

## 🗄️ Database Architecture & Supabase RLS Security

Stayora is configured with **Supabase PostgreSQL** and **Supabase Storage**.

### Relational Schema (14 Tables in `supabase/schema.sql`):
```mermaid
erDiagram
    users ||--o{ hotels : "owns"
    hotels ||--o{ room_categories : "contains"
    room_categories ||--o{ rooms : "has"
    rooms ||--o{ bookings : "reserved in"
    users ||--o{ bookings : "places"
    hotels ||--o{ hotel_images : "showcases"
    hotels ||--o{ hotel_documents : "verifies"
    hotels ||--o{ reviews : "receives"
    bookings ||--o{ reviews : "generates"
    hotels ||--o{ cleaning_requests : "tracks"
    users ||--o{ notifications : "receives"
```

### Storage Buckets & Structured Paths:
- `hotel-logos` (Public)
- `hotel-covers` (Public)
- `hotel-gallery` (Public)
- `room-images` (Public)
- `hotel-documents` (Private - restricted to admin audit)

```text
hotels/{hotel_id}/logo/
hotels/{hotel_id}/cover/
hotels/{hotel_id}/gallery/
hotels/{hotel_id}/rooms/
hotels/{hotel_id}/documents/
```

---

## 🎨 Luxury Visual Identity

| Token | Hex Code | Purpose |
| :--- | :--- | :--- |
| **Deep Navy** | `#0B1F33` | Header, Sidebar, Footer, Dark Section Cards |
| **Royal Blue** | `#1D4ED8` | Primary Interactive Buttons, Links, Active States |
| **Luxury Gold** | `#D4A72C` | Star Ratings, Premium Badges, Borders, Highlights |
| **Warm Gold** | `#F5B942` | Hover Gradients, Glowing Accents |
| **Ivory** | `#FAF8F3` | Main Website Backgrounds |
| **Emerald** | `#16A34A` | Approved, Active, Confirmed Badges |
| **Amber** | `#F59E0B` | Pending, Waiting, Request Info Badges |
| **Rose Red** | `#DC2626` | Rejected, Suspended, Cancelled Badges |

---

## 🚀 Quick Start Guide

### 1. Clone & Install Dependencies
```bash
git clone <repository-url>
cd Hotel_Owner_Registration_Approval_Workflow
npm install
```

### 2. Configure Supabase Environment
Create a `.env` file in the root directory:
```env
VITE_SUPABASE_URL=https://zicszfiauhgvgthrdwuw.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_JwdIB1hLvZmceZ5sAF4Oqg_2IC3AxUr
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000/](http://localhost:3000/) in your browser.

### 4. Build Production Bundle
```bash
npm run build
```

---

## 📜 License
Distributed under the MIT License. Developed for **Stayora Hospitality Technology**.
