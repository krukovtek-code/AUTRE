/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Role = 'tourist' | 'hotelier' | 'guide' | 'admin';

export interface GuideProfile {
  id: string;
  userId: string;
  name: string;
  bio: string;
  specialty: string;
  languages: string[];
  pricePerDay: number;
  phone: string;
  email: string;
  photo: string;
  experienceYears: number;
  trialStartDate: string;
  subscriptionStatus: 'trial' | 'active' | 'suspended';
  lastPaymentDate?: string;
  paymentRequested?: boolean;
}

export interface HotelBlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  photo?: string;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  favoriteHotels: string[]; // Hotel IDs
  preferences?: {
    lang: string;
    currency: 'MGA' | 'EUR' | 'USD';
    notificationsEnabled: boolean;
  };
  referralCode?: string;
  referralCredits?: number;
  referredUsers?: string[];
  createdAt: string;
  guideProfile?: GuideProfile;
}

export type SubscriptionType = 'basic' | 'premium' | 'elite';

export interface Subscription {
  type: SubscriptionType;
  pricePerMonth: number;
  startDate: string;
  expiryDate: string;
  status: 'active' | 'pending_payment' | 'suspended' | 'trial';
  lastPaymentDate?: string;
  trialStartDate?: string;
  paymentRequested?: boolean;
}

export type HotelStatus = 'pending' | 'approved' | 'suspended';

export interface Hotel {
  id: string;
  name: string;
  description: string;
  extendedDescription?: string;
  address: string;
  gps: {
    lat: number;
    lng: number;
    formatted: string;
  };
  stars: number;
  rating: number;
  reviewsCount: number;
  photos: string[];
  services: string[]; // wifi, parking, restaurant, piscine, spa, bar, climatisation, etc.
  ownerId: string;
  ownerName: string;
  subscription: Subscription;
  status: HotelStatus;
  isPromoted: boolean; // Elite benefit
  referralCode?: string;
  referredByCode?: string;
  subscriptionDiscount?: {
    active: boolean;
    rate: number; // e.g. 0.20 for 20%
    expiresAt: string;
    referrerName: string;
  };
  createdAt: string;
  blogs?: HotelBlogPost[];
}

export interface Room {
  id: string;
  hotelId: string;
  type: string; // Double, Suite, Familiale, Deluxe, Bungalow
  price: number; // in Ariary (MGA)
  capacity: number; // persons
  availability: boolean;
  description: string;
  photos: string[];
}

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

export interface Booking {
  id: string;
  clientId: string;
  clientName: string;
  clientEmail: string;
  hotelId: string;
  hotelName: string;
  roomId: string;
  roomType: string;
  dates: {
    from: string;
    to: string;
  };
  guestsCount: number;
  amount: number; // in Ariary
  status: BookingStatus;
  paymentMethod: 'mvola' | 'orange' | 'airtel' | 'card' | 'onsite';
  commissionAmount: number; // 5% or 10%
  createdAt: string;
}

export interface Message {
  id: string;
  chatId: string; // Combined hotelId_touristId
  senderId: string;
  senderName: string;
  senderRole: Role;
  receiverId: string;
  receiverName: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  hotelId: string;
  hotelName: string;
  rating: number; // 1-5
  comment: string;
  date: string;
  status: 'approved' | 'pending' | 'flagged';
}

export interface Blog {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  photo: string;
  date: string;
  author: string;
  category: string;
  readTime: string;
}

export interface PlatformStat {
  activeHotels: number;
  pendingHotels: number;
  monthlyRevenue: number;
  yearlyRevenue: number;
  totalBookings: number;
  totalClients: number;
}

export interface PointOfInterest {
  id: string;
  title: string;
  category: 'attraction' | 'restaurant' | 'event' | 'culture';
  description: string;
  address?: string;
  photo?: string;
  contributedBy?: {
    hotelId: string;
    hotelName: string;
  };
  isExpert?: boolean;
  expertName?: string;
  expertBio?: string;
  likes: number;
  likedBy: string[]; // array of userIds or roleIds
  createdAt: string;
}
