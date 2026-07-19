/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Hotel, Booking, Review, SubscriptionType, GuideProfile } from '../types';
import { 
  ShieldCheck, Users, Hotel as HotelIcon, Landmark, Mail, Megaphone, 
  Settings, Check, X, AlertTriangle, Trash, ShieldAlert, BadgePercent, 
  BarChart, TrendingUp, DollarSign, CalendarCheck, Sparkles, Filter, MailCheck 
} from 'lucide-react';

interface AdminDashboardProps {
  hotels: Hotel[];
  bookings: Booking[];
  reviews: Review[];
  guides?: GuideProfile[];
  onUpdateHotelStatus: (id: string, status: 'approved' | 'suspended') => void;
  onUpdateHotelPromotion: (id: string, isPromoted: boolean) => void;
  onModerateReview: (id: string, status: 'approved' | 'flagged' | 'deleted') => void;
  onApproveSubscription?: (targetType: 'hotel' | 'guide', targetId: string) => void;
}

export default function AdminDashboard({
  hotels,
  bookings,
  reviews,
  guides = [],
  onUpdateHotelStatus,
  onUpdateHotelPromotion,
  onModerateReview,
  onApproveSubscription
}: AdminDashboardProps) {
  // Navigation / Admin Tabs
  const [activeTab, setActiveTab] = useState<'finance' | 'directory' | 'subscriptions' | 'moderation' | 'marketing'>('finance');

  // Marketing states
  const [newsletterSubject, setNewsletterSubject] = useState('Offres Spéciales d’Hiver à Antsirabe ! ❄️');
  const [newsletterBody, setNewsletterBody] = useState('Découvrez l’Hôtel des Thermes et le Plumeria Hotel au meilleur tarif sur Antsirabe Hotels Connect...');
  const [newsletterSent, setNewsletterSent] = useState(false);

  // Moderate reviews lists
  const pendingOrFlaggedReviews = useMemo(() => {
    return reviews.filter(r => r.status === 'flagged' || r.status === 'pending');
  }, [reviews]);

  // Money Formatting
  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'MGA', maximumFractionDigits: 0 })
      .format(amount)
      .replace('MGA', 'Ar');
  };

  // Calculations for Financial Dashboard (Module 6)
  const financialStats = useMemo(() => {
    const activeHotels = hotels.filter(h => h.status === 'approved');
    const basicCount = activeHotels.filter(h => h.subscription.type === 'basic').length;
    const premiumCount = activeHotels.filter(h => h.subscription.type === 'premium').length;
    const eliteCount = activeHotels.filter(h => h.subscription.type === 'elite').length;

    // Monthly subscription MRR calculation:
    // Basic: 50,000 Ar, Premium: 80,000 Ar, Elite: 120,000 Ar
    const monthlyMRR = (basicCount * 50000) + (premiumCount * 80000) + (eliteCount * 120000);
    const projectedAnnualRevenue = monthlyMRR * 12;

    // Transaction commissions earned (from bookings with 'confirmed' status)
    const confirmedBookings = bookings.filter(b => b.status === 'confirmed');
    const totalCommissionsEarned = confirmedBookings.reduce((sum, b) => sum + b.commissionAmount, 0);
    const grossBookingsVolume = confirmedBookings.reduce((sum, b) => sum + b.amount, 0);

    return {
      totalHotels: hotels.length,
      activeCount: activeHotels.length,
      pendingCount: hotels.filter(h => h.status === 'pending').length,
      suspendedCount: hotels.filter(h => h.status === 'suspended').length,
      basicCount,
      premiumCount,
      eliteCount,
      monthlyMRR,
      projectedAnnualRevenue,
      totalCommissionsEarned,
      grossBookingsVolume,
      confirmedBookingsCount: confirmedBookings.length
    };
  }, [hotels, bookings]);

  // Handle Newsletter dispatch simulation
  const handleSendNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterSubject.trim() || !newsletterBody.trim()) return;
    setNewsletterSent(true);
    setTimeout(() => {
      alert(`Newsletter envoyée avec succès à 1 458 touristes abonnés d’Antsirabe Hotels Connect !`);
      setNewsletterSent(false);
      setNewsletterSubject('');
      setNewsletterBody('');
    }, 1500);
  };

  return (
    <div className="bg-slate-900 min-h-screen text-slate-100 flex flex-col md:flex-row font-sans">
      
      {/* Sidebar Controls (Admin Dashboard) */}
      <aside className="w-full md:w-64 bg-slate-950 border-b md:border-b-0 md:border-r border-slate-800 p-5 space-y-6 flex flex-col shrink-0">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-400 font-mono">PLATEFORME BACKOFFICE</span>
          <h3 className="text-xs font-bold uppercase tracking-widest text-white mt-1 flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-indigo-500" />
            CONSOLE SUPERADMIN
          </h3>
          <span className="text-[9px] text-slate-500 block uppercase tracking-wider mt-1">Antsirabe Hotels Connect</span>
        </div>

        {/* Sidebar Menu Links */}
        <nav className="space-y-1.5 flex-1">
          <button
            onClick={() => setActiveTab('finance')}
            className={`w-full text-left px-3.5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition ${
              activeTab === 'finance' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-300 hover:bg-slate-900'
            }`}
          >
            <Landmark size={14} />
            Finance & Projections
          </button>
          
          <button
            onClick={() => setActiveTab('directory')}
            className={`w-full text-left px-3.5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition ${
              activeTab === 'directory' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-300 hover:bg-slate-900'
            }`}
          >
            <HotelIcon size={14} />
            Hôtels Partenaires ({hotels.length})
          </button>

          <button
            onClick={() => setActiveTab('subscriptions')}
            className={`w-full text-left px-3.5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition ${
              activeTab === 'subscriptions' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-300 hover:bg-slate-900'
            }`}
          >
            <CalendarCheck size={14} />
            Abos & Cotisations
          </button>

          <button
            onClick={() => setActiveTab('moderation')}
            className={`w-full text-left px-3.5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition ${
              activeTab === 'moderation' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-300 hover:bg-slate-900'
            }`}
          >
            <ShieldAlert size={14} />
            Modération Avis ({pendingOrFlaggedReviews.length})
          </button>

          <button
            onClick={() => setActiveTab('marketing')}
            className={`w-full text-left px-3.5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition ${
              activeTab === 'marketing' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-300 hover:bg-slate-900'
            }`}
          >
            <Megaphone size={14} />
            Outils Marketing
          </button>
        </nav>

        {/* Quick System KPI capsule */}
        <div className="bg-slate-900 p-3.5 rounded-sm border border-slate-800 text-[10px] space-y-1.5">
          <span className="text-slate-400 font-extrabold uppercase tracking-wider block">MRR PLATEFORME :</span>
          <span className="text-indigo-400 font-bold font-mono text-sm block">{formatMoney(financialStats.monthlyMRR)}</span>
          <span className="text-[9px] text-slate-500 block uppercase tracking-wide leading-tight">Généré par les 15 abonnements</span>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className="flex-1 p-6 sm:p-8 space-y-6 overflow-y-auto">
        
        {/* VIEW 1: FINANCIALS & PROJECTED GROW_CHARTS (Module 6 Financial Dashboard) */}
        {activeTab === 'finance' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">Analyses comptables</span>
                <h3 className="text-xl font-bold uppercase tracking-wider text-white mt-1">Tableau de Bord Financier</h3>
              </div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-sm">Devise de calcul : Ariary (Ar)</span>
            </div>

            {/* General financial KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-950 p-5 rounded-sm border-2 border-slate-800 space-y-2">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest flex items-center gap-1">
                  <DollarSign size={11} className="text-indigo-500" /> MRR Récurrent Mensuel
                </span>
                <span className="text-xl font-bold font-mono text-white block">{formatMoney(financialStats.monthlyMRR)}</span>
                <span className="text-[9px] text-slate-500 block uppercase tracking-wider leading-none">Revenus fixes abonnements</span>
              </div>

              <div className="bg-slate-950 p-5 rounded-sm border-2 border-slate-800 space-y-2">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest flex items-center gap-1">
                  <TrendingUp size={11} className="text-emerald-500" /> Projection Annuelle ARR
                </span>
                <span className="text-xl font-bold font-mono text-emerald-400 block">{formatMoney(financialStats.projectedAnnualRevenue)}</span>
                <span className="text-[9px] text-slate-500 block uppercase tracking-wider leading-none">MRR × 12 mois sans expansion</span>
              </div>

              <div className="bg-slate-950 p-5 rounded-sm border-2 border-slate-800 space-y-2">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest flex items-center gap-1">
                  <BadgePercent size={11} className="text-indigo-500" /> Commissions de Réservation
                </span>
                <span className="text-xl font-bold font-mono text-indigo-400 block">{formatMoney(financialStats.totalCommissionsEarned)}</span>
                <span className="text-[9px] text-slate-500 block uppercase tracking-wider leading-none">Commission cumulative (5% - 10%)</span>
              </div>

              <div className="bg-slate-950 p-5 rounded-sm border-2 border-slate-800 space-y-2">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest flex items-center gap-1">
                  <Users size={11} className="text-indigo-400" /> Volume d’Affaires Global (GMV)
                </span>
                <span className="text-xl font-bold font-mono text-white block">{formatMoney(financialStats.grossBookingsVolume)}</span>
                <span className="text-[9px] text-slate-500 block uppercase tracking-wider leading-none">Total transactions confirmées hôteliers</span>
              </div>
            </div>

            {/* Dynamic SVG Revenue Projections Chart (Module 6 dashboard visual) */}
            <div className="bg-slate-950 p-6 rounded-sm border-2 border-slate-800 space-y-4">
              <div className="flex justify-between items-center flex-wrap gap-2">
                <h4 className="text-xs font-bold uppercase tracking-widest text-white flex items-center gap-1.5">
                  <BarChart size={15} className="text-indigo-500" />
                  Projections d’Évolution des Revenus (2026 - 2027)
                </h4>
                <div className="flex gap-4 text-[10px] font-bold uppercase tracking-widest">
                  <span className="flex items-center gap-1.5 text-indigo-500">
                    <span className="w-2.5 h-2.5 rounded-sm bg-indigo-500"></span> MRR Abonnements
                  </span>
                  <span className="flex items-center gap-1.5 text-emerald-500">
                    <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500"></span> Commissions Résas
                  </span>
                </div>
              </div>

              {/* Pure SVG responsive line bar chart */}
              <div className="w-full h-48 bg-slate-900/60 rounded-sm border border-slate-800/40 p-3 flex flex-col justify-between">
                <div className="flex-1 flex items-end justify-between gap-1 sm:gap-2 px-2 border-b border-slate-800 pb-2">
                  
                  {/* Month 1 */}
                  <div className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <div className="w-full flex gap-0.5 justify-center items-end h-[60%]">
                      <div className="w-2 sm:w-4 bg-indigo-600 rounded-t-sm h-[40%] text-center" title="Abonnements: 400k"></div>
                      <div className="w-2 sm:w-4 bg-emerald-500 rounded-t-sm h-[15%]" title="Commissions: 150k"></div>
                    </div>
                    <span className="text-[8px] font-mono text-slate-500">Jan 26</span>
                  </div>

                  {/* Month 2 */}
                  <div className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <div className="w-full flex gap-0.5 justify-center items-end h-[70%]">
                      <div className="w-2 sm:w-4 bg-indigo-600 rounded-t-sm h-[55%]" title="Abonnements: 550k"></div>
                      <div className="w-2 sm:w-4 bg-emerald-500 rounded-t-sm h-[20%]"></div>
                    </div>
                    <span className="text-[8px] font-mono text-slate-500">Mar 26</span>
                  </div>

                  {/* Month 3 */}
                  <div className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <div className="w-full flex gap-0.5 justify-center items-end h-[80%]">
                      <div className="w-2 sm:w-4 bg-indigo-600 rounded-t-sm h-[75%]" title="Abonnements: 750k"></div>
                      <div className="w-2 sm:w-4 bg-emerald-500 rounded-t-sm h-[30%]"></div>
                    </div>
                    <span className="text-[8px] font-mono text-slate-500">Mai 26</span>
                  </div>

                  {/* Month 4 (Current) */}
                  <div className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <div className="w-full flex gap-0.5 justify-center items-end h-full">
                      <div className="w-2 sm:w-4 bg-indigo-600 rounded-t-sm h-[80%]" title="Abonnements: 950k"></div>
                      <div className="w-2 sm:w-4 bg-emerald-500 rounded-t-sm h-[45%]" title="Commissions: 450k"></div>
                    </div>
                    <span className="text-[8px] font-mono text-indigo-400 font-bold">Jul 26 (En cours)</span>
                  </div>

                  {/* Month 5 (Projected) */}
                  <div className="flex-1 flex flex-col items-center gap-1 h-full justify-end opacity-70">
                    <div className="w-full flex gap-0.5 justify-center items-end h-full">
                      <div className="w-2 sm:w-4 bg-indigo-600/80 rounded-t-sm h-[90%]"></div>
                      <div className="w-2 sm:w-4 bg-emerald-500/80 rounded-t-sm h-[60%]"></div>
                    </div>
                    <span className="text-[8px] font-mono text-slate-500">Sep 26 *</span>
                  </div>

                  {/* Month 6 (Projected Expansion) */}
                  <div className="flex-1 flex flex-col items-center gap-1 h-full justify-end opacity-50">
                    <div className="w-full flex gap-0.5 justify-center items-end h-full">
                      <div className="w-2 sm:w-4 bg-indigo-600/60 rounded-t-sm h-[95%]"></div>
                      <div className="w-2 sm:w-4 bg-emerald-500/60 rounded-t-sm h-[75%]"></div>
                    </div>
                    <span className="text-[8px] font-mono text-slate-500">Nov 26 *</span>
                  </div>

                </div>
                <div className="flex justify-between items-center text-[9px] text-slate-500 pt-1 px-1 uppercase tracking-wider">
                  <span>* Données prévisionnelles d’expansion nationale (Antsirabe + Toamasina + Nosy Be)</span>
                  <span>Volume mensuel global moyen : ~2 400 000 Ar</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: HOTEL PARTNERS LIST MANAGER (Module 6 Hotels) */}
        {activeTab === 'directory' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">Registre des affiliés</span>
                <h3 className="text-xl font-bold uppercase tracking-wider text-white mt-1">Hôtels Partenaires</h3>
              </div>
              <div className="flex gap-2">
                <span className="text-[10px] uppercase font-bold tracking-widest bg-slate-950 text-slate-300 px-3 py-1.5 border border-slate-800 rounded-sm">Affiliés totaux : {hotels.length}</span>
              </div>
            </div>

            {/* Table of Partners */}
            <div className="bg-slate-950 rounded-sm border-2 border-slate-800 overflow-hidden">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                    <th className="p-4 border-b border-slate-800">Désignation</th>
                    <th className="p-4 border-b border-slate-800">Propriétaire enregistré</th>
                    <th className="p-4 border-b border-slate-800">Forfait Actif</th>
                    <th className="p-4 border-b border-slate-800">Promotion d'accueil</th>
                    <th className="p-4 border-b border-slate-800">Statut d'affiliation</th>
                    <th className="p-4 text-right border-b border-slate-800">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  {hotels.map(hotel => (
                    <tr key={hotel.id} className="hover:bg-slate-900/40">
                      <td className="p-4">
                        <strong className="text-white font-bold">{hotel.name}</strong>
                        <p className="text-[10px] text-slate-500 mt-0.5">{hotel.address.split(',')[0]}</p>
                      </td>
                      <td className="p-4">{hotel.ownerName}</td>
                      <td className="p-4">
                        <span className="uppercase font-bold text-indigo-400 text-[10px] font-mono">{hotel.subscription.type}</span>
                      </td>
                      <td className="p-4">
                        <span className={`inline-block px-2 py-0.5 rounded-sm text-[9px] font-bold ${
                          hotel.isPromoted ? 'bg-indigo-600 text-white animate-pulse' : 'bg-slate-800 text-slate-500'
                        }`}>
                          {hotel.isPromoted ? 'ÉLITE ACTIVE' : 'Inactif'}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-sm text-[10px] font-bold ${
                          hotel.status === 'approved' 
                            ? 'bg-emerald-500/10 text-emerald-400' 
                            : hotel.status === 'pending'
                            ? 'bg-indigo-500/10 text-indigo-400'
                            : 'bg-rose-500/10 text-rose-400'
                        }`}>
                          {hotel.status === 'approved' ? 'Validé' : hotel.status === 'pending' ? 'En attente' : 'Suspendu'}
                        </span>
                      </td>
                      <td className="p-4 text-right space-y-1.5 sm:space-y-0 sm:space-x-1.5">
                        {hotel.status === 'approved' ? (
                          <button
                            onClick={() => onUpdateHotelStatus(hotel.id, 'suspended')}
                            className="px-2.5 py-1.5 bg-rose-600/20 hover:bg-rose-600/40 text-rose-400 font-bold uppercase tracking-wider text-[9px] rounded-sm transition"
                          >
                            Suspendre
                          </button>
                        ) : (
                          <button
                            onClick={() => onUpdateHotelStatus(hotel.id, 'approved')}
                            className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold uppercase tracking-wider text-[9px] rounded-sm transition"
                          >
                            Activer
                          </button>
                        )}
                        
                        {/* Elite promotion toggle */}
                        {hotel.subscription.type === 'elite' && (
                          <button
                            onClick={() => onUpdateHotelPromotion(hotel.id, !hotel.isPromoted)}
                            className="px-2.5 py-1.5 bg-slate-900 border border-slate-800 text-indigo-400 hover:bg-slate-800 font-bold uppercase tracking-wider text-[9px] rounded-sm transition"
                          >
                            {hotel.isPromoted ? 'Retirer Promo' : 'Promouvoir'}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* VIEW 3: SUBSCRIPTIONS & ARREARS (Module 6 Subscription billing) */}
        {activeTab === 'subscriptions' && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">Comptes d’exploitation & Validations</span>
                <h3 className="text-xl font-bold uppercase tracking-wider text-white mt-1 font-serif">Gestion des Abonnements & Cotisations</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Validez les demandes de paiement des établissements et guides d'Antsirabe. Suivez les périodes d'essai (3 jours) et le droit de retard de paiement (5 jours de grâce).
                </p>
              </div>
              <div className="bg-amber-500/10 border border-amber-500/20 px-4 py-2.5 rounded-sm flex items-center gap-2 shrink-0">
                <AlertTriangle size={15} className="text-amber-500" />
                <div className="text-[10px] font-mono leading-tight">
                  <span className="text-white font-bold block">PÉRIODE DE GRÂCE : 5 JOURS</span>
                  <span className="text-slate-400 block">Autorisé pour tous les retards</span>
                </div>
              </div>
            </div>

            {/* SECTION A: HOTELS SUBSCRIBERS */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-sm bg-indigo-500"></span>
                <h4 className="text-xs font-black uppercase tracking-widest text-white">Abonnements des Hôteliers</h4>
              </div>

              <div className="bg-slate-950 rounded-sm border-2 border-slate-800 overflow-hidden">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-900 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                      <th className="p-4 border-b border-slate-800">Hôtel affilié / Gérant</th>
                      <th className="p-4 border-b border-slate-800">Forfait</th>
                      <th className="p-4 border-b border-slate-800">Tarif Mensuel</th>
                      <th className="p-4 border-b border-slate-800">Date d’inscription</th>
                      <th className="p-4 border-b border-slate-800">Ancienneté / Échéance</th>
                      <th className="p-4 border-b border-slate-800">État de Cotisation</th>
                      <th className="p-4 text-right border-b border-slate-800">Actions Administrateur</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-300">
                    {hotels.map(hotel => {
                      const startMs = Date.parse(hotel.subscription.startDate);
                      const nowMs = Date.now();
                      const elapsedDays = Math.floor((nowMs - startMs) / (1000 * 60 * 60 * 24)) || 0;

                      // Trial rule: 3 days trial. Then payment requested.
                      const isTrial = elapsedDays <= 3 && hotel.subscription.status !== 'active';
                      // Grace period of 5 days (days 4 to 8 are grace if not paid)
                      const isGracePeriod = elapsedDays > 3 && elapsedDays <= 8 && hotel.subscription.status !== 'active';
                      const isLate = elapsedDays > 8 && hotel.subscription.status !== 'active';

                      const isArrears = isLate || hotel.id === 'h13';

                      return (
                        <tr key={hotel.id} className="hover:bg-slate-900/40">
                          <td className="p-4">
                            <strong className="text-white font-bold">{hotel.name}</strong>
                            <span className="text-[10px] text-slate-500 block">Propriétaire : {hotel.ownerName}</span>
                          </td>
                          <td className="p-4">
                            <span className="uppercase font-bold text-indigo-400 text-[10px] font-mono">{hotel.subscription.type}</span>
                          </td>
                          <td className="p-4 font-mono font-bold text-white">{formatMoney(hotel.subscription.pricePerMonth)}</td>
                          <td className="p-4 text-slate-400">{hotel.subscription.startDate}</td>
                          <td className="p-4">
                            <span className="text-[10px] font-mono text-slate-400 block">Jours écoulés : {elapsedDays}j</span>
                            {isTrial && <span className="text-[9px] text-indigo-400 font-bold block">Période d'essai</span>}
                            {isGracePeriod && <span className="text-[9px] text-amber-500 font-bold block">Période de grâce (Reste {8 - elapsedDays}j)</span>}
                            {isLate && <span className="text-[9px] text-rose-500 font-bold block">Hors-délai dépassé !</span>}
                          </td>
                          <td className="p-4">
                            <div className="space-y-1">
                              {hotel.subscription.status === 'active' ? (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm text-[9px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                                  ABONNEMENT ACTIF
                                </span>
                              ) : isTrial ? (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm text-[9px] font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                                  ESSAI 3 JOURS
                                </span>
                              ) : isGracePeriod ? (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm text-[9px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
                                  EN RETARD (GRÂCE 5j)
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm text-[9px] font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse"></span>
                                  SUSPENDU (HORS-DÉLAI)
                                </span>
                              )}

                              {hotel.subscription.paymentRequested && (
                                <span className="block text-[8px] text-amber-400 font-black tracking-wider uppercase bg-amber-500/10 border border-amber-500/20 px-1 py-0.5 rounded-sm w-max">
                                  ⚠️ Virement déclaré
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="p-4 text-right">
                            {hotel.subscription.paymentRequested ? (
                              <button
                                onClick={() => onApproveSubscription?.('hotel', hotel.id)}
                                className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black uppercase tracking-wider text-[9px] rounded-sm transition shadow-sm"
                              >
                                Valider le Virement
                              </button>
                            ) : hotel.subscription.status !== 'active' ? (
                              <button
                                onClick={() => onApproveSubscription?.('hotel', hotel.id)}
                                className="px-2.5 py-1.5 bg-slate-900 border border-slate-800 text-slate-300 hover:text-white font-bold uppercase tracking-wider text-[9px] rounded-sm transition"
                              >
                                Forcer Activation
                              </button>
                            ) : (
                              <span className="text-[10px] text-slate-500 italic">Aucune action requise</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* SECTION B: TOURIST GUIDES SUBSCRIBERS */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-sm bg-indigo-500"></span>
                <h4 className="text-xs font-black uppercase tracking-widest text-white">Cotisations des Guides Touristiques</h4>
              </div>

              <div className="bg-slate-950 rounded-sm border-2 border-slate-800 overflow-hidden">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-900 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                      <th className="p-4 border-b border-slate-800">Guide</th>
                      <th className="p-4 border-b border-slate-800">Spécialité & Contact</th>
                      <th className="p-4 border-b border-slate-800">Abonnement Annuel</th>
                      <th className="p-4 border-b border-slate-800">Date d’inscription</th>
                      <th className="p-4 border-b border-slate-800">Ancienneté</th>
                      <th className="p-4 border-b border-slate-800">État Visibilité</th>
                      <th className="p-4 text-right border-b border-slate-800">Actions Administrateur</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-300">
                    {(!guides || guides.length === 0) ? (
                      <tr>
                        <td colSpan={7} className="p-6 text-center text-slate-500 italic uppercase text-[10px] tracking-widest">
                          Aucun compte guide enregistré pour le moment.
                        </td>
                      </tr>
                    ) : (
                      guides.map(guide => {
                        const startMs = Date.parse(guide.trialStartDate);
                        const nowMs = Date.now();
                        const elapsedDays = Math.floor((nowMs - startMs) / (1000 * 60 * 60 * 24)) || 0;

                        const isTrial = elapsedDays <= 3 && guide.subscriptionStatus !== 'active';
                        const isExpired = elapsedDays > 3 && guide.subscriptionStatus !== 'active';

                        return (
                          <tr key={guide.id} className="hover:bg-slate-900/40">
                            <td className="p-4 flex items-center gap-3">
                              <img src={guide.photo} alt={guide.name} className="w-9 h-9 rounded-full object-cover border border-slate-800 shrink-0" />
                              <div>
                                <strong className="text-white font-bold block">{guide.name}</strong>
                                <span className="text-[10px] text-slate-500">{guide.email}</span>
                              </div>
                            </td>
                            <td className="p-4">
                              <span className="text-indigo-400 font-bold block">{guide.specialty}</span>
                              <span className="text-[10px] text-slate-500 font-mono">{guide.phone}</span>
                            </td>
                            <td className="p-4 font-mono font-bold text-white">
                              {formatMoney(15000)} <span className="text-[9px] text-slate-500 font-normal">/ mois</span>
                            </td>
                            <td className="p-4 text-slate-400">{guide.trialStartDate}</td>
                            <td className="p-4">
                              <span className="text-[10px] font-mono text-slate-400 block">Inscrit depuis {elapsedDays}j</span>
                              {isTrial && <span className="text-[9px] text-indigo-400 font-bold block">Période d'essai</span>}
                              {isExpired && <span className="text-[9px] text-rose-500 font-bold block">Essai expiré</span>}
                            </td>
                            <td className="p-4">
                              <div className="space-y-1">
                                {guide.subscriptionStatus === 'active' ? (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm text-[9px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                                    VISIBLE SUR LE SITE
                                  </span>
                                ) : isTrial ? (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm text-[9px] font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                                    D'ESSAI (VISIBLE)
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm text-[9px] font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse"></span>
                                    MASQUÉ (NON PAYÉ)
                                  </span>
                                )}

                                {guide.paymentRequested && (
                                  <span className="block text-[8px] text-amber-400 font-black tracking-wider uppercase bg-amber-500/10 border border-amber-500/20 px-1 py-0.5 rounded-sm w-max">
                                    ⚠️ Cotisation déclarée
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="p-4 text-right">
                              {guide.paymentRequested ? (
                                <button
                                  onClick={() => onApproveSubscription?.('guide', guide.id)}
                                  className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black uppercase tracking-wider text-[9px] rounded-sm transition shadow-sm"
                                >
                                  Valider Cotisation (15 000 Ar)
                                </button>
                              ) : guide.subscriptionStatus !== 'active' ? (
                                <button
                                  onClick={() => onApproveSubscription?.('guide', guide.id)}
                                  className="px-2.5 py-1.5 bg-slate-900 border border-slate-800 text-slate-300 hover:text-white font-bold uppercase tracking-wider text-[9px] rounded-sm transition"
                                >
                                  Activer d'office
                                </button>
                              ) : (
                                <span className="text-[10px] text-slate-500 italic">En règle</span>
                              )}
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* VIEW 4: REVIEWS MODERATION (Module 6 Review moderation) */}
        {activeTab === 'moderation' && (
          <div className="space-y-6">
            <div>
              <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">Sécurité du contenu</span>
              <h3 className="text-xl font-bold uppercase tracking-wider text-white mt-1">Modération des Avis Clients</h3>
            </div>

            <div className="bg-slate-950 rounded-sm border-2 border-slate-800 overflow-hidden">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                    <th className="p-4 border-b border-slate-800">Client</th>
                    <th className="p-4 border-b border-slate-800">Hôtel ciblé</th>
                    <th className="p-4 border-b border-slate-800">Commentaire à modérer</th>
                    <th className="p-4 text-right border-b border-slate-800">Actions de validation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  {reviews.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="p-10 text-center text-slate-500 italic">Aucun avis rédigé sur la plateforme.</td>
                    </tr>
                  ) : (
                    reviews.map(review => (
                      <tr key={review.id} className="hover:bg-slate-900/40">
                        <td className="p-4">
                          <strong className="text-white font-bold block">{review.userName}</strong>
                          <span className="text-[10px] text-slate-500">{review.date}</span>
                        </td>
                        <td className="p-4 font-bold text-indigo-400 uppercase tracking-wide text-[10px]">{review.hotelName}</td>
                        <td className="p-4 max-w-md">
                          <p className="italic text-slate-300">"{review.comment}"</p>
                          <span className="text-[10px] text-yellow-500 block mt-1 font-bold">Classification : {review.rating} Étoiles</span>
                        </td>
                        <td className="p-4 text-right space-y-1 sm:space-y-0 sm:space-x-1.5">
                          {review.status === 'flagged' ? (
                            <>
                              <button
                                onClick={() => onModerateReview(review.id, 'approved')}
                                className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold uppercase tracking-wider text-[9px] rounded-sm transition"
                              >
                                Rétablir
                              </button>
                              <button
                                onClick={() => onModerateReview(review.id, 'deleted')}
                                className="px-2.5 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold uppercase tracking-wider text-[9px] rounded-sm transition"
                              >
                                Supprimer
                              </button>
                            </>
                          ) : (
                            <button
                              onClick={() => onModerateReview(review.id, 'flagged')}
                              className="px-2.5 py-1.5 bg-rose-600/20 hover:bg-rose-600/40 text-rose-400 font-bold uppercase tracking-wider text-[9px] border border-rose-500/20 rounded-sm transition"
                            >
                              Signaler
                            </button>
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

        {/* VIEW 5: MARKETING CAMPAIGN & NEWSLETTER (Module 6 marketing) */}
        {activeTab === 'marketing' && (
          <div className="space-y-6">
            <div>
              <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">Canaux d'acquisition</span>
              <h3 className="text-xl font-bold uppercase tracking-wider text-white mt-1">Outils Marketing & Promotion</h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Newsletter Dispenser Form */}
              <form onSubmit={handleSendNewsletter} className="bg-slate-950 p-6 rounded-sm border-2 border-slate-800 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-white flex items-center gap-1.5">
                  <MailCheck size={16} className="text-indigo-500" />
                  Newsletter Touristique Hebdomadaire
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Composez un email groupé promotionnel envoyé instantanément à l’ensemble des touristes inscrits à notre newsletter d’Antsirabe.
                </p>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-1">Objet du message</label>
                    <input 
                      type="text" 
                      value={newsletterSubject}
                      onChange={(e) => setNewsletterSubject(e.target.value)}
                      required
                      placeholder="Ex: Profitez d’Antsirabe cet hiver..."
                      className="w-full bg-slate-900 border border-slate-800 rounded-sm px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] uppercase font-bold tracking-widest text-slate-400 mb-1">Corps de l'email promotionnel</label>
                    <textarea 
                      value={newsletterBody}
                      onChange={(e) => setNewsletterBody(e.target.value)}
                      required
                      className="w-full bg-slate-900 border border-slate-800 rounded-sm px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500 h-32"
                      placeholder="Rédigez l’offre commerciale..."
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={newsletterSent}
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase tracking-widest text-[10px] rounded-sm transition flex items-center justify-center gap-1.5 shadow-sm"
                >
                  Envoyer la newsletter aux abonnés
                </button>
              </form>

              {/* Banners & Promotions info list */}
              <div className="bg-slate-950 p-6 rounded-sm border-2 border-slate-800 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-white flex items-center gap-1.5">
                  <Megaphone size={16} className="text-indigo-500" />
                  Bannières Publiques de Page d'Accueil
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Consultez la liste des bannières publicitaires actives réservées aux partenaires d’exception ayant souscrit à l'abonnement <span className="text-indigo-400 font-bold uppercase font-mono">Élite</span>.
                </p>

                <div className="space-y-3 pt-2">
                  {hotels.filter(h => h.subscription.type === 'elite').map(hotel => (
                    <div key={hotel.id} className="bg-slate-900 border border-slate-800 rounded-sm p-3.5 flex justify-between items-center text-xs">
                      <div>
                        <strong className="text-white block font-bold">{hotel.name}</strong>
                        <span className="text-[10px] text-slate-500 uppercase font-mono">Plan Élite actif • {hotel.reviewsCount} avis</span>
                      </div>

                      <span className={`px-2 py-0.5 rounded-sm text-[10px] font-bold uppercase tracking-wide ${
                        hotel.isPromoted ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-500'
                      }`}>
                        {hotel.isPromoted ? 'BANNIÈRE ACTIVE' : 'Masquée'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

      </main>

    </div>
  );
}
