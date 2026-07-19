/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Hotel, Room, Booking, Message, SubscriptionType, PointOfInterest } from '../types';
import { 
  Building, LayoutDashboard, Bed, CalendarRange, BarChart3, MessageSquare, 
  Settings, Sparkles, Check, CheckCircle, Clock, XCircle, Plus, Edit2, 
  Eye, Save, Send, ShieldAlert, Award, TrendingUp, AlertTriangle, CreditCard, Navigation, BookOpen
} from 'lucide-react';

interface HotelierDashboardProps {
  hotel: Hotel;
  rooms: Room[];
  bookings: Booking[];
  messages: Message[];
  onUpdateHotel: (updated: Hotel) => void;
  onUpdateRoom: (updated: Room) => void;
  onAddRoom: (newRoom: Room) => void;
  onUpdateBookingStatus: (id: string, status: 'confirmed' | 'cancelled') => void;
  onSendMessage: (content: string, touristId: string) => void;
  onAddPOI?: (poi: PointOfInterest) => void;
  onApplyHotelReferral?: (code: string) => boolean;
}

export default function HotelierDashboard({
  hotel,
  rooms,
  bookings,
  messages,
  onUpdateHotel,
  onUpdateRoom,
  onAddRoom,
  onUpdateBookingStatus,
  onSendMessage,
  onAddPOI,
  onApplyHotelReferral
}: HotelierDashboardProps) {
  // Navigation / Tabs
  const [activeTab, setActiveTab] = useState<'overview' | 'profile' | 'rooms' | 'bookings' | 'chat' | 'subscription' | 'blog'>('overview');

  // Selected sub-state for Chat
  const [activeTouristId, setActiveTouristId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  // Editing Profile fields
  const [editName, setEditName] = useState(hotel.name);
  const [editDesc, setEditDesc] = useState(hotel.description);
  const [editExtDesc, setEditExtDesc] = useState(hotel.extendedDescription || '');
  const [editAddress, setEditAddress] = useState(hotel.address);
  const [editServices, setEditServices] = useState<string[]>(hotel.services);
  
  // Adding/Editing room fields
  const [showAddRoom, setShowAddRoom] = useState(false);
  const [newRoomType, setNewRoomType] = useState('Chambre Double');
  const [newRoomPrice, setNewRoomPrice] = useState(120000);
  const [newRoomCapacity, setNewRoomCapacity] = useState(2);
  const [newRoomDesc, setNewRoomDesc] = useState('Lit douillet, douche chaude, moustiquaire, wifi.');

  // New POI Fields
  const [newPoiTitle, setNewPoiTitle] = useState('');
  const [newPoiCategory, setNewPoiCategory] = useState<'attraction' | 'restaurant' | 'event' | 'culture'>('attraction');
  const [newPoiDesc, setNewPoiDesc] = useState('');
  const [newPoiAddress, setNewPoiAddress] = useState('');
  const [newPoiPhoto, setNewPoiPhoto] = useState('');

  // Blog Post fields
  const [showAddBlog, setShowAddBlog] = useState(false);
  const [newBlogTitle, setNewBlogTitle] = useState('');
  const [newBlogExcerpt, setNewBlogExcerpt] = useState('');
  const [newBlogContent, setNewBlogContent] = useState('');
  const [newBlogPhoto, setNewBlogPhoto] = useState('');

  // Money Formatting
  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'MGA', maximumFractionDigits: 0 })
      .format(amount)
      .replace('MGA', 'Ar');
  };

  // 1. Calculations for Statistics (Module 5)
  const hotelBookings = useMemo(() => {
    return bookings.filter(b => b.hotelId === hotel.id);
  }, [bookings, hotel.id]);

  const stats = useMemo(() => {
    const confirmed = hotelBookings.filter(b => b.status === 'confirmed');
    const grossRevenue = confirmed.reduce((sum, b) => sum + b.amount, 0);
    const platformCommission = confirmed.reduce((sum, b) => sum + b.commissionAmount, 0);
    const netRevenue = grossRevenue - platformCommission;
    
    // Simulate visitors count based on subscription level
    const mult = hotel.subscription.type === 'elite' ? 12 : hotel.subscription.type === 'premium' ? 7 : 3;
    const simulatedVisitors = hotelBookings.length * mult + 143;

    return {
      visitorsCount: simulatedVisitors,
      bookingsCount: hotelBookings.length,
      confirmedCount: confirmed.length,
      grossRevenue,
      platformCommission,
      netRevenue
    };
  }, [hotelBookings, hotel.subscription.type]);

  // 2. Chat unique lists
  const touristChats = useMemo(() => {
    // Get unique tourist senders for this hotel
    const filtered = messages.filter(m => m.chatId.startsWith(hotel.id));
    const list: Array<{ id: string; name: string }> = [];
    filtered.forEach(msg => {
      const touristId = msg.senderId === 'tourist_user' ? msg.senderId : msg.receiverId;
      const touristName = msg.senderId === 'tourist_user' ? msg.senderName : msg.receiverName;
      if (!list.some(item => item.id === touristId) && touristId === 'tourist_user') {
        list.push({ id: touristId, name: touristName });
      }
    });
    return list;
  }, [messages, hotel.id]);

  const activeChatLogs = useMemo(() => {
    if (!activeTouristId) return [];
    return messages.filter(m => m.chatId === `${hotel.id}_${activeTouristId}`);
  }, [messages, hotel.id, activeTouristId]);

  // Services toggle list
  const availableServicesList = ['wifi', 'parking', 'restaurant', 'piscine', 'spa', 'bar', 'cheminee', 'climatisation', 'vtt', 'solaire'];

  const handleToggleService = (srv: string) => {
    if (editServices.includes(srv)) {
      setEditServices(editServices.filter(item => item !== srv));
    } else {
      setEditServices([...editServices, srv]);
    }
  };

  // Submit Profile Changes
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateHotel({
      ...hotel,
      name: editName,
      description: editDesc,
      extendedDescription: editExtDesc,
      address: editAddress,
      services: editServices
    });
    alert('Profil de l’hôtel mis à jour avec succès !');
  };

  // Submit New Room
  const handleCreateRoom = (e: React.FormEvent) => {
    e.preventDefault();
    const newRoom: Room = {
      id: 'r_new_' + Math.random().toString(36).substring(2, 7),
      hotelId: hotel.id,
      type: newRoomType,
      price: newRoomPrice,
      capacity: newRoomCapacity,
      availability: true,
      description: newRoomDesc,
      photos: ['https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=400&q=80']
    };
    onAddRoom(newRoom);
    setShowAddRoom(false);
    setNewRoomType('Chambre Double');
    setNewRoomPrice(120000);
    setNewRoomDesc('Lit douillet, douche chaude, moustiquaire, wifi.');
    alert('Nouvelle chambre ajoutée à votre inventaire !');
  };

  // Toggle Room Availability
  const handleToggleRoomAvailability = (room: Room) => {
    onUpdateRoom({
      ...room,
      availability: !room.availability
    });
  };

  // Send Chat reply
  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTouristId || !replyText.trim()) return;
    onSendMessage(replyText, activeTouristId);
    setReplyText('');
  };

  // Upgrade Subscription Plan
  const handleUpgradePlan = (type: SubscriptionType) => {
    const prices = { basic: 50000, premium: 80000, elite: 120000 };
    onUpdateHotel({
      ...hotel,
      subscription: {
        type,
        pricePerMonth: prices[type],
        startDate: new Date().toISOString().split('T')[0],
        expiryDate: '2027-07-17',
        status: 'active'
      },
      isPromoted: type === 'elite'
    });
    alert(`Félicitations ! Votre abonnement a été mis à jour vers l’offre ${type.toUpperCase()}. Vos avantages ont été activés.`);
  };

  const handleCreateBlogPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBlogTitle || !newBlogContent) return;
    const newPost = {
      id: 'post_new_' + Math.random().toString(36).substring(2, 7),
      title: newBlogTitle,
      excerpt: newBlogExcerpt || newBlogContent.substring(0, 100) + '...',
      content: newBlogContent,
      photo: newBlogPhoto || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
      createdAt: new Date().toISOString().split('T')[0]
    };
    onUpdateHotel({
      ...hotel,
      blogs: [newPost, ...(hotel.blogs || [])]
    });
    setNewBlogTitle('');
    setNewBlogExcerpt('');
    setNewBlogContent('');
    setNewBlogPhoto('');
    setShowAddBlog(false);
    alert('Actualité / Article de blog publié avec succès !');
  };

  return (
    <div className="bg-slate-900 min-h-screen text-slate-100 flex flex-col md:flex-row font-sans">
      
      {/* Sidebar Controls (Dashboard Layout) */}
      <aside className="w-full md:w-64 bg-slate-950 border-b md:border-b-0 md:border-r border-slate-800 p-5 space-y-6 flex flex-col shrink-0">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-400 font-mono">ESPACE PRO HÔTELIER</span>
          <h3 className="text-xs font-bold uppercase tracking-widest text-white mt-1 truncate">{hotel.name}</h3>
          
          <div className="mt-2 flex items-center gap-1.5 text-[10px]">
            <span className={`inline-block w-2 h-2 rounded-sm ${hotel.subscription.status === 'active' ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`}></span>
            <span className="text-slate-400 uppercase tracking-wider text-[9px] font-bold">Abonnement : <strong className="text-indigo-400">{hotel.subscription.type}</strong></span>
          </div>
        </div>

        {/* Sidebar Menu Links */}
        <nav className="space-y-1.5 flex-1">
          <button
            onClick={() => setActiveTab('overview')}
            className={`w-full text-left px-3.5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition ${
              activeTab === 'overview' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-900'
            }`}
          >
            <LayoutDashboard size={14} />
            Vue d’ensemble (Stats)
          </button>
          
          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full text-left px-3.5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition ${
              activeTab === 'profile' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-900'
            }`}
          >
            <Building size={14} />
            Modifier Fiche Hôtel
          </button>

          <button
            onClick={() => setActiveTab('rooms')}
            className={`w-full text-left px-3.5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition ${
              activeTab === 'rooms' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-900'
            }`}
          >
            <Bed size={14} />
            Gestion des Chambres
          </button>

          <button
            onClick={() => setActiveTab('bookings')}
            className={`w-full text-left px-3.5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition ${
              activeTab === 'bookings' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-900'
            }`}
          >
            <CalendarRange size={14} />
            Réservations Clientèle
          </button>

          <button
            onClick={() => setActiveTab('chat')}
            className={`w-full text-left px-3.5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition ${
              activeTab === 'chat' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-900'
            }`}
          >
            <MessageSquare size={14} />
            Messagerie Directe
          </button>

          <button
            onClick={() => setActiveTab('subscription')}
            className={`w-full text-left px-3.5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition ${
              activeTab === 'subscription' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-900'
            }`}
          >
            <Award size={14} className="text-indigo-400" />
            Mon Abonnement
          </button>

          <button
            onClick={() => setActiveTab('blog')}
            className={`w-full text-left px-3.5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition ${
              activeTab === 'blog' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-900'
            }`}
          >
            <BookOpen size={14} className="text-indigo-400" />
            Actualités & Blog d'Hôtel
          </button>
        </nav>

        {/* Quick Back Panel */}
        <div className="bg-slate-900 p-3.5 rounded-sm border border-slate-800 text-[10px] space-y-1.5">
          <span className="text-slate-400 font-extrabold uppercase tracking-wider block">REVENU DIRECT :</span>
          <span className="text-indigo-400 font-bold font-mono text-sm block">{formatMoney(stats.netRevenue)}</span>
          <span className="text-[9px] text-slate-500 block uppercase tracking-wider leading-tight">Frais de commission déduits</span>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className="flex-1 p-6 sm:p-8 space-y-6 overflow-y-auto">
        
        {/* VIEW 1: OVERVIEW & AUDIENCE STATS (Module 5 Stats) */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">Rapports d'activité</span>
                <h3 className="text-xl font-bold uppercase tracking-wider text-white mt-1">Tableau de Bord</h3>
              </div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-indigo-400 bg-slate-950 px-3 py-1 border border-slate-800 rounded-sm">Mise à jour en direct</span>
            </div>

            {/* Quick KPIs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-950 p-5 rounded-sm border-2 border-slate-800 space-y-2">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest block">Visiteurs uniques</span>
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-bold font-mono text-white">{stats.visitorsCount}</span>
                  <span className="text-xs text-emerald-400 font-bold font-mono">+18%</span>
                </div>
                <span className="text-[9px] text-slate-500 block uppercase tracking-wide leading-none">Simulé d'après la visibilité</span>
              </div>

              <div className="bg-slate-950 p-5 rounded-sm border-2 border-slate-800 space-y-2">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest block">Réservations Totales</span>
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-bold font-mono text-indigo-400">{stats.bookingsCount}</span>
                  <span className="text-xs text-indigo-500 font-bold uppercase tracking-wider">Flux actif</span>
                </div>
                <span className="text-[9px] text-slate-500 block uppercase tracking-wide leading-none">Confirmées et en attente</span>
              </div>

              <div className="bg-slate-950 p-5 rounded-sm border-2 border-slate-800 space-y-2">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest block">Chiffre d’Affaires brut</span>
                <div className="flex items-baseline justify-between">
                  <span className="text-xl font-bold font-mono text-emerald-400">{formatMoney(stats.grossRevenue)}</span>
                </div>
                <span className="text-[9px] text-slate-500 block uppercase tracking-wide leading-none">Total bookings cumulé</span>
              </div>

              <div className="bg-slate-950 p-5 rounded-sm border-2 border-slate-800 space-y-2">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest block">Commission Plateforme</span>
                <div className="flex items-baseline justify-between">
                  <span className="text-xl font-bold font-mono text-rose-400">{formatMoney(stats.platformCommission)}</span>
                  <span className="text-xs text-slate-400 font-mono">5% - 10%</span>
                </div>
                <span className="text-[9px] text-slate-500 block uppercase tracking-wide leading-none">Revenus Antsirabe Hotels Connect</span>
              </div>
            </div>

            {/* Financial Warning Indicator if unpaid */}
            <div className="bg-slate-950 border-2 border-indigo-500/20 rounded-sm p-5 flex gap-4 items-start text-xs">
              <Sparkles className="text-indigo-400 shrink-0 mt-0.5" size={16} />
              <div className="space-y-1">
                <strong className="text-indigo-400 font-bold block uppercase tracking-wider">Optimisation de votre visibilité locale</strong>
                <p className="text-slate-300 leading-relaxed">
                  Votre abonnement hôtelier actuel est l’offre <span className="uppercase font-extrabold text-indigo-400 font-mono">{hotel.subscription.type}</span>. {hotel.subscription.type === 'elite' ? 'Votre établissement profite de la mise en avant prioritaire sur la page d’accueil (Badge Élite) !' : 'Passez au forfait supérieur Élite pour apparaître dans les bannières d’accueil et booster vos réservations de 250%.'}
                </p>
              </div>
            </div>

            {/* Incoming bookings panel snippet */}
            <div className="bg-slate-950 p-6 rounded-sm border-2 border-slate-800 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-white flex items-center gap-1.5">
                <Clock size={14} className="text-indigo-500" />
                Dernières demandes de réservations
              </h4>

              <div className="space-y-3">
                {hotelBookings.length === 0 ? (
                  <p className="text-xs text-slate-500 italic text-center py-6 uppercase tracking-wider">Aucune réservation reçue sur cette console.</p>
                ) : (
                  hotelBookings.slice(0, 3).map(b => (
                    <div key={b.id} className="bg-slate-900 border border-slate-800 rounded-sm p-3 flex justify-between items-center text-xs">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-slate-200">{b.clientName}</span>
                          <span className="text-[9px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded-sm uppercase font-mono">{b.paymentMethod}</span>
                        </div>
                        <p className="text-slate-400 text-[10px] uppercase tracking-wide">{b.roomType} • Du {b.dates.from} au {b.dates.to}</p>
                      </div>

                      <div className="text-right flex items-center gap-3">
                        <strong className="text-indigo-400 font-mono font-bold block">{formatMoney(b.amount)}</strong>
                        <span className={`px-2 py-0.5 rounded-sm text-[9px] font-bold uppercase tracking-wider ${
                          b.status === 'confirmed' ? 'bg-emerald-500/20 text-emerald-400' : b.status === 'pending' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-rose-500/20 text-rose-400'
                        }`}>
                          {b.status === 'confirmed' ? 'Confirmé' : b.status === 'pending' ? 'En attente' : 'Annulé'}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: PROFILE MODIFICATION (Module 5 Profile) */}
        {activeTab === 'profile' && (
          <div className="space-y-6">
            <div>
              <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">Données hôtelières</span>
              <h3 className="text-xl font-bold uppercase tracking-wider text-white mt-1">Fiche d’Établissement</h3>
            </div>

            <form onSubmit={handleSaveProfile} className="bg-slate-950 p-6 rounded-sm border-2 border-slate-800 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-1">Nom commercial officiel</label>
                  <input 
                    type="text" 
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-sm px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-1">Adresse postale / Ville</label>
                  <input 
                    type="text" 
                    value={editAddress}
                    onChange={(e) => setEditAddress(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-sm px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-1">Introduction courte (Site public)</label>
                <textarea 
                  value={editDesc}
                  onChange={(e) => setEditDesc(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-sm px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500 h-20"
                />
              </div>

              <div>
                <label className="block text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-1">Description détaillée de bienvenue</label>
                <textarea 
                  value={editExtDesc}
                  onChange={(e) => setEditExtDesc(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-sm px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500 h-28"
                  placeholder="Décrivez les jardins, la vue, le restaurant, l’histoire..."
                />
              </div>

              {/* Services toggle */}
              <div>
                <span className="block text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-2">Équipements et Services activés</span>
                <div className="flex flex-wrap gap-2">
                  {availableServicesList.map(srv => {
                    const active = editServices.includes(srv);
                    return (
                      <button
                        key={srv}
                        type="button"
                        onClick={() => handleToggleService(srv)}
                        className={`px-3.5 py-2 rounded-sm text-[10px] font-bold uppercase tracking-wider transition ${
                          active 
                            ? 'bg-indigo-600 text-white' 
                            : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
                        }`}
                      >
                        {srv.replace('_', ' ')}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase tracking-widest text-[10px] rounded-sm transition flex items-center gap-1.5 shadow-sm"
                >
                  <Save size={13} />
                  Enregistrer les modifications
                </button>
              </div>
            </form>

            {/* Form to suggest Points of Interest */}
            <div className="bg-slate-950 p-6 rounded-sm border border-slate-800 space-y-4 mt-6">
              <div className="flex items-center gap-2">
                <Navigation size={16} className="text-indigo-400" />
                <h4 className="text-sm font-bold uppercase tracking-wider text-white">Recommander un Point d'Intérêt Proche</h4>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Améliorez l'expérience de vos futurs clients et la visibilité de votre quartier ! Suggérez des attractions naturelles, restaurants, événements culturels ou secrets artisanaux situés à proximité immédiate de votre hôtel. Ces points d'intérêt figureront sur les <strong className="text-white">Guides de voyage d'Antsirabe</strong> avec la mention <span className="text-indigo-400 font-bold">"Suggéré par {hotel.name}"</span> !
              </p>

              <form onSubmit={(e) => {
                e.preventDefault();
                if (!newPoiTitle.trim() || !newPoiDesc.trim()) {
                  alert('Veuillez remplir au moins le titre et la description de votre recommandation.');
                  return;
                }
                if (onAddPOI) {
                  onAddPOI({
                    id: 'poi_contributed_' + Math.random().toString(36).substring(2, 7),
                    title: newPoiTitle,
                    category: newPoiCategory,
                    description: newPoiDesc,
                    address: newPoiAddress || hotel.address,
                    photo: newPoiPhoto || 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80',
                    contributedBy: {
                      hotelId: hotel.id,
                      hotelName: hotel.name
                    },
                    likes: 0,
                    likedBy: [],
                    createdAt: new Date().toISOString().split('T')[0]
                  });
                  alert('Merci ! Votre recommandation de point d’intérêt a été publiée avec succès sur le Guide Public.');
                  setNewPoiTitle('');
                  setNewPoiDesc('');
                  setNewPoiAddress('');
                  setNewPoiPhoto('');
                } else {
                  alert('Erreur: callback onAddPOI non configuré.');
                }
              }} className="space-y-4 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-1">Titre de l'Attrait / Place</label>
                    <input 
                      type="text" 
                      value={newPoiTitle}
                      onChange={(e) => setNewPoiTitle(e.target.value)}
                      required
                      placeholder="Ex: La Source Thermale Ranomafana"
                      className="w-full bg-slate-900 border border-slate-800 rounded-sm px-3 py-2 text-xs text-white outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-1">Catégorie</label>
                    <select
                      value={newPoiCategory}
                      onChange={(e) => setNewPoiCategory(e.target.value as any)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-sm px-3 py-2 text-xs text-white outline-none focus:border-indigo-500"
                    >
                      <option value="attraction">🏛️ Attraction Touristique</option>
                      <option value="restaurant">🍽️ Restaurant / Salon de thé</option>
                      <option value="event">📅 Événement Local / Festival</option>
                      <option value="culture">✨ Culture / Artisanat</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-1">Adresse exacte / Distance</label>
                    <input 
                      type="text" 
                      value={newPoiAddress}
                      onChange={(e) => setNewPoiAddress(e.target.value)}
                      placeholder="Ex: À 500m à pied de notre réception"
                      className="w-full bg-slate-900 border border-slate-800 rounded-sm px-3 py-2 text-xs text-white outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-1">URL de la Photo (Optionnel)</label>
                    <input 
                      type="text" 
                      value={newPoiPhoto}
                      onChange={(e) => setNewPoiPhoto(e.target.value)}
                      placeholder="https://..."
                      className="w-full bg-slate-900 border border-slate-800 rounded-sm px-3 py-2 text-xs text-white outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-1">Description / Pourquoi le recommander ?</label>
                  <textarea 
                    value={newPoiDesc}
                    onChange={(e) => setNewPoiDesc(e.target.value)}
                    required
                    rows={3}
                    placeholder="Pourquoi vos voyageurs aiment cet endroit ? Décrivez l'ambiance, les tarifs et l'accès..."
                    className="w-full bg-slate-900 border border-slate-800 rounded-sm px-3 py-2 text-xs text-white outline-none focus:border-indigo-500 resize-none"
                  ></textarea>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase tracking-widest text-[10px] rounded-sm transition flex items-center gap-1.5 shadow-sm"
                  >
                    <Plus size={13} />
                    Soumettre la recommandation
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* VIEW 3: ROOMS MANAGER (Module 5 Rooms) */}
        {activeTab === 'rooms' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">Inventaire d’hébergement</span>
                <h3 className="text-xl font-bold uppercase tracking-wider text-white mt-1">Gestion des Chambres</h3>
              </div>
              <button
                onClick={() => setShowAddRoom(!showAddRoom)}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase tracking-widest text-[10px] rounded-sm transition flex items-center gap-1.5"
              >
                <Plus size={14} />
                Nouvelle Chambre
              </button>
            </div>

            {/* Form Add Room Overlay */}
            {showAddRoom && (
              <form onSubmit={handleCreateRoom} className="bg-slate-950 p-5 rounded-sm border-2 border-indigo-500/20 space-y-4">
                <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block">Ajouter un type de chambre</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-1">Désignation (Type)</label>
                    <input 
                      type="text" 
                      value={newRoomType}
                      onChange={(e) => setNewRoomType(e.target.value)}
                      required
                      placeholder="Ex: Suite Deluxe Spa"
                      className="w-full bg-slate-900 border border-slate-800 rounded-sm px-3 py-2 text-xs text-white outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-1">Prix par nuit (Ar)</label>
                    <input 
                      type="number" 
                      value={newRoomPrice}
                      onChange={(e) => setNewRoomPrice(Number(e.target.value))}
                      required
                      className="w-full bg-slate-900 border border-slate-800 rounded-sm px-3 py-2 text-xs text-white outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-1">Capacité maximale</label>
                    <select
                      value={newRoomCapacity}
                      onChange={(e) => setNewRoomCapacity(Number(e.target.value))}
                      className="w-full bg-slate-900 border border-slate-800 rounded-sm px-3 py-2 text-xs text-white outline-none focus:border-indigo-500"
                    >
                      <option value={1}>1 personne</option>
                      <option value={2}>2 personnes</option>
                      <option value={3}>3 personnes</option>
                      <option value={4}>4 personnes</option>
                      <option value={6}>Grande famille (6)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-1">Description courte & équipements</label>
                  <input 
                    type="text" 
                    value={newRoomDesc}
                    onChange={(e) => setNewRoomDesc(e.target.value)}
                    required
                    className="w-full bg-slate-900 border border-slate-800 rounded-sm px-3 py-2 text-xs text-white outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="flex gap-2 justify-end">
                  <button type="button" onClick={() => setShowAddRoom(false)} className="px-4 py-2 bg-slate-900 hover:bg-slate-800 rounded-sm text-xs font-bold uppercase tracking-wider text-[10px]">Annuler</button>
                  <button type="submit" className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-sm text-xs font-bold uppercase tracking-wider text-[10px] shadow-sm">Ajouter</button>
                </div>
              </form>
            )}

            {/* Rooms List Table */}
            <div className="bg-slate-950 rounded-sm border-2 border-slate-800 overflow-hidden">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                    <th className="p-4 border-b border-slate-800">Désignation Chambre</th>
                    <th className="p-4 border-b border-slate-800">Capacité</th>
                    <th className="p-4 border-b border-slate-800">Tarif de Référence</th>
                    <th className="p-4 border-b border-slate-800">Statut calendrier</th>
                    <th className="p-4 text-right border-b border-slate-800">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  {rooms.map(room => (
                    <tr key={room.id} className="hover:bg-slate-900/40">
                      <td className="p-4">
                        <strong className="text-white font-bold">{room.type}</strong>
                        <p className="text-[10px] text-slate-500 mt-0.5 max-w-sm truncate uppercase tracking-wider">{room.description}</p>
                      </td>
                      <td className="p-4 font-mono font-medium">Max {room.capacity} pers.</td>
                      <td className="p-4 font-mono font-bold text-indigo-400">{formatMoney(room.price)}</td>
                      <td className="p-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm text-[10px] font-bold uppercase tracking-wider ${
                          room.availability ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-sm ${room.availability ? 'bg-emerald-400' : 'bg-rose-400'}`}></span>
                          {room.availability ? 'Disponible en ligne' : 'Bloquée'}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => handleToggleRoomAvailability(room)}
                          className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold border border-slate-800 rounded-sm text-[9px] uppercase tracking-wider transition"
                        >
                          {room.availability ? 'Bloquer' : 'Libérer'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* VIEW 4: BOOKINGS LISTS (Module 5 Bookings) */}
        {activeTab === 'bookings' && (
          <div className="space-y-6">
            <div>
              <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">Séjours planifiés</span>
              <h3 className="text-xl font-bold uppercase tracking-wider text-white mt-1">Réservations Clients</h3>
            </div>

            <div className="bg-slate-950 rounded-sm border-2 border-slate-800 overflow-hidden">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                    <th className="p-4 border-b border-slate-800">Réf / Client</th>
                    <th className="p-4 border-b border-slate-800">Chambre sélectionnée</th>
                    <th className="p-4 border-b border-slate-800">Dates / Nuits</th>
                    <th className="p-4 border-b border-slate-800">Méthode & Montant</th>
                    <th className="p-4 border-b border-slate-800">Statut</th>
                    <th className="p-4 text-right border-b border-slate-800">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  {hotelBookings.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-10 text-center text-slate-500 italic">Aucune réservation de touristes reçue à ce jour.</td>
                    </tr>
                  ) : (
                    hotelBookings.map(b => (
                      <tr key={b.id} className="hover:bg-slate-900/40">
                        <td className="p-4">
                          <span className="font-mono text-[9px] font-bold text-slate-500">#{b.id.toUpperCase()}</span>
                          <strong className="text-white block font-bold mt-0.5">{b.clientName}</strong>
                          <span className="text-[10px] text-slate-400 block">{b.clientEmail}</span>
                        </td>
                        <td className="p-4 font-bold text-[10px] uppercase tracking-wide text-indigo-400">{b.roomType}</td>
                        <td className="p-4 font-mono uppercase text-[10px] text-slate-400">
                          <span>Du {b.dates.from} au {b.dates.to}</span>
                        </td>
                        <td className="p-4">
                          <strong className="text-emerald-400 font-bold block font-mono">{formatMoney(b.amount)}</strong>
                          <span className="text-[9px] text-slate-500 uppercase font-mono">{b.paymentMethod}</span>
                        </td>
                        <td className="p-4">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-sm text-[10px] font-bold uppercase tracking-wider ${
                            b.status === 'confirmed' ? 'bg-emerald-500/20 text-emerald-400' : b.status === 'pending' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-rose-500/20 text-rose-400'
                          }`}>
                            {b.status === 'confirmed' ? 'Confirmé' : b.status === 'pending' ? 'En attente' : 'Annulé'}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          {b.status === 'pending' && (
                            <div className="flex gap-1.5 justify-end">
                              <button
                                onClick={() => onUpdateBookingStatus(b.id, 'confirmed')}
                                className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-sm text-[9px] uppercase tracking-wider transition shadow-sm"
                              >
                                Confirmer
                              </button>
                              <button
                                onClick={() => onUpdateBookingStatus(b.id, 'cancelled')}
                                className="px-2.5 py-1.5 bg-rose-600/20 hover:bg-rose-600/40 text-rose-400 font-bold rounded-sm text-[9px] uppercase tracking-wider transition"
                              >
                                Annuler
                              </button>
                            </div>
                          )}
                          {b.status === 'confirmed' && (
                            <span className="text-[9px] text-emerald-400 font-bold uppercase tracking-widest">Prêt pour accueil</span>
                          )}
                          {b.status === 'cancelled' && (
                            <span className="text-[9px] text-rose-400 font-bold uppercase tracking-widest">Fermé</span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* VIEW 5: CHAT CENTER (Module 5 Chat) */}
        {activeTab === 'chat' && (
          <div className="space-y-6">
            <div>
              <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">Relation client</span>
              <h3 className="text-xl font-bold uppercase tracking-wider text-white mt-1">Messagerie Directe</h3>
            </div>

            <div className="bg-slate-950 rounded-sm border-2 border-slate-800 overflow-hidden grid grid-cols-1 md:grid-cols-3 h-[450px]">
              
              {/* Senders Left List */}
              <div className="border-r border-slate-800 p-4 space-y-3 overflow-y-auto">
                <span className="text-[9px] uppercase tracking-widest font-extrabold text-slate-500 block">Discussions actives</span>
                
                {touristChats.length === 0 ? (
                  <p className="text-xs text-slate-600 leading-relaxed uppercase tracking-wide">Aucun message reçu. Lancez le chat sur la fiche de l'hôtel depuis le site public pour tester !</p>
                ) : (
                  touristChats.map(item => (
                    <div 
                      key={item.id}
                      onClick={() => setActiveTouristId(item.id)}
                      className={`p-3 rounded-sm cursor-pointer border transition ${
                        activeTouristId === item.id 
                          ? 'bg-indigo-600 text-white border-indigo-500 font-bold' 
                          : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-900/60'
                      }`}
                    >
                      <strong className="text-xs block uppercase tracking-wide">{item.name}</strong>
                      <span className="text-[9px] block uppercase tracking-widest opacity-80 mt-0.5">Touriste actif</span>
                    </div>
                  ))
                )}
              </div>

              {/* Chat View Pane */}
              <div className="md:col-span-2 flex flex-col justify-between h-full bg-slate-900/40">
                {activeTouristId ? (
                  <>
                    {/* Log area */}
                    <div className="p-4 flex-1 overflow-y-auto space-y-3 flex flex-col justify-end text-xs">
                      {activeChatLogs.map(msg => (
                        <div 
                          key={msg.id}
                          className={`max-w-[70%] p-2.5 rounded-sm border ${
                            msg.senderRole === 'hotelier'
                              ? 'bg-indigo-600 border-indigo-500 text-white self-end font-bold'
                              : 'bg-slate-950 border-slate-800 text-white self-start'
                          }`}
                        >
                          <p className="leading-relaxed">{msg.content}</p>
                        </div>
                      ))}
                    </div>

                    {/* Chat reply trigger form */}
                    <form onSubmit={handleSendReply} className="p-3 border-t border-slate-800 flex gap-2 bg-slate-950">
                      <input 
                        type="text" 
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Répondre au touriste..."
                        className="flex-1 bg-slate-900 border border-slate-800 rounded-sm px-3.5 text-xs text-white outline-none focus:border-indigo-500"
                      />
                      <button type="submit" className="p-2.5 bg-indigo-600 text-white rounded-sm hover:bg-indigo-700 transition">
                        <Send size={14} />
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center p-10 text-center h-full space-y-2 text-xs text-slate-500 uppercase tracking-widest">
                    <MessageSquare size={32} className="text-slate-700 animate-pulse" />
                    <span>Sélectionnez un touriste pour entamer la discussion.</span>
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* VIEW 6: ABONNEMENT UPGRADE (Startup focus) */}
        {activeTab === 'subscription' && (
          <div className="space-y-6">
            <div>
              <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">Modèle d'affaires</span>
              <h3 className="text-xl font-bold uppercase tracking-wider text-white mt-1">Gestion de l’Abonnement</h3>
            </div>

            {/* Current status detail */}
            <div className="bg-slate-950 p-6 rounded-sm border-2 border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex gap-4 items-center">
                <div className="bg-indigo-600 text-white p-4 rounded-sm">
                  <Award size={32} />
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-widest">Abonnement actif</span>
                  <h4 className="text-base font-bold text-white uppercase tracking-wider">OFFRE {hotel.subscription.type}</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Expire le {hotel.subscription.expiryDate} (Renouvellement automatique)</p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[9px] text-slate-500 block uppercase tracking-widest">Tarif mensuel :</span>
                <span className="text-2xl font-black text-indigo-400 font-mono">{formatMoney(hotel.subscription.pricePerMonth)}</span>
                <span className="text-xs text-slate-400 uppercase font-bold">/ mois</span>
              </div>
            </div>

            {/* Price Plan matrix selections */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Basic */}
              <div className={`bg-slate-950 p-5 rounded-sm border-2 flex flex-col justify-between ${hotel.subscription.type === 'basic' ? 'border-indigo-600' : 'border-slate-800'}`}>
                <div className="space-y-4">
                  <span className="text-xs text-slate-400 font-bold tracking-widest block uppercase">Plan Basique</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-black text-white font-mono">50 000 Ar</span>
                    <span className="text-xs text-slate-500 font-bold">/ mois</span>
                  </div>
                  <ul className="text-xs text-slate-400 space-y-2.5 pt-3 border-t border-slate-900 leading-relaxed uppercase tracking-wider text-[10px]">
                    <li className="flex items-center gap-2"><Check size={14} className="text-indigo-500" /> Page de présentation standard</li>
                    <li className="flex items-center gap-2"><Check size={14} className="text-indigo-500" /> Galerie photo limitée à 10 images</li>
                    <li className="flex items-center gap-2"><Check size={14} className="text-indigo-500" /> Système de réservation basique</li>
                    <li className="flex items-center gap-2 text-slate-600"><XCircle size={14} /> Statistiques avancées désactivées</li>
                    <li className="flex items-center gap-2 text-slate-600"><XCircle size={14} /> Pas de promotion page d’accueil</li>
                  </ul>
                </div>
                <button
                  disabled={hotel.subscription.type === 'basic'}
                  onClick={() => handleUpgradePlan('basic')}
                  className="w-full py-2.5 bg-slate-900 text-slate-400 rounded-sm text-xs font-bold uppercase tracking-widest mt-6 disabled:opacity-50 transition"
                >
                  {hotel.subscription.type === 'basic' ? 'Votre offre actuelle' : 'Revenir au plan standard'}
                </button>
              </div>

              {/* Premium */}
              <div className={`bg-slate-950 p-5 rounded-sm border-2 flex flex-col justify-between relative ${hotel.subscription.type === 'premium' ? 'border-indigo-600' : 'border-slate-800'}`}>
                <div className="space-y-4">
                  <span className="text-xs text-slate-400 font-bold tracking-widest block uppercase">Plan Premium</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-black text-white font-mono">80 000 Ar</span>
                    <span className="text-xs text-slate-500 font-bold">/ mois</span>
                  </div>
                  <ul className="text-xs text-slate-400 space-y-2.5 pt-3 border-t border-slate-900 leading-relaxed uppercase tracking-wider text-[10px]">
                    <li className="flex items-center gap-2"><Check size={14} className="text-indigo-500" /> Page hôtel avancée haut de gamme</li>
                    <li className="flex items-center gap-2"><Check size={14} className="text-indigo-500" /> Galerie photo étendue à 30 images</li>
                    <li className="flex items-center gap-2"><Check size={14} className="text-indigo-500" /> Réservations prioritaires directes</li>
                    <li className="flex items-center gap-2"><Check size={14} className="text-indigo-500" /> Statistiques d'audience & clics</li>
                    <li className="flex items-center gap-2 text-slate-600"><XCircle size={14} /> Pas de mise en avant page d’accueil</li>
                  </ul>
                </div>
                <button
                  disabled={hotel.subscription.type === 'premium'}
                  onClick={() => handleUpgradePlan('premium')}
                  className="w-full py-2.5 bg-indigo-600 text-white rounded-sm text-xs font-bold uppercase tracking-widest mt-6 disabled:opacity-50 transition shadow-sm"
                >
                  {hotel.subscription.type === 'premium' ? 'Votre offre actuelle' : 'Prendre l’offre Premium'}
                </button>
              </div>

              {/* Elite */}
              <div className={`bg-slate-950 p-5 rounded-sm border-2 flex flex-col justify-between relative ${hotel.subscription.type === 'elite' ? 'border-indigo-600 shadow-md' : 'border-slate-800'}`}>
                <span className="absolute -top-3 right-4 bg-gradient-to-r from-indigo-500 to-indigo-700 text-white font-black text-[9px] px-2.5 py-1 rounded-sm uppercase tracking-wider shadow">BEST-SELLER</span>
                <div className="space-y-4">
                  <span className="text-xs text-indigo-400 font-bold tracking-widest block uppercase flex items-center gap-1">
                    <Sparkles size={12} />
                    Plan Élite
                  </span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-black text-white font-mono">120 000 Ar</span>
                    <span className="text-xs text-slate-500 font-bold">/ mois</span>
                  </div>
                  <ul className="text-xs text-slate-300 space-y-2.5 pt-3 border-t border-slate-900 leading-relaxed uppercase tracking-wider text-[10px]">
                    <li className="flex items-center gap-2"><Check size={14} className="text-indigo-500" /> Toutes les options Premium</li>
                    <li className="flex items-center gap-2"><Check size={14} className="text-indigo-500" /> Mise en page personnalisée Élite</li>
                    <li className="flex items-center gap-2 font-bold text-indigo-400"><Check size={14} /> Badge Partenaire Élite d'exception</li>
                    <li className="flex items-center gap-2 font-bold text-indigo-400"><Check size={14} /> Promotion bannières de page d’accueil</li>
                    <li className="flex items-center gap-2"><Check size={14} className="text-indigo-500" /> Frais de commission réduits à 5%</li>
                  </ul>
                </div>
                <button
                  disabled={hotel.subscription.type === 'elite'}
                  onClick={() => handleUpgradePlan('elite')}
                  className="w-full py-2.5 bg-indigo-600 text-white hover:bg-indigo-700 rounded-sm text-xs font-black uppercase tracking-widest mt-6 disabled:bg-slate-900 disabled:text-slate-400 transition"
                >
                  {hotel.subscription.type === 'elite' ? 'Votre offre active' : 'Passer à l’excellence Élite'}
                </button>
              </div>

            </div>

            {/* Referrals & Discounts Panel */}
            <div className="bg-slate-950 p-6 rounded-sm border border-slate-800 space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-indigo-400" />
                <h4 className="text-sm font-bold uppercase tracking-wider text-white">Programme de Parrainage Hôtelier & Réductions</h4>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                Chaque hôtel partenaire dispose d'un code de parrainage. Partagez-le avec d'autres hôteliers d'Antsirabe pour les aider à se digitaliser. Lorsqu'un nouvel hôtel s'inscrit en utilisant votre code, <strong className="text-white">vous et l'hôtel parrainé bénéficiez de 20% de réduction immédiate</strong> sur vos abonnements mensuels respectifs pendant 3 mois !
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                {/* 1. Show Own Code */}
                <div className="bg-slate-900 p-4 border border-slate-800 rounded-sm">
                  <span className="text-[9px] text-slate-500 block uppercase tracking-widest font-bold">Votre code hôtelier de parrainage</span>
                  <div className="flex items-center justify-between mt-1">
                    <code className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest">{hotel.referralCode || `${hotel.name.toUpperCase().replace(/[^A-Z0-9]/g, '').substring(0, 10)}-REF`}</code>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(hotel.referralCode || `${hotel.name.toUpperCase().replace(/[^A-Z0-9]/g, '').substring(0, 10)}-REF`);
                        alert('Code copié ! Partagez-le avec vos collègues hôteliers.');
                      }}
                      className="text-[10px] text-indigo-400 hover:text-white underline font-bold"
                    >
                      Copier le code
                    </button>
                  </div>
                </div>

                {/* 2. Enter a referral code */}
                <div className="bg-slate-900 p-4 border border-slate-800 rounded-sm">
                  <span className="text-[9px] text-slate-500 block uppercase tracking-widest font-bold">Appliquer un code parrain</span>
                  
                  {hotel.subscriptionDiscount?.active ? (
                    <div className="mt-2 text-xs text-emerald-400 font-bold flex items-center gap-1.5">
                      <CheckCircle size={14} />
                      Code parrain actif (-20% de réduction !) par {hotel.subscriptionDiscount.referrerName}
                    </div>
                  ) : (
                    <div className="mt-2 flex gap-2">
                      <input 
                        type="text"
                        placeholder="Ex: HOTEL-XYZ-REF"
                        id="hotel_referrer_input"
                        className="flex-1 bg-slate-950 border border-slate-800 rounded-sm px-3 py-1.5 text-xs text-white outline-none focus:border-indigo-500 uppercase tracking-wider"
                      />
                      <button
                        onClick={() => {
                          const val = (document.getElementById('hotel_referrer_input') as HTMLInputElement)?.value;
                          if (val && val.trim()) {
                            if (onApplyHotelReferral) {
                              const success = onApplyHotelReferral(val.trim());
                              if (success) {
                                alert('Code parrain appliqué avec succès ! Vous bénéficiez de 20% de remise sur votre abonnement pendant 3 mois.');
                              } else {
                                alert('Code de parrainage invalide ou introuvable.');
                              }
                            } else {
                              alert('Code parrain appliqué et simulé avec succès ! (20% de réduction activée)');
                            }
                          } else {
                            alert('Veuillez saisir un code de parrainage.');
                          }
                        }}
                        className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-sm text-xs uppercase tracking-wider transition"
                      >
                        Activer
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>
        )}

        {/* VIEW 7: HOTEL BLOG MANAGEMENT */}
        {activeTab === 'blog' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">Marketing & Contenu</span>
                <h3 className="text-xl font-bold uppercase tracking-wider text-white mt-1">Actualités & Blog de l'Hôtel</h3>
              </div>
              <button
                onClick={() => setShowAddBlog(!showAddBlog)}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-sm text-xs uppercase tracking-widest flex items-center gap-1.5 transition"
              >
                <Plus size={14} />
                {showAddBlog ? 'Fermer le formulaire' : 'Rédiger une Actualité'}
              </button>
            </div>

            {showAddBlog && (
              <form onSubmit={handleCreateBlogPost} className="bg-slate-950 p-6 rounded-sm border-2 border-slate-800 space-y-4 text-xs">
                <h4 className="text-sm font-bold uppercase tracking-wider text-white">Publier un nouvel article</h4>
                
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Titre de l'Actualité</label>
                  <input
                    type="text"
                    required
                    value={newBlogTitle}
                    onChange={(e) => setNewBlogTitle(e.target.value)}
                    placeholder="Ex: Soirée feu de bois et violoncelle ce vendredi !"
                    className="w-full bg-slate-900 border border-slate-850 rounded-sm px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Accroche / Résumé court</label>
                  <input
                    type="text"
                    value={newBlogExcerpt}
                    onChange={(e) => setNewBlogExcerpt(e.target.value)}
                    placeholder="Ex: Rejoignez-nous pour une soirée inoubliable au coin du feu..."
                    className="w-full bg-slate-900 border border-slate-850 rounded-sm px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Photo d'illustration URL (Optionnel)</label>
                  <input
                    type="text"
                    value={newBlogPhoto}
                    onChange={(e) => setNewBlogPhoto(e.target.value)}
                    placeholder="Ex: https://images.unsplash.com/photo-..."
                    className="w-full bg-slate-900 border border-slate-850 rounded-sm px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Contenu de l'Article</label>
                  <textarea
                    required
                    value={newBlogContent}
                    onChange={(e) => setNewBlogContent(e.target.value)}
                    placeholder="Saisissez ici l'intégralité du texte ou de l'annonce..."
                    className="w-full bg-slate-900 border border-slate-850 rounded-sm px-3.5 py-2 text-xs text-white outline-none focus:border-indigo-500 h-36 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-sm text-xs font-bold uppercase tracking-wider transition"
                >
                  Mettre en ligne sur ma Fiche
                </button>
              </form>
            )}

            {/* List of published blog posts */}
            <div className="bg-slate-950 p-6 rounded-sm border-2 border-slate-800 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-white">Articles et Actualités déjà en ligne</h4>
              
              {!hotel.blogs || hotel.blogs.length === 0 ? (
                <p className="text-xs text-slate-500 italic text-center py-8">
                  Vous n'avez pas encore publié d'actualités. Utilisez le bouton ci-dessus pour rédiger votre premier contenu !
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {hotel.blogs.map(post => (
                    <div key={post.id} className="bg-slate-900 border border-slate-850 rounded-sm overflow-hidden flex flex-col justify-between">
                      <img src={post.photo} alt={post.title} className="h-32 w-full object-cover" />
                      <div className="p-4 space-y-2">
                        <span className="text-[9px] font-mono font-bold text-slate-500">{post.createdAt}</span>
                        <h5 className="font-bold text-white text-xs uppercase truncate">{post.title}</h5>
                        <p className="text-[10px] text-slate-400 line-clamp-3 leading-relaxed">{post.excerpt}</p>
                      </div>
                      <div className="px-4 py-2.5 bg-slate-950 border-t border-slate-850 text-right">
                        <button
                          onClick={() => {
                            const filtered = (hotel.blogs || []).filter(b => b.id !== post.id);
                            onUpdateHotel({
                              ...hotel,
                              blogs: filtered
                            });
                            alert('Article retiré du site avec succès !');
                          }}
                          className="text-[9px] text-rose-400 hover:text-rose-300 font-bold uppercase tracking-wider"
                        >
                          Supprimer
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

      </main>

    </div>
  );
}
