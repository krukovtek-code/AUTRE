/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Role, Hotel, Room, Booking, Review, Message, PointOfInterest, GuideProfile, SubscriptionType } from './types';
import { INITIAL_HOTELS, DEFAULT_ROOMS } from './data/hotels';
import { INITIAL_GUIDES, INITIAL_GUIDE_PROFILES } from './data/guides';
import RoleSelector from './components/RoleSelector';
import TouristSite from './components/TouristSite';
import HotelierDashboard from './components/HotelierDashboard';
import AdminDashboard from './components/AdminDashboard';
import GuideDashboard from './components/GuideDashboard';
import AuthModal from './components/AuthModal';
import BookingModal from './components/BookingModal';
import { Sparkles, ArrowRight, BookOpen, AlertCircle, Heart, MapPin, Shield, Globe, Compass, Star } from 'lucide-react';

// Seeding some default data for immediately impressive dashboard counters
const SEED_BOOKINGS: Booking[] = [
  {
    id: 'b_seed1',
    clientId: 'tourist_user',
    clientName: 'Mialy Andrianina',
    clientEmail: 'mialy@gmail.com',
    hotelId: 'h1',
    hotelName: 'Hôtel des Thermes Antsirabe',
    roomId: 'r1_1',
    roomType: 'Chambre Coloniale Standard',
    dates: { from: '2026-07-20', to: '2026-07-25' },
    guestsCount: 2,
    amount: 600000,
    status: 'confirmed',
    paymentMethod: 'mvola',
    commissionAmount: 60000,
    createdAt: '2026-07-10'
  },
  {
    id: 'b_seed2',
    clientId: 'tourist_anon',
    clientName: 'Jean Philippe',
    clientEmail: 'jp@gmail.com',
    hotelId: 'h2',
    hotelName: 'Plumeria Hotel',
    roomId: 'r2_1',
    roomType: 'Chambre Double Palissandre',
    dates: { from: '2026-07-18', to: '2026-07-22' },
    guestsCount: 2,
    amount: 600000,
    status: 'pending',
    paymentMethod: 'onsite',
    commissionAmount: 30000,
    createdAt: '2026-07-15'
  }
];

const SEED_REVIEWS: Review[] = [
  {
    id: 'rev_seed1',
    userId: 'tourist_anon',
    userName: 'Alexandre G.',
    hotelId: 'h1',
    hotelName: 'Hôtel des Thermes Antsirabe',
    rating: 5,
    comment: 'Un séjour inoubliable ! Le poids de l’histoire de l’Hôtel des Thermes se ressent dès l’entrée. Service impeccable et petit-déjeuner copieux.',
    date: '2026-06-20',
    status: 'approved'
  },
  {
    id: 'rev_seed2',
    userId: 'tourist_user',
    userName: 'Mialy Andrianina (Vous)',
    hotelId: 'h2',
    hotelName: 'Plumeria Hotel',
    rating: 5,
    comment: 'Le Plumeria est assurément la meilleure adresse moderne d’Antsirabe. Les boiseries en palissandre donnent un charme fou aux chambres.',
    date: '2026-07-05',
    status: 'approved'
  },
  {
    id: 'rev_seed3',
    userId: 'tourist_anon',
    userName: 'Mélanie L.',
    hotelId: 'h4',
    hotelName: 'Couleur Café',
    rating: 5,
    comment: 'L’ambiance près du feu de cheminée est magique en cette période fraîche d’Antsirabe. Le jardin est un véritable écrin de nature.',
    date: '2026-07-12',
    status: 'approved'
  }
];

const SEED_MESSAGES: Message[] = [
  {
    id: 'msg_seed1',
    chatId: 'h1_tourist_user',
    senderId: 'tourist_user',
    senderName: 'Mialy Andrianina',
    senderRole: 'tourist',
    receiverId: 'h1',
    receiverName: 'Hôtel des Thermes Antsirabe',
    content: 'Bonjour, vos chambres familiales disposent-elles d’un chauffage d’appoint ?',
    timestamp: '2026-07-17T12:00:00.000Z',
    read: true
  },
  {
    id: 'msg_seed2',
    chatId: 'h1_tourist_user',
    senderId: 'h1',
    senderName: 'Hôtel des Thermes Antsirabe',
    senderRole: 'hotelier',
    receiverId: 'tourist_user',
    receiverName: 'Mialy Andrianina',
    content: 'Bonjour Mialy ! Absolument, toutes nos chambres coloniales et suites sont dotées de systèmes de chauffage performants ou de cheminées fonctionnelles pour adoucir les soirées d’Antsirabe.',
    timestamp: '2026-07-17T12:05:00.000Z',
    read: true
  }
];

export default function App() {
  // Role switcher
  const [role, setRole] = useState<Role>('tourist');

  // Shared platform Database states
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [guides, setGuides] = useState<GuideProfile[]>([]);

  // Authenticated user state
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  // Local Guides & Referrals states
  const [pointsOfInterest, setPointsOfInterest] = useState<PointOfInterest[]>([]);
  const [userReferralCode, setUserReferralCode] = useState<string>('MIALY-REF-2026');
  const [userCredits, setUserCredits] = useState<number>(40000); // 40,000 Ar preseeded credits
  const [referredFriends, setReferredFriends] = useState<Array<{ name: string; email: string; status: string; creditEarned: number }>>([]);

  // Selection states
  const [selectedHotelIdForManager, setSelectedHotelIdForManager] = useState<string>('h1');
  const [activeChatHotelId, setActiveChatHotelId] = useState<string | null>(null);

  // Booking Modal trigger
  const [activeBookingHotel, setActiveBookingHotel] = useState<Hotel | null>(null);

  // Helper to ensure all hotels have referral codes
  const ensureReferralCodes = (hotelList: Hotel[]): Hotel[] => {
    return hotelList.map(h => {
      if (!h.referralCode) {
        const formattedName = h.name.toUpperCase()
          .replace(/[^A-Z0-9]/g, '')
          .substring(0, 10);
        return {
          ...h,
          referralCode: `${formattedName}-REF`
        };
      }
      return h;
    });
  };

  // Load from local storage or seed initial
  useEffect(() => {
    const savedDb = localStorage.getItem('antisirabe_hotels_db');
    if (savedDb) {
      try {
        const parsed = JSON.parse(savedDb);
        setHotels(ensureReferralCodes(parsed.hotels || INITIAL_HOTELS));
        setRooms(parsed.rooms || DEFAULT_ROOMS);
        setBookings(parsed.bookings || SEED_BOOKINGS);
        setReviews(parsed.reviews || SEED_REVIEWS);
        setMessages(parsed.messages || SEED_MESSAGES);
        setFavorites(parsed.favorites || ['h1', 'h2']);
        setPointsOfInterest(parsed.pointsOfInterest || INITIAL_GUIDES);
        setGuides(parsed.guides || INITIAL_GUIDE_PROFILES);
        setCurrentUser(parsed.currentUser || null);
        if (parsed.currentUser) {
          setRole(parsed.currentUser.role);
        }
        setUserReferralCode(parsed.userReferralCode || 'MIALY-REF-2026');
        setUserCredits(parsed.userCredits !== undefined ? parsed.userCredits : 40000);
        setReferredFriends(parsed.referredFriends || [
          { name: 'Faly Heriniaina', email: 'faly@gmail.com', status: 'Booked', creditEarned: 20000 },
          { name: 'Toky Randria', email: 'toky@gmail.com', status: 'Booked', creditEarned: 20000 },
          { name: 'Aina Andrianasolo', email: 'aina@gmail.com', status: 'Signed up', creditEarned: 0 },
        ]);
      } catch (err) {
        console.error('Error parsing local storage database', err);
        // Fallback seeds
        setHotels(ensureReferralCodes(INITIAL_HOTELS));
        setRooms(DEFAULT_ROOMS);
        setBookings(SEED_BOOKINGS);
        setReviews(SEED_REVIEWS);
        setMessages(SEED_MESSAGES);
        setFavorites(['h1', 'h2']);
        setPointsOfInterest(INITIAL_GUIDES);
        setGuides(INITIAL_GUIDE_PROFILES);
        setUserReferralCode('MIALY-REF-2026');
        setUserCredits(40000);
        setReferredFriends([
          { name: 'Faly Heriniaina', email: 'faly@gmail.com', status: 'Booked', creditEarned: 20000 },
          { name: 'Toky Randria', email: 'toky@gmail.com', status: 'Booked', creditEarned: 20000 },
          { name: 'Aina Andrianasolo', email: 'aina@gmail.com', status: 'Signed up', creditEarned: 0 },
        ]);
      }
    } else {
      setHotels(ensureReferralCodes(INITIAL_HOTELS));
      setRooms(DEFAULT_ROOMS);
      setBookings(SEED_BOOKINGS);
      setReviews(SEED_REVIEWS);
      setMessages(SEED_MESSAGES);
      setFavorites(['h1', 'h2']);
      setPointsOfInterest(INITIAL_GUIDES);
      setGuides(INITIAL_GUIDE_PROFILES);
      setUserReferralCode('MIALY-REF-2026');
      setUserCredits(40000);
      setReferredFriends([
        { name: 'Faly Heriniaina', email: 'faly@gmail.com', status: 'Booked', creditEarned: 20000 },
        { name: 'Toky Randria', email: 'toky@gmail.com', status: 'Booked', creditEarned: 20000 },
        { name: 'Aina Andrianasolo', email: 'aina@gmail.com', status: 'Signed up', creditEarned: 0 },
      ]);
    }
  }, []);

  // Save changes to LocalStorage database on change
  const saveToLocalStorage = (updatedData: {
    hotels?: Hotel[];
    rooms?: Room[];
    bookings?: Booking[];
    reviews?: Review[];
    messages?: Message[];
    favorites?: string[];
    pointsOfInterest?: PointOfInterest[];
    guides?: GuideProfile[];
    currentUser?: any;
    userCredits?: number;
    userReferralCode?: string;
    referredFriends?: any[];
  }) => {
    const currentDb = {
      hotels: updatedData.hotels !== undefined ? updatedData.hotels : hotels,
      rooms: updatedData.rooms !== undefined ? updatedData.rooms : rooms,
      bookings: updatedData.bookings !== undefined ? updatedData.bookings : bookings,
      reviews: updatedData.reviews !== undefined ? updatedData.reviews : reviews,
      messages: updatedData.messages !== undefined ? updatedData.messages : messages,
      favorites: updatedData.favorites !== undefined ? updatedData.favorites : favorites,
      pointsOfInterest: updatedData.pointsOfInterest !== undefined ? updatedData.pointsOfInterest : pointsOfInterest,
      guides: updatedData.guides !== undefined ? updatedData.guides : guides,
      currentUser: updatedData.currentUser !== undefined ? updatedData.currentUser : currentUser,
      userCredits: updatedData.userCredits !== undefined ? updatedData.userCredits : userCredits,
      userReferralCode: updatedData.userReferralCode !== undefined ? updatedData.userReferralCode : userReferralCode,
      referredFriends: updatedData.referredFriends !== undefined ? updatedData.referredFriends : referredFriends,
    };
    localStorage.setItem('antisirabe_hotels_db', JSON.stringify(currentDb));
  };

  // State Mutators
  const handleUpdateHotel = (updated: Hotel) => {
    const nextHotels = hotels.map(h => h.id === updated.id ? updated : h);
    setHotels(nextHotels);
    saveToLocalStorage({ hotels: nextHotels });
  };

  const handleUpdateRoom = (updated: Room) => {
    const nextRooms = rooms.map(r => r.id === updated.id ? updated : r);
    setRooms(nextRooms);
    saveToLocalStorage({ rooms: nextRooms });
  };

  const handleAddRoom = (newRoom: Room) => {
    const nextRooms = [...rooms, newRoom];
    setRooms(nextRooms);
    saveToLocalStorage({ rooms: nextRooms });
  };

  const handleAddReview = (newReview: Review) => {
    const nextReviews = [...reviews, newReview];
    setReviews(nextReviews);

    // Re-calculate average rating for hotel
    const hotelReviews = nextReviews.filter(r => r.hotelId === newReview.hotelId && r.status === 'approved');
    const avg = hotelReviews.reduce((sum, r) => sum + r.rating, 0) / hotelReviews.length;
    
    const nextHotels = hotels.map(h => {
      if (h.id === newReview.hotelId) {
        return {
          ...h,
          rating: Number(avg.toFixed(1)),
          reviewsCount: hotelReviews.length
        };
      }
      return h;
    });

    setHotels(nextHotels);
    saveToLocalStorage({ reviews: nextReviews, hotels: nextHotels });
  };

  const handleLikePOI = (poiId: string) => {
    const updated = pointsOfInterest.map(poi => {
      if (poi.id === poiId) {
        const liked = poi.likedBy.includes('tourist_user');
        return {
          ...poi,
          likes: liked ? poi.likes - 1 : poi.likes + 1,
          likedBy: liked ? poi.likedBy.filter(u => u !== 'tourist_user') : [...poi.likedBy, 'tourist_user']
        };
      }
      return poi;
    });
    setPointsOfInterest(updated);
    saveToLocalStorage({ pointsOfInterest: updated });
  };

  const handleCreatePOI = (newPoi: PointOfInterest) => {
    const updated = [newPoi, ...pointsOfInterest];
    setPointsOfInterest(updated);
    saveToLocalStorage({ pointsOfInterest: updated });
  };

  const handleAddBooking = (newBooking: Booking, referralCode?: string, appliedCredit?: number) => {
    const nextBookings = [...bookings, newBooking];
    setBookings(nextBookings);

    let nextCredits = userCredits;
    let nextFriends = [...referredFriends];

    // 1. If user applied their own referral credits, deduct them
    if (appliedCredit && appliedCredit > 0) {
      nextCredits = Math.max(0, nextCredits - appliedCredit);
      setUserCredits(nextCredits);
    }

    // 2. If a referral code was entered
    if (referralCode) {
      const codeClean = referralCode.trim().toUpperCase();
      // If they used Mialy's own code (simulating a friend using Mialy's link)
      if (codeClean === 'MIALY-REF-2026') {
        nextCredits += 20000; // Reward parrain with 20,000 Ar credit
        setUserCredits(nextCredits);
        nextFriends.push({
          name: newBooking.clientName,
          email: newBooking.clientEmail,
          status: 'Booked',
          creditEarned: 20000
        });
        setReferredFriends(nextFriends);
      } else {
        // If they referred a hotel or another user, let's look up if any hotel has this referral code
        const matchingHotel = hotels.find(h => h.referralCode === codeClean);
        if (matchingHotel) {
          // Both referrer hotel and current booking receive benefits! 
          // The hotel's subscription gets discounted.
          const updatedHotels = hotels.map(h => {
            if (h.id === matchingHotel.id) {
              return {
                ...h,
                subscriptionDiscount: {
                  active: true,
                  rate: 0.20,
                  expiresAt: '2027-01-17',
                  referrerName: 'Mialy Andrianina'
                }
              };
            }
            return h;
          });
          setHotels(updatedHotels);
          saveToLocalStorage({ hotels: updatedHotels });
        }
      }
    }

    saveToLocalStorage({
      bookings: nextBookings,
      userCredits: nextCredits,
      referredFriends: nextFriends
    });
  };

  const handleApplyHotelReferral = (code: string): boolean => {
    const codeClean = code.trim().toUpperCase();
    const referrerHotel = hotels.find(h => h.referralCode?.toUpperCase() === codeClean && h.id !== selectedHotelIdForManager);
    if (referrerHotel) {
      const updatedReferrer: Hotel = {
        ...referrerHotel,
        subscriptionDiscount: {
          active: true,
          rate: 0.20,
          expiresAt: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          referrerName: activeManagerHotel.name
        }
      };

      const updatedActive: Hotel = {
        ...activeManagerHotel,
        subscriptionDiscount: {
          active: true,
          rate: 0.20,
          expiresAt: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          referrerName: referrerHotel.name
        }
      };

      const nextHotels = hotels.map(h => {
        if (h.id === referrerHotel.id) return updatedReferrer;
        if (h.id === activeManagerHotel.id) return updatedActive;
        return h;
      });

      setHotels(nextHotels);
      saveToLocalStorage({ hotels: nextHotels });
      return true;
    }
    return false;
  };

  const handleUpdateBookingStatus = (id: string, status: 'confirmed' | 'cancelled') => {
    const nextBookings = bookings.map(b => b.id === id ? { ...b, status } : b);
    setBookings(nextBookings);
    saveToLocalStorage({ bookings: nextBookings });
  };

  const handleToggleFavorite = (hotelId: string) => {
    const nextFavs = favorites.includes(hotelId)
      ? favorites.filter(id => id !== hotelId)
      : [...favorites, hotelId];
    setFavorites(nextFavs);
    saveToLocalStorage({ favorites: nextFavs });
  };

  // Chat message send & instant FAQ automated response triggers
  const handleSendMessage = (content: string, hotelId: string, senderRole: Role = 'tourist') => {
    const activeHotel = hotels.find(h => h.id === hotelId);
    const textLower = content.toLowerCase();

    const newMsg: Message = {
      id: 'm_' + Math.random().toString(36).substring(2, 9),
      chatId: `${hotelId}_tourist_user`,
      senderId: senderRole === 'tourist' ? 'tourist_user' : hotelId,
      senderName: senderRole === 'tourist' ? 'Mialy Andrianina' : activeHotel?.name || 'Hôtel',
      senderRole,
      receiverId: senderRole === 'tourist' ? hotelId : 'tourist_user',
      receiverName: senderRole === 'tourist' ? activeHotel?.name || 'Hôtel' : 'Mialy Andrianina',
      content,
      timestamp: new Date().toISOString(),
      read: false
    };

    const nextMessages = [...messages, newMsg];
    setMessages(nextMessages);
    saveToLocalStorage({ messages: nextMessages });

    // Simulate Automated FAQ Response if tourist spoke to hotelier (Module 7 FAQ)
    if (senderRole === 'tourist') {
      setTimeout(() => {
        let reply = '';
        const hotelRooms = rooms.filter(r => r.hotelId === hotelId);
        const lowestPrice = hotelRooms.length > 0 ? Math.min(...hotelRooms.map(r => r.price)) : 80000;

        if (textLower.includes('tarif') || textLower.includes('prix') || textLower.includes('chambre') || textLower.includes('combien')) {
          reply = `Bonjour ! Nos chambres sont affichées à partir de ${lowestPrice.toLocaleString('fr-FR')} Ar par nuit. Vous pouvez consulter l’intégralité de nos tarifs et disponibilités en temps réel directement sur notre fiche et réserver en 4 étapes !`;
        } else if (textLower.includes('wifi') || textLower.includes('internet') || textLower.includes('connexion')) {
          reply = `Bonjour ! Oui, nous mettons à votre disposition une connexion internet Wifi haut débit gratuite dans tout l’établissement (chambres, salons et terrasses).`;
        } else if (textLower.includes('froid') || textLower.includes('cheminée') || textLower.includes('chauffage')) {
          reply = `Bonjour ! Antsirabe peut être fraîche en hiver. C'est pourquoi nous disposons de chauffages d'appoint performants ou de cheminées actives (selon le type de bungalow sélectionné) pour garantir votre confort optimal.`;
        } else if (textLower.includes('piscine') || textLower.includes('eau') || textLower.includes('spa')) {
          reply = `Bonjour ! Nos résidents ont accès libre à nos commodités (piscine ou espace détente/spa selon notre charte d’abonnement). L’eau chaude est bien entendu disponible 24h/24 dans toutes nos chambres.`;
        } else {
          reply = `Bonjour Mialy ! Merci pour votre message. Nous serions ravis de vous accueillir. Souhaitez-vous planifier un séjour chez nous pour vos prochaines vacances à Antsirabe ?`;
        }

        const autoMsg: Message = {
          id: 'm_auto_' + Math.random().toString(36).substring(2, 9),
          chatId: `${hotelId}_tourist_user`,
          senderId: hotelId,
          senderName: activeHotel?.name || 'Hôtel Partenaire',
          senderRole: 'hotelier',
          receiverId: 'tourist_user',
          receiverName: 'Mialy Andrianina',
          content: reply,
          timestamp: new Date().toISOString(),
          read: false
        };

        setMessages((prev) => {
          const updated = [...prev, autoMsg];
          localStorage.setItem('antisirabe_hotels_db', JSON.stringify({
            hotels, rooms, bookings, reviews, favorites, messages: updated
          }));
          return updated;
        });
      }, 1500);
    }
  };

  // Administrator state mutators
  const handleUpdateHotelStatus = (id: string, status: 'approved' | 'suspended') => {
    const nextHotels = hotels.map(h => h.id === id ? { ...h, status } : h);
    setHotels(nextHotels);
    saveToLocalStorage({ hotels: nextHotels });
  };

  const handleUpdateHotelPromotion = (id: string, isPromoted: boolean) => {
    const nextHotels = hotels.map(h => h.id === id ? { ...h, isPromoted } : h);
    setHotels(nextHotels);
    saveToLocalStorage({ hotels: nextHotels });
  };

  const handleModerateReview = (id: string, status: 'approved' | 'flagged' | 'deleted') => {
    let nextReviews;
    if (status === 'deleted') {
      nextReviews = reviews.filter(r => r.id !== id);
    } else {
      nextReviews = reviews.map(r => r.id === id ? { ...r, status } : r);
    }
    setReviews(nextReviews);
    saveToLocalStorage({ reviews: nextReviews });
  };

  // Subscription payment validation by superadmin
  const handleApproveSubscription = (targetType: 'hotel' | 'guide', targetId: string) => {
    if (targetType === 'hotel') {
      const nextHotels = hotels.map(h => {
        if (h.id === targetId) {
          return {
            ...h,
            status: 'approved' as const,
            subscription: {
              ...h.subscription,
              status: 'active' as const,
              paymentRequested: false,
              expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
            }
          };
        }
        return h;
      });
      setHotels(nextHotels);
      saveToLocalStorage({ hotels: nextHotels });
      alert("Paiement de l'abonnement hôtelier validé avec succès ! Statut actif.");
    } else {
      const nextGuides = guides.map(g => {
        if (g.id === targetId) {
          return {
            ...g,
            subscriptionStatus: 'active' as const,
            paymentRequested: false
          };
        }
        return g;
      });
      setGuides(nextGuides);
      saveToLocalStorage({ guides: nextGuides });
      alert("Cotisation annuelle du guide validée avec succès ! Profil visible.");
    }
  };

  // Declare payments from Hoteliers & Guides
  const handleRequestHotelPayment = (hotelId: string) => {
    const nextHotels = hotels.map(h => {
      if (h.id === hotelId) {
        return {
          ...h,
          subscription: {
            ...h.subscription,
            paymentRequested: true
          }
        };
      }
      return h;
    });
    setHotels(nextHotels);
    saveToLocalStorage({ hotels: nextHotels });
    alert("Votre déclaration de virement a été transmise au propriétaire du site pour validation (sous 24h) !");
  };

  const handleRequestGuidePayment = (guideId: string) => {
    const nextGuides = guides.map(g => {
      if (g.id === guideId) {
        return {
          ...g,
          paymentRequested: true
        };
      }
      return g;
    });
    setGuides(nextGuides);
    saveToLocalStorage({ guides: nextGuides });
    alert("Votre virement de cotisation (15 000 Ar) a été déclaré au propriétaire du site pour validation !");
  };

  // Guide profile update
  const handleUpdateGuideProfile = (updatedGuide: GuideProfile) => {
    const nextGuides = guides.map(g => g.id === updatedGuide.id ? updatedGuide : g);
    setGuides(nextGuides);
    saveToLocalStorage({ guides: nextGuides });
  };

  // Handle tourist registration
  const handleRegisterTourist = (name: string, email: string) => {
    const newUserId = 'user_' + Math.random().toString(36).substring(2, 9);
    const newUser = {
      id: newUserId,
      name,
      email,
      role: 'tourist' as const
    };

    setCurrentUser(newUser);
    setRole('tourist');
    setAuthModalOpen(false);

    saveToLocalStorage({
      currentUser: newUser
    });

    alert(`Compte touriste gratuit créé ! Vous pouvez désormais partager toutes les adresses d'Antsirabe sur vos réseaux sociaux.`);
  };

  // Handle hotelier registration (with 3-day trial)
  const handleRegisterHotelier = (hotelData: Partial<Hotel> & { selectedPlan: SubscriptionType }) => {
    const newUserId = 'user_' + Math.random().toString(36).substring(2, 9);
    const newUser = {
      id: newUserId,
      name: hotelData.ownerName || 'Hôtelier',
      email: 'hotelier_' + Math.random().toString(36).substring(2, 5) + '@gmail.com',
      role: 'hotelier' as const
    };

    const newHotelId = 'h_new_' + Math.random().toString(36).substring(2, 9);
    const newHotel: Hotel = {
      id: newHotelId,
      name: hotelData.name || 'Mon Nouvel Hôtel',
      ownerId: newUserId,
      ownerName: hotelData.ownerName || 'Hôtelier',
      address: hotelData.address || 'Antsirabe, Madagascar',
      photos: hotelData.photos || ['https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'],
      stars: hotelData.stars || 3,
      rating: 0,
      reviewsCount: 0,
      gps: { lat: -19.8631, lng: 47.0345, formatted: '19.8631° S, 47.0345° E' },
      description: hotelData.description || 'Un magnifique nouvel hôtel fraîchement enregistré. Venez découvrir notre hospitalité légendaire.',
      services: ['wifi', 'parking', 'restauration'],
      isPromoted: false,
      status: 'pending', // Pending approval by admin!
      subscription: {
        type: hotelData.selectedPlan || 'basic',
        pricePerMonth: hotelData.selectedPlan === 'elite' ? 150000 : hotelData.selectedPlan === 'premium' ? 95000 : 50000,
        startDate: new Date().toISOString().split('T')[0],
        expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        status: 'trial', // 3-days trial
        paymentRequested: false
      },
      createdAt: new Date().toISOString().split('T')[0],
      blogs: []
    };

    const nextHotels = [...hotels, newHotel];
    setHotels(nextHotels);
    setSelectedHotelIdForManager(newHotelId);
    setCurrentUser(newUser);
    setRole('hotelier');
    setAuthModalOpen(false);

    saveToLocalStorage({
      currentUser: newUser,
      hotels: nextHotels
    });

    alert(`Compte hôtelier créé avec succès ! Votre hôtel "${hotelData.name}" est en attente de validation par le propriétaire du site (essai de 3 jours gratuit).`);
  };

  // Handle guide registration (with 3-day trial)
  const handleRegisterGuide = (guideData: Partial<GuideProfile>) => {
    const newUserId = 'user_' + Math.random().toString(36).substring(2, 9);
    const newUser = {
      id: newUserId,
      name: guideData.name || 'Guide Touristique',
      email: guideData.email || 'guide@gmail.com',
      role: 'guide' as const
    };

    const newGuide: GuideProfile = {
      id: 'g_' + Math.random().toString(36).substring(2, 9),
      userId: newUserId,
      name: guideData.name || 'Nouveau Guide',
      bio: guideData.bio || 'Guide certifié nouvellement inscrit sur la plateforme Antsirabe Hotels Connect.',
      specialty: guideData.specialty || 'Guide Généraliste',
      languages: guideData.languages || ['Français', 'Malagasy'],
      phone: guideData.phone || '+261 34 00 000 00',
      email: guideData.email || 'guide@gmail.com',
      pricePerDay: guideData.pricePerDay || 40000,
      photo: guideData.photo || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
      experienceYears: guideData.experienceYears || 2,
      subscriptionStatus: 'trial',
      trialStartDate: new Date().toISOString().split('T')[0],
      paymentRequested: false
    };

    const nextGuides = [...guides, newGuide];
    setGuides(nextGuides);
    setCurrentUser(newUser);
    setRole('guide');
    setAuthModalOpen(false);

    saveToLocalStorage({
      currentUser: newUser,
      guides: nextGuides
    });

    alert(`Compte guide touristique créé avec succès ! Votre profil "${guideData.name}" est inscrit avec 3 jours d'essai gratuit.`);
  };

  // Helper properties
  const activeManagerHotel = hotels.find(h => h.id === selectedHotelIdForManager) || INITIAL_HOTELS[0];
  const activeManagerRooms = rooms.filter(r => r.hotelId === selectedHotelIdForManager);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      
      {/* Demo floating Control Console */}
      <RoleSelector 
        currentRole={role}
        onChangeRole={setRole}
        selectedHotelId={selectedHotelIdForManager}
        setSelectedHotelId={setSelectedHotelIdForManager}
        hotels={hotels.map(h => ({ id: h.id, name: h.name }))}
        currentUser={currentUser}
        onOpenAuthModal={() => setAuthModalOpen(true)}
        onLogout={() => {
          setCurrentUser(null);
          setRole('tourist');
          saveToLocalStorage({ currentUser: null });
          alert('Vous avez été déconnecté avec succès !');
        }}
      />

      {/* Primary Role Routers */}
      <div className="flex-1">
        {role === 'tourist' && (
          <TouristSite 
            hotels={hotels}
            rooms={rooms}
            bookings={bookings}
            reviews={reviews}
            onAddReview={handleAddReview}
            onAddBooking={handleAddBooking}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onTriggerBooking={setActiveBookingHotel}
            messages={messages}
            onSendMessage={(txt, hId) => handleSendMessage(txt, hId, 'tourist')}
            activeChatHotelId={activeChatHotelId}
            setActiveChatHotelId={setActiveChatHotelId}
            pois={pointsOfInterest}
            onLikePOI={handleLikePOI}
            userReferralCode={userReferralCode}
            userReferralCredits={userCredits}
            userReferredUsers={referredFriends.map((f: any) => `${f.name} (${f.status === 'Booked' ? 'Confirmé' : 'Inscrit'})`)}
            guides={guides}
          />
        )}

        {role === 'guide' && (
          <GuideDashboard 
            guide={guides.find(g => g.userId === currentUser?.id) || guides[0] || INITIAL_GUIDE_PROFILES[0]}
            onUpdateGuide={handleUpdateGuideProfile}
          />
        )}

        {role === 'hotelier' && (
          <HotelierDashboard 
            hotel={activeManagerHotel}
            rooms={activeManagerRooms}
            bookings={bookings}
            messages={messages}
            onUpdateHotel={handleUpdateHotel}
            onUpdateRoom={handleUpdateRoom}
            onAddRoom={handleAddRoom}
            onUpdateBookingStatus={handleUpdateBookingStatus}
            onSendMessage={(txt, touristId) => handleSendMessage(txt, selectedHotelIdForManager, 'hotelier')}
            onAddPOI={handleCreatePOI}
            onApplyHotelReferral={(code) => {
              const codeClean = code.trim().toUpperCase();
              const matchingHotel = hotels.find(h => h.referralCode === codeClean);
              if (matchingHotel && matchingHotel.id !== activeManagerHotel.id) {
                const updatedHotels = hotels.map(h => {
                  if (h.id === activeManagerHotel.id) {
                    return {
                      ...h,
                      subscriptionDiscount: {
                        active: true,
                        rate: 0.20,
                        expiresAt: '2026-10-20',
                        referrerName: matchingHotel.name
                      }
                    };
                  }
                  if (h.id === matchingHotel.id) {
                    return {
                      ...h,
                      subscriptionDiscount: {
                        active: true,
                        rate: 0.20,
                        expiresAt: '2026-10-20',
                        referrerName: activeManagerHotel.name
                      }
                    };
                  }
                  return h;
                });
                setHotels(updatedHotels);
                saveToLocalStorage({ hotels: updatedHotels });
                return true;
              }
              return false;
            }}
          />
        )}

        {role === 'admin' && (
          <AdminDashboard 
            hotels={hotels}
            bookings={bookings}
            reviews={reviews}
            guides={guides}
            onUpdateHotelStatus={handleUpdateHotelStatus}
            onUpdateHotelPromotion={handleUpdateHotelPromotion}
            onModerateReview={handleModerateReview}
            onApproveSubscription={handleApproveSubscription}
          />
        )}
      </div>

      {/* Authentification / Création de compte modal */}
      <AuthModal 
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onRegisterTourist={handleRegisterTourist}
        onRegisterHotelier={handleRegisterHotelier}
        onRegisterGuide={handleRegisterGuide}
        hotels={hotels}
        guides={guides}
      />

      {/* Step 4-Step Booking Modal */}
      {activeBookingHotel && (
        <BookingModal 
          isOpen={!!activeBookingHotel}
          onClose={() => setActiveBookingHotel(null)}
          hotel={activeBookingHotel}
          rooms={rooms.filter(r => r.hotelId === activeBookingHotel.id)}
          onSubmitBooking={(b, refCode, appCredit) => {
            handleAddBooking(b, refCode, appCredit);
            // Simulate direct message entry to trigger direct chat log setup too!
            handleSendMessage(`Bonjour ! Je viens d'effectuer la réservation d'une chambre chez vous (Réf: ${b.id.toUpperCase()}).`, b.hotelId, 'tourist');
          }}
          userId="tourist_user"
          userName="Mialy Andrianina"
          userEmail="mialy@gmail.com"
          userReferralCredits={userCredits}
        />
      )}

      {/* Premium Multi-Column Modern Footer */}
      <footer className="bg-slate-950 text-slate-300 border-t border-slate-900 font-sans mt-auto">
        {/* Top footer columns */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand column */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-amber-600 flex items-center justify-center font-bold text-white rounded-sm shadow-md">
                  A
                </div>
                <span className="font-serif font-black tracking-tight text-base text-white uppercase">
                  Antsirabe <span className="text-amber-500">Connect</span>
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                La plateforme d'excellence dédiée à la promotion hôtelière et touristique de la célèbre Ville d'Eau. Connectez-vous aux établissements et guides certifiés du Vakinankaratra.
              </p>
              <div className="flex items-center gap-2 text-xs text-amber-500 font-bold tracking-wide">
                <span>🇲🇬 MADAGASCAR</span>
                <span className="text-slate-600">•</span>
                <span>VAKINANKARATRA</span>
              </div>
            </div>

            {/* Column 2: Discover */}
            <div className="space-y-3">
              <h4 className="text-xs font-black uppercase tracking-widest text-slate-100 flex items-center gap-1.5">
                <Compass size={13} className="text-amber-500" />
                <span>Exploration</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-400 font-light">
                <li>
                  <button onClick={() => setRole('tourist')} className="hover:text-amber-400 transition cursor-pointer text-left">
                    Hôtels et Hébergements
                  </button>
                </li>
                <li>
                  <button onClick={() => setRole('tourist')} className="hover:text-amber-400 transition cursor-pointer text-left">
                    Guides Professionnels
                  </button>
                </li>
                <li>
                  <button onClick={() => setRole('tourist')} className="hover:text-amber-400 transition cursor-pointer text-left">
                    Lacs sacrés (Tritriva, Andraikiba)
                  </button>
                </li>
                <li>
                  <button onClick={() => setRole('tourist')} className="hover:text-amber-400 transition cursor-pointer text-left">
                    Sources Thermales & Ranovisy
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Professional Hub */}
            <div className="space-y-3">
              <h4 className="text-xs font-black uppercase tracking-widest text-slate-100 flex items-center gap-1.5">
                <Shield size={13} className="text-amber-500" />
                <span>Professionnels</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-400 font-light">
                <li>
                  <button onClick={() => { setRole('hotelier'); }} className="hover:text-amber-400 transition cursor-pointer text-left">
                    Espace Gérant d'Hôtel
                  </button>
                </li>
                <li>
                  <button onClick={() => { setRole('guide'); }} className="hover:text-amber-400 transition cursor-pointer text-left">
                    Espace Guide Touristique
                  </button>
                </li>
                <li>
                  <button onClick={() => { setRole('admin'); }} className="hover:text-amber-400 transition cursor-pointer text-left">
                    Administration de la Ville
                  </button>
                </li>
                <li>
                  <button onClick={() => setAuthModalOpen(true)} className="hover:text-amber-400 transition cursor-pointer text-left">
                    S'enregistrer sur la Plateforme
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Contact & Info */}
            <div className="space-y-3">
              <h4 className="text-xs font-black uppercase tracking-widest text-slate-100 flex items-center gap-1.5">
                <Globe size={13} className="text-amber-500" />
                <span>Informations</span>
              </h4>
              <div className="space-y-2 text-xs text-slate-400 font-light leading-relaxed">
                <p>
                  📍 Gare d'Antsirabe, Avenue de l'Indépendance, Madagascar
                </p>
                <p>
                  📞 Assistance locale : +261 (0) 34 45 678 90
                </p>
                <div className="pt-2 border-t border-slate-900 space-y-1">
                  <span className="text-[10px] font-bold text-slate-300 block uppercase tracking-wide">Paiements Locaux Sécurisés</span>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="bg-slate-900 border border-slate-800 text-amber-500 px-1.5 py-0.5 rounded text-[9px] font-bold tracking-tight">Mvola</span>
                    <span className="bg-slate-900 border border-slate-800 text-orange-500 px-1.5 py-0.5 rounded text-[9px] font-bold tracking-tight">Orange Money</span>
                    <span className="bg-slate-900 border border-slate-800 text-rose-500 px-1.5 py-0.5 rounded text-[9px] font-bold tracking-tight">Airtel Money</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Middle decorative border */}
          <div className="my-8 border-t border-slate-900"></div>

          {/* Bottom metadata and copyrights */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-1.5">
              <span className="text-slate-300 font-bold uppercase tracking-widest text-[10px]">ANTISIRABE CONNECT</span>
              <span className="text-slate-700">•</span>
              <span className="text-[10px]">PORTAIL OFFICIEL DE LA VILLE D'EAU</span>
              <span className="text-slate-700">•</span>
              <span className="text-[9px] bg-slate-900 text-slate-400 px-1.5 py-0.5 rounded border border-slate-800 font-mono">MVP v1.0</span>
            </div>
            <div className="text-[10px] text-center md:text-right text-slate-500 font-light">
              &copy; {new Date().getFullYear()} Antsirabe Connect. Tous droits réservés. Conçu pour le développement touristique de Madagascar.
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
