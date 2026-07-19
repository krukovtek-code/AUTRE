/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Hotel, Room, Booking, Review, Blog, PointOfInterest, GuideProfile } from '../types';
import { BLOGS } from '../data/blogs';
import { LanguageCode, TRANSLATIONS } from '../data/translations';
import { 
  Search, Star, Heart, MessageSquare, ArrowLeftRight, Navigation, MapPin, 
  Wifi, HelpCircle, Sparkles, BookOpen, Send, Calendar, Check, AlertCircle, Share2,
  Trash2, User, Phone, CheckCircle, ChevronRight, Compass, Shield, X
} from 'lucide-react';

interface TouristSiteProps {
  hotels: Hotel[];
  rooms: Room[];
  bookings: Booking[];
  reviews: Review[];
  onAddReview: (review: Review) => void;
  onAddBooking: (booking: Booking) => void;
  favorites: string[];
  onToggleFavorite: (hotelId: string) => void;
  onTriggerBooking: (hotel: Hotel) => void;
  messages: any[];
  onSendMessage: (content: string, hotelId: string) => void;
  activeChatHotelId: string | null;
  setActiveChatHotelId: (id: string | null) => void;
  pois: PointOfInterest[];
  onLikePOI: (id: string) => void;
  userReferralCode: string;
  userReferralCredits: number;
  userReferredUsers: string[];
  guides?: GuideProfile[];
}

export default function TouristSite({
  hotels,
  rooms,
  bookings,
  reviews,
  onAddReview,
  onAddBooking,
  favorites,
  onToggleFavorite,
  onTriggerBooking,
  messages,
  onSendMessage,
  activeChatHotelId,
  setActiveChatHotelId,
  pois,
  onLikePOI,
  userReferralCode,
  userReferralCredits,
  userReferredUsers,
  guides = []
}: TouristSiteProps) {
  // Navigation / Views
  const [activeTab, setActiveTab] = useState<'discover' | 'favorites' | 'compare' | 'bookings' | 'blog'>('discover');
  const [lang, setLang] = useState<LanguageCode>('fr');
  const t = TRANSLATIONS[lang];
  const [selectedHotelId, setSelectedHotelId] = useState<string | null>(null);
  const [guideCategoryFilter, setGuideCategoryFilter] = useState<string>('all');

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [starsFilter, setStarsFilter] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(400000);
  const [amenitiesFilter, setAmenitiesFilter] = useState<string[]>([]);
  const [guestsCount, setGuestsCount] = useState<number>(2);

  // Comparison state (Max 3 hotels)
  const [comparedHotelIds, setComparedHotelIds] = useState<string[]>([]);

  // Selected Hotel state
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  // New review form
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');

  // Local messaging state
  const [chatMessageText, setChatMessageText] = useState('');

  // Sub-tabs inside Hotel details
  const [hotelSubTab, setHotelSubTab] = useState<'rooms' | 'blog' | 'reviews'>('rooms');

  // Sub-tabs in Blog/Guide view
  const [blogSubTab, setBlogSubTab] = useState<'articles' | 'guides'>('articles');

  // Sharing Modal state
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [shareTargetName, setShareTargetName] = useState('');
  const [shareTargetText, setShareTargetText] = useState('');

  // -----------------------------------------------------------------
  // Filter Logic
  // -----------------------------------------------------------------
  const filteredHotels = useMemo(() => {
    return hotels.filter(hotel => {
      // Name or address search
      const matchesSearch = hotel.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            hotel.address.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Stars filter
      const matchesStars = starsFilter === 0 ? true : hotel.stars === starsFilter;
      
      // Find lowest price room for this hotel
      const hotelRooms = rooms.filter(r => r.hotelId === hotel.id);
      const lowestPrice = hotelRooms.length > 0 ? Math.min(...hotelRooms.map(r => r.price)) : 80000;
      const matchesPrice = lowestPrice <= maxPrice;

      // Amenities filter
      const matchesAmenities = amenitiesFilter.every(amenity => hotel.services.includes(amenity));

      return matchesSearch && matchesStars && matchesPrice && matchesAmenities && hotel.status === 'approved';
    });
  }, [hotels, rooms, searchQuery, starsFilter, maxPrice, amenitiesFilter]);

  // Sorting: Promoted (Elite) hotels first, then by rating desc
  const sortedFilteredHotels = useMemo(() => {
    return [...filteredHotels].sort((a, b) => {
      if (a.isPromoted && !b.isPromoted) return -1;
      if (!a.isPromoted && b.isPromoted) return 1;
      return b.rating - a.rating;
    });
  }, [filteredHotels]);

  // Get selected hotel details
  const selectedHotel = useMemo(() => {
    return hotels.find(h => h.id === selectedHotelId) || null;
  }, [hotels, selectedHotelId]);

  const selectedHotelRooms = useMemo(() => {
    if (!selectedHotelId) return [];
    return rooms.filter(r => r.hotelId === selectedHotelId);
  }, [rooms, selectedHotelId]);

  const selectedHotelReviews = useMemo(() => {
    if (!selectedHotelId) return [];
    return reviews.filter(r => r.hotelId === selectedHotelId && r.status === 'approved');
  }, [reviews, selectedHotelId]);

  const relatedHotels = useMemo(() => {
    if (!selectedHotel) return [];
    return hotels
      .filter(h => h.id !== selectedHotel.id && h.status === 'approved')
      .slice(0, 3);
  }, [hotels, selectedHotel]);

  // Money Formatting
  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'MGA', maximumFractionDigits: 0 })
      .format(amount)
      .replace('MGA', 'Ar');
  };

  // Toggle favorite
  const handleToggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(id);
  };

  // Toggle comparison selection
  const handleToggleCompare = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (comparedHotelIds.includes(id)) {
      setComparedHotelIds(comparedHotelIds.filter(item => item !== id));
    } else {
      if (comparedHotelIds.length >= 3) {
        alert('Vous pouvez comparer jusqu’à 3 hôtels simultanément.');
        return;
      }
      setComparedHotelIds([...comparedHotelIds, id]);
    }
  };

  // Amenities toggle
  const handleToggleAmenity = (amenity: string) => {
    if (amenitiesFilter.includes(amenity)) {
      setAmenitiesFilter(amenitiesFilter.filter(a => a !== amenity));
    } else {
      setAmenitiesFilter([...amenitiesFilter, amenity]);
    }
  };

  // Submit review
  const handlePostReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedHotelId || !newReviewComment.trim()) return;

    const review: Review = {
      id: 'rev_' + Math.random().toString(36).substring(2, 9),
      userId: 'tourist_user',
      userName: 'Mialy Andrianina (Vous)',
      userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      hotelId: selectedHotelId,
      hotelName: selectedHotel?.name || '',
      rating: newReviewRating,
      comment: newReviewComment,
      date: new Date().toISOString().split('T')[0],
      status: 'approved'
    };

    onAddReview(review);
    setNewReviewComment('');
    setNewReviewRating(5);
    alert('Merci ! Votre avis a été publié et est visible immédiatement.');
  };

  // Send message
  const handleSendLocalMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeChatHotelId || !chatMessageText.trim()) return;
    onSendMessage(chatMessageText, activeChatHotelId);
    setChatMessageText('');
  };

  // Get active chat logs
  const activeChatMessages = useMemo(() => {
    if (!activeChatHotelId) return [];
    return messages.filter(m => m.chatId === `${activeChatHotelId}_tourist_user`);
  }, [messages, activeChatHotelId]);

  const activeChatHotelName = useMemo(() => {
    return hotels.find(h => h.id === activeChatHotelId)?.name || 'Hôtel Partenaire';
  }, [hotels, activeChatHotelId]);

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 flex flex-col font-sans">
      {/* Navbar Section */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-slate-100 z-30 shadow-sm transition">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
          
          {/* Logo */}
          <div 
            onClick={() => { setSelectedHotelId(null); setActiveTab('discover'); }} 
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="w-8 h-8 bg-amber-600 flex items-center justify-center font-bold text-white rounded-sm shadow-md">
              A
            </div>
            <span className="font-bold tracking-tight text-sm sm:text-base text-indigo-950 uppercase">
              Antsirabe <span className="text-amber-600">Connect</span>
            </span>
          </div>

          {/* Navigation tabs */}
          <nav className="hidden md:flex items-center gap-2">
            <button
              onClick={() => { setSelectedHotelId(null); setActiveTab('discover'); }}
              className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'discover' && !selectedHotelId
                  ? 'bg-amber-50 text-amber-800 font-black shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
              }`}
            >
              <Compass size={13} />
              {t.discoverTab}
            </button>
            <button
              onClick={() => { setSelectedHotelId(null); setActiveTab('favorites'); }}
              className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'favorites'
                  ? 'bg-amber-50 text-amber-800 font-black shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
              }`}
            >
              <Heart size={13} className={favorites.length > 0 ? 'fill-rose-500 text-rose-500 animate-pulse' : ''} />
              {t.favoritesTab}
              <span className="bg-slate-200 text-slate-800 text-[10px] font-bold px-1.5 py-0.5 rounded-full ml-0.5">
                {favorites.length}
              </span>
            </button>
            <button
              onClick={() => { setSelectedHotelId(null); setActiveTab('compare'); }}
              className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'compare'
                  ? 'bg-amber-50 text-amber-800 font-black shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
              }`}
            >
              <ArrowLeftRight size={13} />
              {t.compareTab}
              {comparedHotelIds.length > 0 && (
                <span className="bg-amber-200 text-amber-900 text-[10px] font-bold px-1.5 py-0.5 rounded-full ml-0.5">
                  {comparedHotelIds.length}
                </span>
              )}
            </button>
            <button
              onClick={() => { setSelectedHotelId(null); setActiveTab('bookings'); }}
              className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'bookings'
                  ? 'bg-amber-50 text-amber-800 font-black shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
              }`}
            >
              <Calendar size={13} />
              {t.bookingsTab}
              {bookings.length > 0 && (
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-1.5 py-0.5 rounded-full ml-0.5 animate-bounce">
                  {bookings.length}
                </span>
              )}
            </button>
            <button
              onClick={() => { setSelectedHotelId(null); setActiveTab('blog'); }}
              className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'blog'
                  ? 'bg-amber-50 text-amber-800 font-black shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
              }`}
            >
              <BookOpen size={13} />
              {t.blogTab}
            </button>
          </nav>

          {/* Right Area: Language Switcher + User Profile */}
          <div className="flex items-center gap-2">
            {/* Language Switcher pill layout */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-sm border border-slate-200">
              {(['mg', 'fr', 'en', 'it'] as LanguageCode[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-1.5 py-0.5 rounded-sm text-[10px] font-black uppercase tracking-tight transition-all cursor-pointer ${
                    lang === l
                      ? 'bg-amber-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-slate-200'
                  }`}
                  title={l === 'mg' ? 'Malagasy' : l === 'fr' ? 'Français' : l === 'en' ? 'English' : 'Italiano'}
                >
                  {l === 'mg' ? '🇲🇬' : l === 'fr' ? '🇫🇷' : l === 'en' ? '🇬🇧' : '🇮🇹'}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <div className="text-right hidden sm:block">
                <span className="text-xs font-bold text-slate-800 uppercase tracking-wide block">Mialy Andrianina</span>
                <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider">
                  {lang === 'mg' ? 'Mpizahatany nankatoavina' : lang === 'it' ? 'Turista certificata' : lang === 'en' ? 'Certified Traveler' : 'Voyageuse certifiée'}
                </span>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" 
                alt="Mialy avatar" 
                className="w-9 h-9 rounded-full object-cover border-2 border-white shadow-sm"
              />
            </div>
          </div>
        </div>

        {/* Mobile menu rail */}
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-slate-100 flex justify-around py-2.5 px-4 text-[10px] font-bold text-slate-500 shadow-lg fixed bottom-0 left-0 right-0 z-40">
          <button 
            onClick={() => { setSelectedHotelId(null); setActiveTab('discover'); }}
            className={`flex flex-col items-center gap-1 transition-all duration-200 cursor-pointer ${activeTab === 'discover' && !selectedHotelId ? 'text-amber-600 scale-105 font-black' : 'hover:text-slate-900'}`}
          >
            <Compass size={16} />
            <span>{t.discoverTab}</span>
          </button>
          <button 
            onClick={() => { setSelectedHotelId(null); setActiveTab('favorites'); }}
            className={`flex flex-col items-center gap-1 transition-all duration-200 cursor-pointer relative ${activeTab === 'favorites' ? 'text-amber-600 scale-105 font-black' : 'hover:text-slate-900'}`}
          >
            <Heart size={16} className={favorites.length > 0 ? 'fill-rose-500 text-rose-500 animate-pulse' : ''} />
            <span>{t.favoritesTab}</span>
            {favorites.length > 0 && (
              <span className="absolute -top-1 -right-1.5 bg-rose-500 text-white text-[8px] px-1 rounded-full font-black">
                {favorites.length}
              </span>
            )}
          </button>
          <button 
            onClick={() => { setSelectedHotelId(null); setActiveTab('compare'); }}
            className={`flex flex-col items-center gap-1 transition-all duration-200 cursor-pointer relative ${activeTab === 'compare' ? 'text-amber-600 scale-105 font-black' : 'hover:text-slate-900'}`}
          >
            <ArrowLeftRight size={16} />
            <span>{t.compareTab}</span>
            {comparedHotelIds.length > 0 && (
              <span className="absolute -top-1 -right-1.5 bg-amber-500 text-slate-950 text-[8px] px-1 rounded-full font-black">
                {comparedHotelIds.length}
              </span>
            )}
          </button>
          <button 
            onClick={() => { setSelectedHotelId(null); setActiveTab('bookings'); }}
            className={`flex flex-col items-center gap-1 transition-all duration-200 cursor-pointer relative ${activeTab === 'bookings' ? 'text-amber-600 scale-105 font-black' : 'hover:text-slate-900'}`}
          >
            <Calendar size={16} />
            <span>Voyages</span>
            {bookings.length > 0 && (
              <span className="absolute -top-1 -right-1.5 bg-emerald-500 text-white text-[8px] px-1 rounded-full font-black animate-bounce">
                {bookings.length}
              </span>
            )}
          </button>
          <button 
            onClick={() => { setSelectedHotelId(null); setActiveTab('blog'); }}
            className={`flex flex-col items-center gap-1 transition-all duration-200 cursor-pointer ${activeTab === 'blog' ? 'text-amber-600 scale-105 font-black' : 'hover:text-slate-900'}`}
          >
            <BookOpen size={16} />
            <span>{t.blogTab}</span>
          </button>
        </div>
      </header>

      {/* Main Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 w-full">
        {selectedHotelId ? (
          // =================================================================
          // DETAIL VIEW: HOTEL PROFILE (MODULE 2)
          // =================================================================
          <div className="space-y-6">
            <button 
              onClick={() => setSelectedHotelId(null)}
              className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-950 font-bold transition"
            >
              ← Retourner à la recherche d’hôtels
            </button>

            {selectedHotel && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Left Columns (Hotel Details + Rooms + Reviews) */}
                <div className="lg:col-span-2 space-y-6">
                  
                  {/* Photo Gallery Carrousel */}
                  <div className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm relative group h-64 sm:h-96">
                    <img 
                      src={selectedHotel.photos[activePhotoIndex] || selectedHotel.photos[0]} 
                      alt={selectedHotel.name}
                      className="w-full h-full object-cover transition-all duration-500"
                    />

                    {/* Promoted badge */}
                    {selectedHotel.isPromoted && (
                      <span className="absolute top-4 left-4 bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 px-3 py-1 text-[10px] font-bold rounded-full flex items-center gap-1.5 shadow-md">
                        <Sparkles size={11} />
                        PARTENAIRE ÉLITE RECOMMANDÉ
                      </span>
                    )}

                    {/* Hearts favorite toggle */}
                    <button
                      onClick={(e) => handleToggleFavorite(selectedHotel.id, e)}
                      className="absolute top-4 right-4 bg-white/95 text-slate-800 p-2 rounded-full hover:scale-110 transition shadow-md"
                    >
                      <Heart 
                        size={18} 
                        className={favorites.includes(selectedHotel.id) ? 'fill-rose-500 text-rose-500' : 'text-slate-400'} 
                      />
                    </button>

                    {/* Image thumbnails dots */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 bg-slate-900/60 p-1.5 rounded-full backdrop-blur-sm">
                      {selectedHotel.photos.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActivePhotoIndex(idx)}
                          className={`w-2 h-2 rounded-full transition-all ${activePhotoIndex === idx ? 'bg-amber-500 w-4' : 'bg-white/50'}`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Title & Basic Info */}
                  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-1 text-amber-500 mb-1">
                          {[...Array(selectedHotel.stars)].map((_, i) => (
                            <Star key={i} size={15} className="fill-amber-500" />
                          ))}
                        </div>
                        <h2 className="text-2xl font-serif font-black text-slate-900">{selectedHotel.name}</h2>
                        
                        <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                          <MapPin size={14} className="text-amber-500" />
                          {selectedHotel.address}
                        </p>
                      </div>

                      <div className="bg-amber-50/50 border border-amber-100 p-3 rounded-xl text-center min-w-[80px]">
                        <span className="text-xl font-serif font-black text-slate-900 block leading-none">{selectedHotel.rating.toFixed(1)}</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1 block">NOTE CLIENT</span>
                        <span className="text-[9px] text-slate-400 block mt-0.5">{selectedHotel.reviewsCount} avis vérifiés</span>
                      </div>
                    </div>

                    <p className="text-slate-600 text-sm leading-relaxed">{selectedHotel.description}</p>
                    {selectedHotel.extendedDescription && (
                      <p className="text-slate-600 text-sm leading-relaxed border-t border-slate-50 pt-3">{selectedHotel.extendedDescription}</p>
                    )}

                    {/* Services Grid */}
                    <div className="pt-4 border-t border-slate-100">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">SERVICES & COMMODITÉS</span>
                      <div className="flex flex-wrap gap-2">
                        {selectedHotel.services.map(service => (
                          <span 
                            key={service} 
                            className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5"
                          >
                            <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
                            {service.replace('_', ' ').toUpperCase()}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* GPS position simulation */}
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center justify-between text-xs font-mono text-slate-600">
                      <div className="flex items-center gap-1.5">
                        <Navigation size={13} className="text-amber-500" />
                        <span>GPS : {selectedHotel.gps.formatted}</span>
                      </div>
                      <span className="text-[10px] bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded font-bold">Vérifié par la plateforme</span>
                    </div>
                  </div>

                  {/* Sub-tabs inside Hotel details */}
                  <div className="flex border-b border-slate-200 gap-4 text-xs font-bold uppercase tracking-wider mb-2">
                    <button
                      onClick={() => setHotelSubTab('rooms')}
                      className={`pb-2 border-b-2 transition ${hotelSubTab === 'rooms' ? 'border-amber-500 text-slate-900 font-extrabold' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
                    >
                      Chambres ({selectedHotelRooms.length})
                    </button>
                    <button
                      onClick={() => setHotelSubTab('blog')}
                      className={`pb-2 border-b-2 transition ${hotelSubTab === 'blog' ? 'border-amber-500 text-slate-900 font-extrabold' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
                    >
                      Actualités & Blog ({selectedHotel.blogs?.length || 0})
                    </button>
                    <button
                      onClick={() => setHotelSubTab('reviews')}
                      className={`pb-2 border-b-2 transition ${hotelSubTab === 'reviews' ? 'border-amber-500 text-slate-900 font-extrabold' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
                    >
                      Avis ({selectedHotelReviews.length})
                    </button>
                  </div>

                  {/* Room inventory management */}
                  {hotelSubTab === 'rooms' && (
                    <div className="space-y-3">
                      <h3 className="text-lg font-serif font-bold text-slate-900">Chambres disponibles</h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {selectedHotelRooms.map(room => (
                          <div key={room.id} className="bg-white rounded-xl overflow-hidden border border-slate-100 shadow-sm flex flex-col justify-between">
                            <img src={room.photos[0]} alt={room.type} className="w-full h-32 object-cover" />
                            <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                              <div>
                                <span className="font-semibold text-sm text-slate-800 block">{room.type}</span>
                                <p className="text-xs text-slate-500 mt-1">{room.description}</p>
                                <div className="mt-2 flex items-center gap-1.5 text-[10px] bg-slate-50 px-2 py-1 rounded w-max text-slate-600">
                                  <User size={11} />
                                  <span>Capacité : Max {room.capacity} pers.</span>
                                </div>
                              </div>

                              <div className="border-t border-slate-50 pt-3 flex items-center justify-between">
                                <div>
                                  <span className="font-bold text-lg text-amber-600 block">{formatMoney(room.price)}</span>
                                  <span className="text-[9px] text-slate-400 uppercase tracking-widest block font-bold">par nuit</span>
                                </div>
                                <button
                                  onClick={() => onTriggerBooking(selectedHotel)}
                                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-3 py-1.5 rounded-lg text-xs transition"
                                >
                                  Réserver
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Hotel custom blog section */}
                  {hotelSubTab === 'blog' && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-serif font-bold text-slate-900">Actualités & Annonces de l'Hôtel</h3>
                      {!selectedHotel.blogs || selectedHotel.blogs.length === 0 ? (
                        <p className="text-xs text-slate-400 italic py-8 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
                          Aucun article ou événement publié pour le moment par cet établissement.
                        </p>
                      ) : (
                        <div className="space-y-4">
                          {selectedHotel.blogs.map(post => (
                            <div key={post.id} className="bg-white rounded-xl overflow-hidden border border-slate-150 shadow-xs flex flex-col sm:flex-row">
                              <img src={post.photo} alt={post.title} className="w-full sm:w-44 h-32 object-cover shrink-0" />
                              <div className="p-4 flex-1 flex flex-col justify-between">
                                <div className="space-y-1">
                                  <div className="flex items-center justify-between text-[9px] font-mono font-bold text-slate-400">
                                    <span>COMMUNICATION OFFICIELLE</span>
                                    <span>{post.createdAt}</span>
                                  </div>
                                  <h4 className="font-bold text-slate-900 text-xs uppercase leading-snug">{post.title}</h4>
                                  <p className="text-slate-600 text-xs leading-relaxed font-light line-clamp-2">{post.content}</p>
                                </div>
                                <div className="pt-2 flex justify-end">
                                  <button
                                    onClick={() => {
                                      setShareTargetName(post.title);
                                      setShareTargetText(`Découvrez l'actualité de l'hôtel ${selectedHotel.name} : ${post.title}`);
                                      setShareModalOpen(true);
                                    }}
                                    className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-indigo-600 hover:text-indigo-800"
                                  >
                                    <Share2 size={11} />
                                    Partager sur les réseaux
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Review section */}
                  {hotelSubTab === 'reviews' && (
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                      <h3 className="text-lg font-serif font-bold text-slate-900">Avis clients</h3>
                      
                      {/* Add Review Form */}
                      <form onSubmit={handlePostReview} className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
                        <span className="text-xs font-bold text-slate-700 block">Laisser un avis d’expérience</span>
                        
                        <div className="flex gap-2 items-center">
                          <span className="text-xs text-slate-500">Note :</span>
                          <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map(star => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => setNewReviewRating(star)}
                                className="text-amber-500 hover:scale-110 transition"
                              >
                                <Star size={18} className={newReviewRating >= star ? 'fill-amber-500' : 'text-slate-300'} />
                              </button>
                            ))}
                          </div>
                        </div>

                        <textarea
                          value={newReviewComment}
                          onChange={(e) => setNewReviewComment(e.target.value)}
                          required
                          placeholder="Racontez votre séjour à Antsirabe, l’accueil, le climat, le confort des chambres..."
                          className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:border-amber-500 h-20"
                        />

                        <button
                          type="submit"
                          className="px-4 py-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-lg text-xs transition block ml-auto"
                        >
                          Publier l’avis
                        </button>
                      </form>

                      {/* Existing Reviews List */}
                      <div className="space-y-3 pt-2">
                        {selectedHotelReviews.length === 0 ? (
                          <p className="text-xs text-slate-400 italic text-center py-4">Aucun avis rédigé pour le moment. Soyez le premier !</p>
                        ) : (
                          selectedHotelReviews.map(review => (
                            <div key={review.id} className="border-b border-slate-50 pb-3 last:border-none">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <img src={review.userAvatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=50&q=80'} alt="User" className="w-8 h-8 rounded-full object-cover" />
                                  <div>
                                    <span className="text-xs font-bold text-slate-800 block">{review.userName}</span>
                                    <span className="text-[9px] text-slate-400">{review.date}</span>
                                  </div>
                                </div>

                                <div className="flex gap-0.5 text-amber-500">
                                  {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} size={11} className="fill-amber-500" />
                                  ))}
                                </div>
                              </div>
                              <p className="text-xs text-slate-600 mt-2 leading-relaxed italic">"{review.comment}"</p>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}

                </div>

                {/* Right Column: Hotel Contacts + Interactive Quick Actions */}
                <div className="space-y-6">
                  
                  {/* Quick Booking Box */}
                  <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white p-6 rounded-2xl shadow-xl space-y-4 border border-slate-800">
                    <div>
                      <span className="text-[9px] font-mono tracking-widest text-amber-400 font-bold block uppercase">Hébergement certifié</span>
                      <h4 className="text-lg font-serif font-bold text-white mt-1">Meilleur tarif garanti</h4>
                    </div>

                    <div className="space-y-1">
                      <span className="text-xs text-slate-400">À partir de :</span>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-2xl font-black text-amber-400">
                          {selectedHotelRooms.length > 0 ? formatMoney(Math.min(...selectedHotelRooms.map(r => r.price))) : '75 000 Ar'}
                        </span>
                        <span className="text-xs text-slate-400">/ nuit</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed">
                      Profitez du climat rafraîchissant d’Antsirabe avec des services exclusifs et une sécurité garantie par notre charte hôtelière locale.
                    </p>

                    <button
                      onClick={() => onTriggerBooking(selectedHotel)}
                      className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-xs transition shadow-md flex items-center justify-center gap-1"
                    >
                      Planifier ma réservation
                    </button>

                    <button
                      onClick={() => {
                        setActiveChatHotelId(selectedHotel.id);
                        setActiveTab('discover'); // message overlay handles view
                      }}
                      className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-xl text-xs transition flex items-center justify-center gap-2"
                    >
                      <MessageSquare size={13} className="text-amber-500" />
                      Discuter en direct (Chat)
                    </button>
                  </div>

                  {/* Suggestions block (Related hotels) */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Hôtels similaires recommandés</span>
                    
                    <div className="space-y-3">
                      {relatedHotels.map(h => (
                        <div 
                          key={h.id} 
                          onClick={() => { setSelectedHotelId(h.id); setActivePhotoIndex(0); }}
                          className="flex gap-2.5 cursor-pointer hover:bg-slate-50 p-1.5 rounded-lg transition"
                        >
                          <img src={h.photos[0]} alt={h.name} className="w-12 h-12 rounded-lg object-cover" />
                          <div>
                            <span className="text-xs font-bold text-slate-900 block truncate max-w-[150px]">{h.name}</span>
                            <div className="flex gap-0.5 text-amber-500 mt-0.5">
                              {[...Array(h.stars)].map((_, i) => (
                                <Star key={i} size={9} className="fill-amber-500" />
                              ))}
                            </div>
                            <span className="text-[10px] text-slate-500">{h.address.split(',')[0]}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            )}
          </div>
        ) : (
          // =================================================================
          // OTHER MAIN TABS
          // =================================================================
          <div>
            {/* 1. DISCOVER TAB (Module 1 Home + Search Engine) */}
            {activeTab === 'discover' && (
              <div className="space-y-6">
                
                {/* Hero Banner with local welcome */}
                <div className="bg-gradient-to-br from-amber-900 via-stone-900 to-amber-950 rounded-sm p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-amber-800/40 relative overflow-hidden shrink-0">
                  {/* Geometric Abstract Background Decor (Lamba geometry) */}
                  <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">
                    <div className="absolute top-0 left-0 w-96 h-96 border-[40px] border-amber-500 -translate-x-1/2 -translate-y-1/2 rotate-45"></div>
                    <div className="absolute bottom-0 right-0 w-64 h-64 border-[3px] border-amber-300 translate-x-1/4 translate-y-1/4 rotate-12"></div>
                    <div className="absolute top-1/2 left-1/3 w-32 h-32 border border-white/20 rounded-full"></div>
                  </div>

                  <div className="space-y-4 max-w-2xl text-center md:text-left z-10">
                    <span className="text-[10px] font-black uppercase tracking-widest bg-amber-950/80 text-amber-300 px-3 py-1.5 rounded-sm border border-amber-700/60 inline-block">
                      🇲🇬 {t.slogan}
                    </span>
                    <h1 className="text-3xl sm:text-4xl font-serif font-black tracking-tight leading-tight uppercase text-white">
                      {t.welcome}
                    </h1>
                    <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed font-light">
                      {t.subtitle}
                    </p>
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-2">
                      <span className="bg-white/10 px-2 py-1 rounded-sm text-[10px] font-bold text-amber-200">🛎️ {lang === 'mg' ? 'Fiarovana antoka' : 'Sécurisé'}</span>
                      <span className="bg-white/10 px-2 py-1 rounded-sm text-[10px] font-bold text-amber-200">🤝 {lang === 'mg' ? 'Fihavanana mavitrika' : 'Fihavanana'}</span>
                      <span className="bg-white/10 px-2 py-1 rounded-sm text-[10px] font-bold text-amber-200">🚲 {lang === 'mg' ? 'Pousse-Pousse fizahan-tany' : 'Pousse-Pousse'}</span>
                      <span className="bg-white/10 px-2 py-1 rounded-sm text-[10px] font-bold text-amber-200">🌋 {lang === 'mg' ? 'Laharano Ranovisy' : 'Ranovisy Gasy'}</span>
                    </div>
                  </div>
                  <div className="hidden lg:block w-48 h-48 bg-white/15 rounded-sm overflow-hidden backdrop-blur-md border border-white/20 p-1.5 transform rotate-3 shadow-md z-10 transition hover:rotate-0 duration-300 shrink-0">
                    <img 
                      src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=300&q=80" 
                      alt="Antsirabe landscape preview" 
                      className="w-full h-full object-cover rounded-sm"
                    />
                  </div>
                </div>

                {/* Vakinankaratra Heritage Insights Section */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Rickshaws info */}
                  <div className="bg-amber-50/60 border border-amber-100 p-4 rounded-sm flex flex-col justify-between space-y-2 shadow-xs">
                    <div>
                      <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-800 text-sm font-bold mb-2">🚲</div>
                      <h4 className="font-serif font-bold text-slate-900 text-sm">{t.rickshawFactTitle}</h4>
                      <p className="text-[11px] text-slate-600 leading-relaxed font-light">{t.rickshawFactDesc}</p>
                    </div>
                  </div>

                  {/* Thermal waters */}
                  <div className="bg-blue-50/40 border border-blue-100 p-4 rounded-sm flex flex-col justify-between space-y-2 shadow-xs">
                    <div>
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 text-sm font-bold mb-2">💧</div>
                      <h4 className="font-serif font-bold text-slate-900 text-sm">{t.thermalFactTitle}</h4>
                      <p className="text-[11px] text-slate-600 leading-relaxed font-light">{t.thermalFactDesc}</p>
                    </div>
                  </div>

                  {/* Tritriva lake */}
                  <div className="bg-emerald-50/40 border border-emerald-100 p-4 rounded-sm flex flex-col justify-between space-y-2 shadow-xs">
                    <div>
                      <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800 text-sm font-bold mb-2">🌋</div>
                      <h4 className="font-serif font-bold text-slate-900 text-sm">{t.tritrivaFactTitle}</h4>
                      <p className="text-[11px] text-slate-600 leading-relaxed font-light">{t.tritrivaFactDesc}</p>
                    </div>
                  </div>

                  {/* Fihavanana and Horn arts */}
                  <div className="bg-stone-50 border border-stone-200 p-4 rounded-sm flex flex-col justify-between space-y-2 shadow-xs">
                    <div>
                      <div className="w-8 h-8 rounded-full bg-stone-200 flex items-center justify-center text-stone-800 text-sm font-bold mb-2">🤝</div>
                      <h4 className="font-serif font-bold text-slate-900 text-sm">{t.fihavananaTitle}</h4>
                      <p className="text-[11px] text-slate-600 leading-relaxed font-light">{t.fihavananaDesc}</p>
                    </div>
                  </div>
                </div>

                {/* Advanced Search Engine Bar (Module 1 Search) */}
                <div className="bg-white p-6 rounded-sm border border-slate-200 shadow-sm space-y-4">
                  <div className="flex items-center gap-1.5 text-slate-900 font-bold uppercase tracking-wider text-xs mb-1">
                    <Search className="text-amber-600" size={15} />
                    <span>{lang === 'mg' ? 'Sivana sy Fikarohana mandroso' : lang === 'it' ? 'Ricerca Avanzata' : lang === 'en' ? 'Advanced Multi-Criteria Search' : 'Recherche multicritère avancée'}</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {/* Destination input */}
                    <div>
                      <label className="block text-[9px] uppercase tracking-widest font-extrabold text-slate-500 mb-1">
                        {lang === 'mg' ? 'Anarana na adiresy' : lang === 'it' ? 'Nome o indirizzo' : lang === 'en' ? 'Name or address' : 'Nom ou adresse'}
                      </label>
                      <input 
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={t.searchPlaceholder}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-sm text-xs text-slate-800 outline-none focus:border-amber-600 focus:bg-white transition"
                      />
                    </div>

                    {/* Stars Filter */}
                    <div>
                      <label className="block text-[9px] uppercase tracking-widest font-extrabold text-slate-500 mb-1">{t.filterStars}</label>
                      <select
                        value={starsFilter}
                        onChange={(e) => setStarsFilter(Number(e.target.value))}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-sm text-xs text-slate-800 outline-none focus:border-amber-600 focus:bg-white cursor-pointer transition"
                      >
                        <option value={0}>{lang === 'mg' ? 'Sokajy rehetra' : lang === 'it' ? 'Tutte le categorie' : lang === 'en' ? 'All categories' : 'Toutes les catégories'}</option>
                        <option value={1}>1 {lang === 'mg' ? 'Kintana' : 'Étoile'}</option>
                        <option value={2}>2 {lang === 'mg' ? 'Kintana' : 'Étoiles'}</option>
                        <option value={3}>3 {lang === 'mg' ? 'Kintana' : 'Étoiles'}</option>
                        <option value={4}>4 {lang === 'mg' ? 'Kintana' : 'Étoiles'}</option>
                      </select>
                    </div>

                    {/* Max Price Filter */}
                    <div>
                      <label className="block text-[9px] uppercase tracking-widest font-extrabold text-slate-500 mb-1">{t.maxPrice} : {formatMoney(maxPrice)}</label>
                      <div className="pt-2">
                        <input 
                          type="range"
                          min={50000}
                          max={400000}
                          step={10000}
                          value={maxPrice}
                          onChange={(e) => setMaxPrice(Number(e.target.value))}
                          className="w-full accent-amber-600 h-1 bg-slate-200 rounded-sm appearance-none cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* Guests count */}
                    <div>
                      <label className="block text-[9px] uppercase tracking-widest font-extrabold text-slate-500 mb-1">{t.guests}</label>
                      <select
                        value={guestsCount}
                        onChange={(e) => setGuestsCount(Number(e.target.value))}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-sm text-xs text-slate-800 outline-none focus:border-amber-600 focus:bg-white cursor-pointer transition"
                      >
                        {[1, 2, 3, 4, 5, 6].map(n => (
                          <option key={n} value={n}>
                            {n} {n > 1 
                              ? (lang === 'mg' ? 'mpivahiny' : lang === 'it' ? 'viaggiatori' : lang === 'en' ? 'travelers' : 'voyageurs') 
                              : (lang === 'mg' ? 'mpivahiny' : lang === 'it' ? 'viaggiatore' : lang === 'en' ? 'traveler' : 'voyageur')}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Amenities checkboxes */}
                  <div className="pt-3.5 border-t border-slate-100 flex flex-wrap items-center gap-2">
                    <span className="text-[9px] uppercase tracking-widest font-extrabold text-slate-400 mr-2">{t.servicesFilter} :</span>
                    
                    {['wifi', 'parking', 'restaurant', 'piscine', 'spa', 'cheminee'].map(service => (
                      <button
                        key={service}
                        type="button"
                        onClick={() => handleToggleAmenity(service)}
                        className={`px-3 py-1.5 rounded-sm text-[10px] font-bold tracking-wider transition cursor-pointer ${
                          amenitiesFilter.includes(service)
                            ? 'bg-amber-600 text-white font-extrabold shadow-sm'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {service === 'cheminee' ? (lang === 'mg' ? 'CHEMINÉE / MAFANA' : 'CHEMINÉE') : service.replace('_', ' ').toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Hotels List Header with count */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="text-xl font-serif font-black text-slate-900 flex items-center gap-1.5">
                    <Sparkles className="text-amber-500" size={18} />
                    {t.allHotelsTitle} ({sortedFilteredHotels.length})
                  </h3>
                  <span className="text-xs text-slate-500 italic">
                    {lang === 'mg' ? 'Fandaminana araka ny fankasitrahana' : lang === 'it' ? 'Ordinati per raccomandazione e valutazione' : lang === 'en' ? 'Sorted by recommendation & rating' : 'Trié par recommandation & note'}
                  </span>
                </div>

                {/* Empty State */}
                {sortedFilteredHotels.length === 0 && (
                  <div className="bg-white p-10 text-center rounded-sm border border-slate-100 shadow-sm max-w-md mx-auto space-y-3">
                    <AlertCircle size={40} className="text-amber-500 mx-auto" />
                    <h4 className="text-base font-bold text-slate-800">
                      {lang === 'mg' ? 'Tsy misy trano fandraisam-bahiny mifanaraka amin\'izany' : lang === 'it' ? 'Nessun hotel corrisponde ai filtri' : lang === 'en' ? 'No hotels match your filters' : 'Aucun hôtel ne correspond'}
                    </h4>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {lang === 'mg' ? 'Andramo ovaina ny fepetra momba ny vidiny na ny kintana na ny fitaovana ilaina.' : lang === 'it' ? 'Prova ad ampliare i filtri di prezzo, a cambiare le stelle o a rimuovere servizi.' : lang === 'en' ? 'Try widening your budget, changing star ratings, or selecting fewer amenities.' : 'Essayez d’élargir vos filtres de prix, de modifier la classification par étoiles ou d\'activer moins d’équipements.'}
                    </p>
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setStarsFilter(0);
                        setMaxPrice(400000);
                        setAmenitiesFilter([]);
                      }}
                      className="px-4 py-1.5 bg-slate-100 hover:bg-slate-200 text-xs font-bold rounded-sm transition cursor-pointer"
                    >
                      {lang === 'mg' ? 'Haverina amin\'ny laoniny' : lang === 'it' ? 'Ripristina i filtri' : lang === 'en' ? 'Reset all filters' : 'Réinitialiser les filtres'}
                    </button>
                  </div>
                )}

                {/* Hotels Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {sortedFilteredHotels.map(hotel => {
                    const hotelRooms = rooms.filter(r => r.hotelId === hotel.id);
                    const lowestPrice = hotelRooms.length > 0 ? Math.min(...hotelRooms.map(r => r.price)) : 80000;

                    return (
                      <div 
                        key={hotel.id}
                        onClick={() => { setSelectedHotelId(hotel.id); setActivePhotoIndex(0); }}
                        className={`bg-white rounded-sm overflow-hidden border transition-all duration-300 hover:shadow-md cursor-pointer flex flex-col justify-between ${
                          hotel.isPromoted ? 'border-indigo-600 border-2 relative' : 'border-slate-200'
                        }`}
                      >
                        {/* Hotel Image Card */}
                        <div className="relative h-48">
                          <img src={hotel.photos[0]} alt={hotel.name} className="w-full h-full object-cover" />
                          
                          {/* Heart Icon toggle */}
                          <button
                            onClick={(e) => handleToggleFavorite(hotel.id, e)}
                            className="absolute top-3 right-3 bg-white/95 text-slate-800 p-1.5 rounded-sm hover:scale-110 transition shadow-sm"
                          >
                            <Heart 
                              size={15} 
                              className={favorites.includes(hotel.id) ? 'fill-rose-500 text-rose-500' : 'text-slate-400'} 
                            />
                          </button>

                          {/* Comparison Checkbox */}
                          <button
                            onClick={(e) => handleToggleCompare(hotel.id, e)}
                            className={`absolute bottom-3 left-3 px-2 py-1 rounded-sm text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-sm transition ${
                              comparedHotelIds.includes(hotel.id)
                                ? 'bg-indigo-600 text-white font-extrabold'
                                : 'bg-slate-900/80 text-white hover:bg-slate-900'
                            }`}
                          >
                            <ArrowLeftRight size={11} />
                            {comparedHotelIds.includes(hotel.id) ? 'Sélectionné' : 'Comparer'}
                          </button>

                          {/* Promoted badge */}
                          {hotel.isPromoted && (
                            <span className="absolute top-3 left-3 bg-amber-400 text-slate-950 px-2.5 py-1 text-[9px] font-black tracking-widest uppercase rounded-sm shadow-sm flex items-center gap-1">
                              <Sparkles size={9} />
                              ÉLITE PARTENAIRE
                            </span>
                          )}
                        </div>

                        {/* Hotel Card Contents */}
                        <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                          <div className="space-y-1">
                            {/* Stars & Rating Row */}
                            <div className="flex items-center justify-between">
                              <div className="flex text-amber-500">
                                {[...Array(hotel.stars)].map((_, i) => (
                                  <Star key={i} size={11} className="fill-amber-500" />
                                ))}
                              </div>

                              <div className="flex items-center gap-1">
                                <span className="text-[10px] font-extrabold text-slate-800 font-mono bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded-sm uppercase tracking-wider">
                                  {hotel.rating.toFixed(1)} / 5
                                </span>
                              </div>
                            </div>

                            {/* Hotel Name */}
                            <h4 className="font-sans font-bold text-slate-900 text-sm tracking-tight uppercase leading-snug line-clamp-1">{hotel.name}</h4>
                            
                            {/* Short Address */}
                            <p className="text-[11px] text-slate-500 flex items-center gap-1">
                              <MapPin size={11} className="text-indigo-600" />
                              {hotel.address.split(',')[0]}
                            </p>

                            {/* Small amenities snippet */}
                            <div className="flex gap-1 flex-wrap pt-2">
                              {hotel.services.slice(0, 3).map(serv => (
                                <span key={serv} className="text-[8px] font-extrabold uppercase tracking-wider bg-slate-50 text-slate-500 px-1.5 py-0.5 rounded-sm border border-slate-200">
                                  {serv.replace('_', ' ')}
                                </span>
                              ))}
                              {hotel.services.length > 3 && (
                                <span className="text-[8px] font-extrabold text-slate-400">+{hotel.services.length - 3}</span>
                              )}
                            </div>
                          </div>

                          {/* Price & Book Row */}
                          <div className="border-t border-slate-100 pt-3 flex items-center justify-between">
                            <div>
                              <span className="text-[9px] text-slate-400 block font-bold uppercase tracking-wider">À partir de :</span>
                              <span className="font-bold text-indigo-600 text-sm block font-mono">{formatMoney(lowestPrice)}</span>
                            </div>
                            <button
                              onClick={(e) => { e.stopPropagation(); onTriggerBooking(hotel); }}
                              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase tracking-widest px-3 py-1.5 rounded-sm text-[10px] transition"
                            >
                              Réserver
                            </button>
                          </div>
                        </div>

                      </div>
                    );
                  })}
                </div>

                {/* Popular places block */}
                <div className="bg-slate-100/50 rounded-2xl p-6 border border-slate-200/50 mt-10">
                  <h3 className="text-lg font-serif font-bold text-slate-900 mb-4 flex items-center gap-1.5">
                    <Compass size={18} className="text-amber-600" />
                    À ne pas manquer près de nos hôtels :
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div className="bg-white p-4 rounded-xl border border-slate-200/40 shadow-sm space-y-1">
                      <strong className="text-slate-800 font-serif block">1. Les bains de Ranomaimbo</strong>
                      <p className="text-slate-500">Un complexe de soins thermaux et de bains de vapeur d’eau volcanique de premier ordre en ville.</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-slate-200/40 shadow-sm space-y-1">
                      <strong className="text-slate-800 font-serif block">2. Le Lac Tritriva volcanique</strong>
                      <p className="text-slate-500">Une randonnée magique sur les falaises de pin ceignant un lac sacré d’une profondeur vertigineuse.</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-slate-200/40 shadow-sm space-y-1">
                      <strong className="text-slate-800 font-serif block">3. Ateliers de Corne de Zébu</strong>
                      <p className="text-slate-500">Regardez les sculpteurs locaux tailler de délicats couverts ou objets de parure d’une beauté ancestrale.</p>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* 2. FAVORITES TAB (Module 3) */}
            {activeTab === 'favorites' && (
              <div className="space-y-6">
                <h3 className="text-2xl font-serif font-black text-slate-900">Vos hôtels favoris</h3>
                
                {favorites.length === 0 ? (
                  <div className="bg-white p-10 text-center rounded-2xl border border-slate-100 shadow-sm max-w-md mx-auto space-y-3">
                    <Heart size={32} className="text-slate-300 mx-auto" />
                    <h4 className="text-sm font-bold text-slate-800">Aucun coup de cœur pour l’instant</h4>
                    <p className="text-xs text-slate-500">
                      Parcourez la liste d’hôtels sur notre site public et cliquez sur l’icône de cœur pour ajouter vos futurs hébergements.
                    </p>
                    <button
                      onClick={() => setActiveTab('discover')}
                      className="px-4 py-1.5 bg-amber-500 text-slate-950 hover:bg-amber-600 text-xs font-bold rounded-lg transition"
                    >
                      Découvrir les hôtels
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {hotels
                      .filter(h => favorites.includes(h.id))
                      .map(hotel => {
                        const hotelRooms = rooms.filter(r => r.hotelId === hotel.id);
                        const lowestPrice = hotelRooms.length > 0 ? Math.min(...hotelRooms.map(r => r.price)) : 80000;

                        return (
                          <div 
                            key={hotel.id}
                            onClick={() => { setSelectedHotelId(hotel.id); setActivePhotoIndex(0); }}
                            className="bg-white rounded-xl overflow-hidden border border-slate-100 cursor-pointer flex flex-col justify-between"
                          >
                            <img src={hotel.photos[0]} alt={hotel.name} className="w-full h-36 object-cover" />
                            <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                              <div>
                                <h4 className="font-bold text-slate-900 text-sm">{hotel.name}</h4>
                                <div className="flex gap-0.5 text-amber-500 my-1">
                                  {[...Array(hotel.stars)].map((_, i) => (
                                    <Star key={i} size={11} className="fill-amber-500" />
                                  ))}
                                </div>
                                <span className="text-xs text-slate-500 block truncate">{hotel.address}</span>
                              </div>

                              <div className="border-t border-slate-50 pt-3 flex items-center justify-between">
                                <span className="font-bold text-amber-600 text-xs">{formatMoney(lowestPrice)} / nuit</span>
                                <button
                                  onClick={(e) => { e.stopPropagation(); onToggleFavorite(hotel.id); }}
                                  className="text-xs text-rose-500 hover:text-rose-600 font-semibold"
                                >
                                  Retirer
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                )}
              </div>
            )}

            {/* 3. COMPARATOR TAB (Module 3) */}
            {activeTab === 'compare' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <h3 className="text-2xl font-serif font-black text-slate-900">Comparateur d’hébergements</h3>
                    <p className="text-xs text-slate-500 mt-1">Sélectionnez et comparez jusqu’à 3 hôtels côte à côte pour faire le meilleur choix.</p>
                  </div>
                  {comparedHotelIds.length > 0 && (
                    <button
                      onClick={() => setComparedHotelIds([])}
                      className="px-3 py-1 bg-rose-50 text-rose-600 border border-rose-100 hover:bg-rose-100 text-xs font-bold rounded-lg transition"
                    >
                      Tout désélectionner
                    </button>
                  )}
                </div>

                {comparedHotelIds.length === 0 ? (
                  <div className="bg-white p-10 text-center rounded-2xl border border-slate-100 shadow-sm max-w-md mx-auto space-y-3">
                    <ArrowLeftRight size={32} className="text-slate-300 mx-auto" />
                    <h4 className="text-sm font-bold text-slate-800">Le comparateur est vide</h4>
                    <p className="text-xs text-slate-500">
                      Cochez l’option "Comparer" sur les fiches des hôtels de la page d’accueil pour les ajouter à cette matrice comparative.
                    </p>
                    <button
                      onClick={() => setActiveTab('discover')}
                      className="px-4 py-1.5 bg-amber-500 text-slate-950 hover:bg-amber-600 text-xs font-bold rounded-lg transition"
                    >
                      Ajouter des hôtels
                    </button>
                  </div>
                ) : (
                  <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse min-w-[600px]">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                          <th className="p-4 w-48">Critères</th>
                          {comparedHotelIds.map(id => {
                            const hotel = hotels.find(h => h.id === id);
                            return (
                              <th key={id} className="p-4 relative">
                                <button
                                  onClick={(e) => handleToggleCompare(id, e)}
                                  className="absolute top-2 right-2 p-1 rounded-full bg-slate-200 text-slate-600 hover:bg-rose-500 hover:text-white transition"
                                >
                                  <Trash2 size={12} />
                                </button>
                                <div className="space-y-1 mt-2">
                                  <img src={hotel?.photos[0]} alt={hotel?.name} className="w-full h-24 object-cover rounded-lg" />
                                  <span className="font-serif font-black text-slate-900 text-xs block truncate mt-1">{hotel?.name}</span>
                                </div>
                              </th>
                            );
                          })}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50 text-slate-700">
                        <tr>
                          <td className="p-4 font-semibold text-slate-500">
                            {lang === 'mg' ? 'Sokajy kintana' : lang === 'it' ? 'Stelle' : lang === 'en' ? 'Star rating' : 'Catégorie étoiles'}
                          </td>
                          {comparedHotelIds.map(id => {
                            const hotel = hotels.find(h => h.id === id);
                            return (
                              <td key={id} className="p-4">
                                <div className="flex text-amber-500">
                                  {[...Array(hotel?.stars)].map((_, i) => (
                                    <Star key={i} size={11} className="fill-amber-500" />
                                  ))}
                                </div>
                              </td>
                            );
                          })}
                        </tr>
                        <tr>
                          <td className="p-4 font-semibold text-slate-500">
                            {lang === 'mg' ? 'Fanehoan-kevitry ny mpanjifa' : lang === 'it' ? 'Valutazione clienti' : lang === 'en' ? 'Average rating' : 'Note moyenne clients'}
                          </td>
                          {comparedHotelIds.map(id => {
                            const hotel = hotels.find(h => h.id === id);
                            return (
                              <td key={id} className="p-4">
                                <strong className="text-slate-900">{hotel?.rating.toFixed(1)} / 5</strong>
                                <span className="text-[10px] text-slate-400 block">
                                  ({hotel?.reviewsCount} {lang === 'mg' ? 'hevitra' : lang === 'it' ? 'recensioni' : lang === 'en' ? 'reviews' : 'avis'})
                                </span>
                              </td>
                            );
                          })}
                        </tr>
                        <tr>
                          <td className="p-4 font-semibold text-slate-500">
                            {lang === 'mg' ? 'Saram-patana ambany indrindra' : lang === 'it' ? 'Tariffa minima' : lang === 'en' ? 'Lowest rate/night' : 'Tarif nuit le plus bas'}
                          </td>
                          {comparedHotelIds.map(id => {
                            const hotelRooms = rooms.filter(r => r.hotelId === id);
                            const lowest = hotelRooms.length > 0 ? Math.min(...hotelRooms.map(r => r.price)) : 80000;
                            return (
                              <td key={id} className="p-4">
                                <strong className="text-amber-600 font-bold text-sm">{formatMoney(lowest)}</strong>
                              </td>
                            );
                          })}
                        </tr>
                        <tr>
                          <td className="p-4 font-semibold text-slate-500">
                            {lang === 'mg' ? 'Fitaovana ao anatiny' : lang === 'it' ? 'Servizi inclusi' : lang === 'en' ? 'Amenities' : 'Services inclus'}
                          </td>
                          {comparedHotelIds.map(id => {
                            const hotel = hotels.find(h => h.id === id);
                            return (
                              <td key={id} className="p-4 space-y-1">
                                {hotel?.services.map(serv => (
                                  <span key={serv} className="inline-block bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded text-[9px] mr-1">
                                    {serv === 'cheminee' ? (lang === 'mg' ? 'CHEMINÉE / MAFANA' : 'CHEMINÉE') : serv.replace('_', ' ').toUpperCase()}
                                  </span>
                                ))}
                              </td>
                            );
                          })}
                        </tr>
                        <tr>
                          <td className="p-4 font-semibold text-slate-500">
                            {lang === 'mg' ? 'Toerana GPS' : lang === 'it' ? 'Posizione GPS' : lang === 'en' ? 'GPS Coordinates' : 'Localisation GPS'}
                          </td>
                          {comparedHotelIds.map(id => {
                            const hotel = hotels.find(h => h.id === id);
                            return (
                              <td key={id} className="p-4 text-slate-500 font-mono text-[10px]">
                                {hotel?.gps.formatted}
                              </td>
                            );
                          })}
                        </tr>
                        <tr className="bg-slate-50/50">
                          <td className="p-4"></td>
                          {comparedHotelIds.map(id => {
                            const hotel = hotels.find(h => h.id === id);
                            return (
                              <td key={id} className="p-4">
                                <button
                                  onClick={() => { setSelectedHotelId(id); setActivePhotoIndex(0); }}
                                  className="w-full py-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-lg text-[11px] transition text-center block cursor-pointer"
                                >
                                  {lang === 'mg' ? 'Hijery ny mombamomba azy' : lang === 'it' ? 'Vedi dettagli' : lang === 'en' ? 'View details' : 'Voir la fiche'}
                                </button>
                              </td>
                            );
                          })}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* 4. BOOKINGS TAB (Module 3 - History) */}
            {activeTab === 'bookings' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <h3 className="text-2xl font-serif font-black text-slate-900 uppercase tracking-tight">Vos Réservations & Récompenses</h3>
                </div>

                {/* Referral Program Dashboard */}
                <div className="bg-gradient-to-r from-indigo-950 to-slate-900 text-white p-6 rounded-sm border border-slate-800 shadow-md relative overflow-hidden">
                  <div className="absolute right-0 top-0 w-32 h-32 bg-white/5 rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
                  
                  <div className="max-w-2xl space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-bold uppercase tracking-widest bg-indigo-900/40 text-indigo-200 px-2.5 py-1 rounded-sm border border-indigo-800/20">
                        🎁 PROGRAMME DE PARRAINAGE
                      </span>
                    </div>
                    <h4 className="text-base font-bold uppercase tracking-tight">Gagnez des crédits de voyage en parrainant des amis !</h4>
                    <p className="text-xs text-indigo-200 leading-relaxed max-w-xl font-light">
                      Partagez votre code de parrainage avec vos proches. S'ils effectuent une réservation à Antsirabe, <strong className="text-white">ils bénéficient de 5% de réduction immédiate</strong> et vous recevez <strong className="text-indigo-300">25 000 Ar de crédit</strong> directement sur votre compte pour vos prochains séjours !
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3">
                      {/* Code Area */}
                      <div className="bg-slate-950/60 border border-slate-800 p-3 rounded-sm">
                        <span className="text-[9px] text-slate-400 block uppercase tracking-wider font-bold">Votre code unique</span>
                        <div className="flex items-center justify-between mt-1">
                          <code className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest">{userReferralCode}</code>
                          <button
                            onClick={() => {
                              navigator.clipboard.writeText(userReferralCode);
                              alert('Code de parrainage copié dans le presse-papier !');
                            }}
                            className="text-[10px] text-indigo-300 hover:text-white underline font-bold"
                          >
                            Copier
                          </button>
                        </div>
                      </div>

                      {/* Credits Counter */}
                      <div className="bg-slate-950/60 border border-slate-800 p-3 rounded-sm flex flex-col justify-between">
                        <span className="text-[9px] text-slate-400 block uppercase tracking-wider font-bold">Vos crédits cumulés</span>
                        <span className="text-sm font-bold text-emerald-400 mt-1">{formatMoney(userReferralCredits)}</span>
                      </div>

                      {/* Friends Referred */}
                      <div className="bg-slate-950/60 border border-slate-800 p-3 rounded-sm flex flex-col justify-between">
                        <span className="text-[9px] text-slate-400 block uppercase tracking-wider font-bold">Amis parrainés</span>
                        <span className="text-xs font-bold mt-1 text-slate-200">
                          {userReferredUsers.length > 0 
                            ? `${userReferredUsers.length} voyageur${userReferredUsers.length > 1 ? 's' : ''} (${userReferredUsers.join(', ')})`
                            : 'Aucun pour le moment'
                          }
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <h3 className="text-lg font-serif font-bold text-slate-900 border-t border-slate-100 pt-6">Historique de vos séjours</h3>
                
                {bookings.length === 0 ? (
                  <div className="bg-white p-10 text-center rounded-2xl border border-slate-100 shadow-sm max-w-md mx-auto space-y-3">
                    <Calendar size={32} className="text-slate-300 mx-auto" />
                    <h4 className="text-sm font-bold text-slate-800">Aucun voyage planifié</h4>
                    <p className="text-xs text-slate-500">
                      Vous n’avez pas encore de réservations enregistrées sur votre compte. Explorez nos hôtels partenaires pour préparer votre séjour.
                    </p>
                    <button
                      onClick={() => setActiveTab('discover')}
                      className="px-4 py-1.5 bg-amber-500 text-slate-950 hover:bg-amber-600 text-xs font-bold rounded-lg transition"
                    >
                      Réserver maintenant
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {bookings.map(booking => (
                      <div key={booking.id} className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm flex flex-col md:flex-row justify-between gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-bold">
                              RÉF: {booking.id.toUpperCase()}
                            </span>
                            <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                              booking.status === 'confirmed' 
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : booking.status === 'pending'
                                ? 'bg-amber-50 text-amber-700 border border-amber-200'
                                : 'bg-rose-50 text-rose-700 border border-rose-200'
                            }`}>
                              {booking.status === 'confirmed' ? 'Confirmée' : booking.status === 'pending' ? 'En attente' : 'Annulée'}
                            </span>
                          </div>

                          <h4 className="text-base font-serif font-bold text-slate-900">{booking.hotelName}</h4>
                          
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs text-slate-600 pt-1">
                            <div>
                              <span className="text-[10px] text-slate-400 block font-bold">CHAMBRE</span>
                              <span className="text-slate-800 font-semibold">{booking.roomType}</span>
                            </div>
                            <div>
                              <span className="text-[10px] text-slate-400 block font-bold">DATES</span>
                              <span className="text-slate-800 font-semibold">Du {booking.dates.from} au {booking.dates.to}</span>
                            </div>
                            <div>
                              <span className="text-[10px] text-slate-400 block font-bold">MONNAIE / MÉTHODE</span>
                              <span className="text-slate-800 font-semibold uppercase">{booking.paymentMethod}</span>
                            </div>
                            <div>
                              <span className="text-[10px] text-slate-400 block font-bold">VOYAGEURS</span>
                              <span className="text-slate-800 font-semibold">{booking.guestsCount} personne{booking.guestsCount > 1 ? 's' : ''}</span>
                            </div>
                          </div>
                        </div>

                        <div className="text-right border-t md:border-t-0 md:border-l border-slate-100 pt-3 md:pt-0 md:pl-5 flex flex-col justify-between items-end">
                          <div>
                            <span className="text-[10px] text-slate-400 uppercase tracking-widest block font-bold">Montant payé</span>
                            <strong className="text-slate-900 text-lg font-black">{formatMoney(booking.amount)}</strong>
                          </div>
                          
                          <div className="flex gap-2 mt-3">
                            <button
                              onClick={() => {
                                setActiveChatHotelId(booking.hotelId);
                                setActiveTab('discover'); // overlay handles direct chat
                              }}
                              className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-[10px] transition"
                            >
                              Écrire à l’hôtel
                            </button>
                            {booking.status === 'pending' && (
                              <button
                                onClick={() => {
                                  if(confirm('Voulez-vous vraiment annuler cette réservation ?')) {
                                    booking.status = 'cancelled';
                                    alert('Réservation annulée. Remboursement calculé selon les conditions.');
                                    setSelectedHotelId(null); // reload state
                                  }
                                }}
                                className="px-3 py-1 bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold rounded-lg text-[10px] transition"
                              >
                                Annuler
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 5. GUIDES & BLOG TAB */}
            {activeTab === 'blog' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-serif font-black text-slate-900 uppercase tracking-tight">Guides de Voyage d’Antsirabe</h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Explorez les sources thermales, secrets géologiques, évènements locaux et bonnes adresses partagés par nos experts et hôteliers partenaires.
                    </p>
                  </div>
                  
                  {/* Badge representing cooperation with local tourism board */}
                  <div className="bg-amber-50 border border-amber-100 px-3 py-1.5 rounded-sm flex items-center gap-2">
                    <Sparkles size={14} className="text-indigo-600" />
                    <div>
                      <span className="text-[9px] font-black uppercase text-slate-850 tracking-wider block">Office Régional du Tourisme</span>
                      <span className="text-[8px] font-mono text-slate-500 block uppercase">Partenariat Certifié • Vakinankaratra</span>
                    </div>
                  </div>
                </div>

                {/* Category filters */}
                <div className="flex flex-wrap gap-2 pb-2 border-b border-slate-100">
                  {[
                    { id: 'all', label: 'Tout explorer' },
                    { id: 'attraction', label: 'Attractions' },
                    { id: 'restaurant', label: 'Restaurants' },
                    { id: 'event', label: 'Événements' },
                    { id: 'culture', label: 'Culture & Savoir-faire' },
                    { id: 'hotel_suggested', label: 'Suggestions des Hôtels' }
                  ].map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setGuideCategoryFilter(cat.id)}
                      className={`px-3 py-2 rounded-sm text-xs font-bold tracking-wider transition ${
                        guideCategoryFilter === cat.id
                          ? 'bg-indigo-600 text-white font-extrabold shadow-sm'
                          : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                {/* Grid layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Display standard blog posts if they match filter */}
                  {(guideCategoryFilter === 'all' || guideCategoryFilter === 'attraction' || guideCategoryFilter === 'culture') ? (
                    BLOGS
                      .filter(blog => {
                        if (guideCategoryFilter === 'attraction' && blog.category.includes('Artisanat')) return false;
                        if (guideCategoryFilter === 'culture' && !blog.category.includes('Artisanat')) return false;
                        return true;
                      })
                      .map(post => (
                        <div key={post.id} className="bg-white rounded-sm overflow-hidden border border-slate-200 shadow-sm flex flex-col justify-between">
                          <div>
                            <div className="relative h-44">
                              <img src={post.photo} alt={post.title} className="w-full h-full object-cover" />
                              <span className="absolute bottom-3 left-3 bg-indigo-600 text-white text-[9px] font-black tracking-widest uppercase px-2 py-0.5 rounded-sm">
                                Guide d’Expert
                              </span>
                            </div>
                            <div className="p-5 space-y-2.5">
                              <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase font-mono">
                                <span>{post.category}</span>
                                <span>{post.readTime}</span>
                              </div>
                              <h4 className="font-sans font-bold text-slate-900 text-sm uppercase leading-snug line-clamp-2">{post.title}</h4>
                              <p className="text-slate-600 text-xs leading-relaxed line-clamp-3 font-light">{post.excerpt}</p>
                            </div>
                          </div>

                          <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between text-[11px]">
                            <span className="text-slate-500">Par <strong>{post.author}</strong></span>
                            <button
                              onClick={() => alert(`Partage de l’article "${post.title}" simulé !`)}
                              className="flex items-center gap-1 text-indigo-600 hover:text-indigo-850 font-bold uppercase tracking-wider text-[10px]"
                            >
                              <Share2 size={12} />
                              Partager
                            </button>
                          </div>
                        </div>
                      ))
                  ) : null}

                  {/* Render POIs from state */}
                  {pois
                    .filter(poi => {
                      if (guideCategoryFilter === 'all') return true;
                      if (guideCategoryFilter === 'hotel_suggested') return !!poi.contributedBy;
                      return poi.category === guideCategoryFilter;
                    })
                    .map(poi => {
                      return (
                        <div key={poi.id} className="bg-white rounded-sm overflow-hidden border border-slate-200 shadow-sm flex flex-col justify-between">
                          <div>
                            <div className="relative h-44">
                              <img src={poi.photo || 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80'} alt={poi.title} className="w-full h-full object-cover" />
                              
                              {poi.isExpert ? (
                                <span className="absolute bottom-3 left-3 bg-amber-400 text-slate-950 text-[9px] font-black tracking-widest uppercase px-2 py-0.5 rounded-sm flex items-center gap-1 shadow-sm">
                                  <Sparkles size={10} className="text-indigo-600" />
                                  Expert Certifié
                                </span>
                              ) : poi.contributedBy ? (
                                <span className="absolute bottom-3 left-3 bg-indigo-600 text-white text-[9px] font-black tracking-widest uppercase px-2 py-0.5 rounded-sm shadow-sm">
                                  Recommandation Hôtel
                                </span>
                              ) : (
                                <span className="absolute bottom-3 left-3 bg-slate-800 text-white text-[9px] font-black tracking-widest uppercase px-2 py-0.5 rounded-sm">
                                  Découverte Locale
                                </span>
                              )}
                            </div>

                            <div className="p-5 space-y-3">
                              <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase font-mono">
                                <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded-sm uppercase">{poi.category}</span>
                                <span>{poi.createdAt}</span>
                              </div>

                              <h4 className="font-sans font-bold text-slate-900 text-sm uppercase leading-snug">{poi.title}</h4>
                              <p className="text-slate-600 text-xs leading-relaxed font-light">{poi.description}</p>
                              
                              {poi.address && (
                                <p className="text-[10px] font-mono text-slate-400 flex items-center gap-1.5">
                                  <MapPin size={11} className="text-indigo-600" />
                                  {poi.address}
                                </p>
                              )}

                              {poi.isExpert && poi.expertName && (
                                <div className="bg-amber-50/50 border border-amber-100 p-2.5 rounded-sm space-y-1 text-[10px]">
                                  <p className="text-slate-700 font-bold uppercase tracking-wider text-[9px]">💡 Analyse de l’expert ({poi.expertName}) :</p>
                                  <p className="text-slate-600 italic font-light">{poi.expertBio}</p>
                                </div>
                              )}

                              {poi.contributedBy && (
                                <div 
                                  onClick={() => {
                                    const relatedHotel = hotels.find(h => h.id === poi.contributedBy?.hotelId);
                                    if (relatedHotel) {
                                      setSelectedHotelId(relatedHotel.id);
                                      setActivePhotoIndex(0);
                                    }
                                  }}
                                  className="bg-indigo-50/50 border border-indigo-100 p-2.5 rounded-sm flex items-center justify-between hover:bg-indigo-50 cursor-pointer transition text-[10px]"
                                >
                                  <div>
                                    <span className="text-slate-500 uppercase tracking-wider text-[8px] font-bold block">RECOMMANDÉ PROCHE DE</span>
                                    <span className="text-indigo-950 font-bold">{poi.contributedBy.hotelName}</span>
                                  </div>
                                  <ChevronRight size={12} className="text-indigo-600" />
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
                            <button
                              onClick={() => onLikePOI(poi.id)}
                              className={`flex items-center gap-1.5 text-xs font-bold transition px-2.5 py-1 rounded-sm border ${
                                poi.likedBy.includes('tourist_user')
                                  ? 'bg-rose-50 border-rose-200 text-rose-600 font-extrabold'
                                  : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-100'
                              }`}
                            >
                              <Heart size={12} className={poi.likedBy.includes('tourist_user') ? 'fill-rose-500 text-rose-500' : ''} />
                              {poi.likes} {poi.likes > 1 ? 'Recommandations' : 'Recommandation'}
                            </button>

                            <button
                              onClick={() => alert(`Partage de l’intérêt "${poi.title}" simulé !`)}
                              className="flex items-center gap-1 text-slate-500 hover:text-slate-800 font-bold uppercase tracking-wider text-[10px]"
                            >
                              <Share2 size={12} />
                              Partager
                            </button>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* =================================================================
          LIVEMESSAGING FLOATING CHAT OVERLAY (MODULE 7)
          ================================================================= */}
      {activeChatHotelId && (
        <div className="fixed bottom-4 right-4 bg-white rounded-2xl shadow-2xl border border-slate-200 w-80 sm:w-96 overflow-hidden z-40 flex flex-col h-96">
          {/* Chat Header */}
          <div className="bg-slate-900 text-white p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <div>
                <span className="text-xs font-bold block truncate max-w-[180px]">{activeChatHotelName}</span>
                <span className="text-[9px] text-slate-400 font-mono">Réceptionniste connecté</span>
              </div>
            </div>
            <button 
              onClick={() => setActiveChatHotelId(null)}
              className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800"
            >
              <X size={15} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="p-4 flex-1 overflow-y-auto space-y-2.5 bg-slate-50 flex flex-col justify-end text-xs">
            {activeChatMessages.length === 0 ? (
              <div className="text-center py-10 space-y-1">
                <HelpCircle size={24} className="text-amber-500 mx-auto" />
                <p className="text-slate-600 font-bold">Posez votre question en direct</p>
                <p className="text-[10px] text-slate-400 max-w-[180px] mx-auto">FAQ automatique disponible : tarifs, wifi, climat, eau chaude...</p>
              </div>
            ) : (
              activeChatMessages.map(msg => (
                <div 
                  key={msg.id}
                  className={`max-w-[75%] p-2.5 rounded-xl text-xs leading-relaxed ${
                    msg.senderId === 'tourist_user'
                      ? 'bg-amber-500 text-slate-950 self-end rounded-br-none font-medium'
                      : 'bg-white text-slate-800 border border-slate-100 self-start rounded-bl-none shadow-xs'
                  }`}
                >
                  <p>{msg.content}</p>
                  <span className="text-[8px] text-slate-400 block mt-1 text-right">{msg.timestamp.split('T')[1]?.substring(0, 5) || ''}</span>
                </div>
              ))
            )}
          </div>

          {/* Chat Input */}
          <form onSubmit={handleSendLocalMessage} className="p-2 border-t border-slate-100 flex gap-1.5 bg-white">
            <input 
              type="text" 
              value={chatMessageText}
              onChange={(e) => setChatMessageText(e.target.value)}
              placeholder="Écrivez votre message..."
              className="flex-1 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200 outline-none text-xs focus:border-amber-500 focus:bg-white"
            />
            <button
              type="submit"
              className="p-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-xl transition"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      )}

      {/* SOCIAL SHARING MODAL */}
      {shareModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-850 rounded-xl max-w-sm w-full p-6 shadow-2xl relative">
            <button 
              onClick={() => setShareModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition"
            >
              <X size={18} />
            </button>
            
            <div className="text-center space-y-1.5 mb-5">
              <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider block">Partager avec vos proches</span>
              <h4 className="font-sans font-bold text-white text-sm uppercase tracking-wide">Diffuser l'information</h4>
              <p className="text-[11px] text-slate-400 font-light italic">"{shareTargetName}"</p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-center text-[10px] font-bold text-slate-350 uppercase tracking-wider">
              <button 
                onClick={() => {
                  alert("Partagé sur Facebook !");
                  setShareModalOpen(false);
                }}
                className="flex flex-col items-center gap-1.5 p-3 bg-slate-950 hover:bg-indigo-950 rounded-sm border border-slate-800 transition text-indigo-400"
              >
                <span className="text-xl">👥</span>
                Facebook
              </button>
              
              <button 
                onClick={() => {
                  alert("Partagé sur WhatsApp !");
                  setShareModalOpen(false);
                }}
                className="flex flex-col items-center gap-1.5 p-3 bg-slate-950 hover:bg-emerald-950 rounded-sm border border-slate-800 transition text-emerald-400"
              >
                <span className="text-xl">💬</span>
                WhatsApp
              </button>

              <button 
                onClick={() => {
                  alert("Partagé sur Twitter / X !");
                  setShareModalOpen(false);
                }}
                className="flex flex-col items-center gap-1.5 p-3 bg-slate-950 hover:bg-slate-850 rounded-sm border border-slate-800 transition text-slate-300"
              >
                <span className="text-xl">🐦</span>
                X / Twitter
              </button>

              <button 
                onClick={() => {
                  navigator.clipboard.writeText(shareTargetText || `Découvrez ${shareTargetName} sur Antsirabe Hotels Connect!`);
                  alert("Lien de partage copié dans le presse-papiers !");
                  setShareModalOpen(false);
                }}
                className="flex flex-col items-center gap-1.5 p-3 bg-slate-950 hover:bg-indigo-950 rounded-sm border border-slate-800 transition text-indigo-300"
              >
                <span className="text-xl">🔗</span>
                Copier Lien
              </button>
            </div>
            
            <div className="mt-5 border-t border-slate-850 pt-3 text-center">
              <span className="text-[9px] text-slate-500 font-mono">Partage d'Adresses Certifiées d'Antsirabe</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
