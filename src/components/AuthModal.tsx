/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Role, SubscriptionType, GuideProfile, Hotel, HotelStatus } from '../types';
import { X, Sparkles, Building, User, Navigation, Key, Phone, Mail, Globe, Award, DollarSign, Clock, ShieldAlert } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRegisterTourist: (name: string, email: string) => void;
  onRegisterHotelier: (hotelData: Partial<Hotel> & { selectedPlan: SubscriptionType }) => void;
  onRegisterGuide: (guideData: Partial<GuideProfile>) => void;
  hotels: Hotel[];
  guides: GuideProfile[];
}

export default function AuthModal({
  isOpen,
  onClose,
  onRegisterTourist,
  onRegisterHotelier,
  onRegisterGuide,
  hotels,
  guides
}: AuthModalProps) {
  const [activeTab, setActiveTab] = useState<Role>('tourist');

  // Tourist state
  const [touristName, setTouristName] = useState('');
  const [touristEmail, setTouristEmail] = useState('');

  // Hotelier state
  const [hotelName, setHotelName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [address, setAddress] = useState('');
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionType>('basic');
  const [stars, setStars] = useState(3);
  const [description, setDescription] = useState('');

  // Guide state
  const [guideName, setGuideName] = useState('');
  const [guideBio, setGuideBio] = useState('');
  const [guideSpecialty, setGuideSpecialty] = useState('');
  const [guideLanguages, setGuideLanguages] = useState('Français, Anglais');
  const [guidePrice, setGuidePrice] = useState(20000);
  const [guidePhone, setGuidePhone] = useState('');
  const [guideEmail, setGuideEmail] = useState('');
  const [guidePhoto, setGuidePhoto] = useState('');

  if (!isOpen) return null;

  const handleTouristSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!touristName || !touristEmail) return;
    onRegisterTourist(touristName, touristEmail);
    alert(`Compte Touriste créé avec succès pour ${touristName} !`);
    onClose();
  };

  const handleHotelierSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hotelName || !ownerName || !address) return;
    onRegisterHotelier({
      name: hotelName,
      ownerName,
      address,
      stars,
      description,
      selectedPlan,
      photos: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80']
    });
    alert(`Demande d'affiliation enregistrée pour ${hotelName} ! Profitez de vos 3 jours d'essai gratuit.`);
    onClose();
  };

  const handleGuideSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guideName || !guideEmail || !guidePhone) return;
    onRegisterGuide({
      name: guideName,
      bio: guideBio,
      specialty: guideSpecialty,
      languages: guideLanguages.split(',').map(l => l.trim()),
      pricePerDay: Number(guidePrice),
      phone: guidePhone,
      email: guideEmail,
      photo: guidePhoto || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'
    });
    alert(`Compte Guide Touristique créé pour ${guideName} ! Profitez de vos 3 jours d'essai.`);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-lg w-full shadow-2xl p-6 relative max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition"
        >
          <X size={18} />
        </button>

        <div className="mb-6">
          <div className="flex items-center gap-1.5 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-1">
            <Sparkles size={14} />
            <span>Portail d’accès</span>
          </div>
          <h3 className="text-lg font-bold text-white uppercase tracking-wider">Créer un Nouveau Compte</h3>
          <p className="text-xs text-slate-400">Rejoignez le premier réseau touristique interconnecté d'Antsirabe.</p>
        </div>

        {/* Roles selector tab */}
        <div className="grid grid-cols-3 gap-1 bg-slate-950 p-1 rounded-sm border border-slate-800 mb-6">
          <button
            onClick={() => setActiveTab('tourist')}
            className={`py-2 text-[10px] font-bold uppercase tracking-wider rounded-sm transition ${
              activeTab === 'tourist' 
                ? 'bg-indigo-600 text-white font-extrabold shadow-sm' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Touriste
          </button>
          <button
            onClick={() => setActiveTab('hotelier')}
            className={`py-2 text-[10px] font-bold uppercase tracking-wider rounded-sm transition ${
              activeTab === 'hotelier' 
                ? 'bg-indigo-600 text-white font-extrabold shadow-sm' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Hôtelier
          </button>
          <button
            onClick={() => setActiveTab('guide')}
            className={`py-2 text-[10px] font-bold uppercase tracking-wider rounded-sm transition ${
              activeTab === 'guide' 
                ? 'bg-indigo-600 text-white font-extrabold shadow-sm' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Guide
          </button>
        </div>

        {/* TOURIST FORM */}
        {activeTab === 'tourist' && (
          <form onSubmit={handleTouristSubmit} className="space-y-4">
            <div className="bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-sm text-xs text-emerald-400 flex items-start gap-2 leading-relaxed">
              <Sparkles size={16} className="shrink-0 text-emerald-400 mt-0.5" />
              <div>
                <strong className="block uppercase text-[10px] font-bold">Compte Touriste Gratuit</strong>
                Accès illimité à l'exploration, avis certifiés, devis instantanés et partage immédiat sur tous les réseaux sociaux !
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Nom Complet</label>
              <input
                type="text"
                required
                value={touristName}
                onChange={(e) => setTouristName(e.target.value)}
                placeholder="Ex: Hery Zo"
                className="w-full bg-slate-950 border border-slate-800 rounded-sm px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Adresse E-mail</label>
              <input
                type="email"
                required
                value={touristEmail}
                onChange={(e) => setTouristEmail(e.target.value)}
                placeholder="Ex: herizo@gmail.com"
                className="w-full bg-slate-950 border border-slate-800 rounded-sm px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-sm text-xs uppercase tracking-widest transition shadow-md mt-2"
            >
              Créer mon compte Gratuit
            </button>
          </form>
        )}

        {/* HOTELIER FORM */}
        {activeTab === 'hotelier' && (
          <form onSubmit={handleHotelierSubmit} className="space-y-4 text-xs">
            <div className="bg-indigo-500/10 border border-indigo-500/20 p-3 rounded-sm text-indigo-400 flex items-start gap-2 leading-relaxed">
              <Clock size={16} className="shrink-0 text-indigo-400 mt-0.5" />
              <div>
                <strong className="block uppercase text-[10px] font-bold">Essai gratuit de 3 jours</strong>
                Bénéficiez de 3 jours d'essai complets. Ensuite, soumettez votre règlement pour validation par l'administrateur afin d'activer votre formule récurrente mensuelle.
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Nom de l'Hôtel</label>
                <input
                  type="text"
                  required
                  value={hotelName}
                  onChange={(e) => setHotelName(e.target.value)}
                  placeholder="Ex: Le Relais de la Source"
                  className="w-full bg-slate-950 border border-slate-800 rounded-sm px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Propriétaire / Gérant</label>
                <input
                  type="text"
                  required
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  placeholder="Ex: Mme Lalao Randria"
                  className="w-full bg-slate-950 border border-slate-800 rounded-sm px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Adresse à Antsirabe</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Ex: Rue de l'Hiver, Antsirabe"
                  className="w-full bg-slate-950 border border-slate-800 rounded-sm px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Classification Étoiles</label>
                <select
                  value={stars}
                  onChange={(e) => setStars(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-sm px-3.5 py-2.5 text-xs text-indigo-400 outline-none focus:border-indigo-500 font-bold"
                >
                  <option value="1">1 Étoile</option>
                  <option value="2">2 Étoiles</option>
                  <option value="3">3 Étoiles</option>
                  <option value="4">4 Étoiles</option>
                  <option value="5">5 Étoiles</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Forfait d'Abonnement Souhaité</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'basic', label: 'Basique', price: '50 000 Ar' },
                  { id: 'premium', label: 'Premium', price: '80 000 Ar' },
                  { id: 'elite', label: 'Élite', price: '120 000 Ar' }
                ].map(p => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPlan(p.id as SubscriptionType)}
                    className={`p-2 rounded-sm border text-center transition ${
                      selectedPlan === p.id 
                        ? 'border-indigo-500 bg-indigo-950 text-indigo-300 font-bold' 
                        : 'border-slate-800 bg-slate-950 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="block text-[10px] uppercase font-bold">{p.label}</span>
                    <span className="block text-[8px] font-mono text-slate-500">{p.price}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Description de l'Établissement</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Décrivez les atouts de votre hôtel, chambres, services..."
                className="w-full bg-slate-950 border border-slate-800 rounded-sm px-3.5 py-2 text-xs text-white outline-none focus:border-indigo-500 h-16 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-sm text-xs uppercase tracking-widest transition shadow-md mt-2"
            >
              Créer mon Fiche Hôtel & Commencer l'Essai
            </button>
          </form>
        )}

        {/* GUIDE FORM */}
        {activeTab === 'guide' && (
          <form onSubmit={handleGuideSubmit} className="space-y-4 text-xs">
            <div className="bg-indigo-500/10 border border-indigo-500/20 p-3 rounded-sm text-indigo-400 flex items-start gap-2 leading-relaxed">
              <Clock size={16} className="shrink-0 text-indigo-400 mt-0.5" />
              <div>
                <strong className="block uppercase text-[10px] font-bold">Essai 3j • Abonnement bon marché</strong>
                3 jours d'essai gratuits. Abonnement avantageux de seulement <strong className="text-white">15 000 Ar / mois</strong>. Si non réglé après 3 jours, votre page guide ne sera plus visible par les touristes sur le site.
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Nom du Guide</label>
                <input
                  type="text"
                  required
                  value={guideName}
                  onChange={(e) => setGuideName(e.target.value)}
                  placeholder="Ex: Toky Nantenaina"
                  className="w-full bg-slate-950 border border-slate-800 rounded-sm px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Spécialité touristique</label>
                <input
                  type="text"
                  required
                  value={guideSpecialty}
                  onChange={(e) => setGuideSpecialty(e.target.value)}
                  placeholder="Ex: Cratères, thermes, artisanat local"
                  className="w-full bg-slate-950 border border-slate-800 rounded-sm px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Tarif par Jour (Ar)</label>
                <input
                  type="number"
                  required
                  value={guidePrice}
                  onChange={(e) => setGuidePrice(Number(e.target.value))}
                  placeholder="Ex: 25000"
                  className="w-full bg-slate-950 border border-slate-800 rounded-sm px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500 font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Langues parlées</label>
                <input
                  type="text"
                  required
                  value={guideLanguages}
                  onChange={(e) => setGuideLanguages(e.target.value)}
                  placeholder="Ex: Français, Anglais, Malagasy"
                  className="w-full bg-slate-950 border border-slate-800 rounded-sm px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Téléphone de contact</label>
                <input
                  type="text"
                  required
                  value={guidePhone}
                  onChange={(e) => setGuidePhone(e.target.value)}
                  placeholder="Ex: +261 34 56 789 10"
                  className="w-full bg-slate-950 border border-slate-800 rounded-sm px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">E-mail</label>
                <input
                  type="email"
                  required
                  value={guideEmail}
                  onChange={(e) => setGuideEmail(e.target.value)}
                  placeholder="Ex: toky@gmail.com"
                  className="w-full bg-slate-950 border border-slate-800 rounded-sm px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Biographie de présentation</label>
              <textarea
                value={guideBio}
                onChange={(e) => setGuideBio(e.target.value)}
                placeholder="Parlez de votre expérience, parcours et des lieux fantastiques d'Antsirabe que vous adorez faire découvrir..."
                className="w-full bg-slate-950 border border-slate-800 rounded-sm px-3.5 py-2 text-xs text-white outline-none focus:border-indigo-500 h-16 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-sm text-xs uppercase tracking-widest transition shadow-md mt-2"
            >
              Créer mon Fiche de Guide & Commencer l'Essai
            </button>
          </form>
        )}

      </div>
    </div>
  );
}
