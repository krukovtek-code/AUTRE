/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { GuideProfile } from '../types';
import { User, Sparkles, Award, Edit2, Save, Mail, Phone, MapPin, Globe, CreditCard, Clock, CheckCircle, AlertTriangle, Eye } from 'lucide-react';

interface GuideDashboardProps {
  guide: GuideProfile;
  onUpdateGuide: (updated: GuideProfile) => void;
}

export default function GuideDashboard({
  guide,
  onUpdateGuide
}: GuideDashboardProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'subscription'>('profile');

  // Edit fields state
  const [editName, setEditName] = useState(guide.name);
  const [editBio, setEditBio] = useState(guide.bio);
  const [editSpecialty, setEditSpecialty] = useState(guide.specialty);
  const [editPrice, setEditPrice] = useState(guide.pricePerDay);
  const [editPhone, setEditPhone] = useState(guide.phone);
  const [editEmail, setEditEmail] = useState(guide.email);
  const [editLanguages, setEditLanguages] = useState(guide.languages.join(', '));
  const [editPhoto, setEditPhoto] = useState(guide.photo);

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'MGA', maximumFractionDigits: 0 })
      .format(amount)
      .replace('MGA', 'Ar');
  };

  // Calculate Trial days remaining
  const trialStart = new Date(guide.trialStartDate);
  const trialEnd = new Date(trialStart.getTime() + 3 * 24 * 60 * 60 * 1000);
  const today = new Date();
  const trialTimeLeft = trialEnd.getTime() - today.getTime();
  const trialDaysLeft = Math.max(0, Math.ceil(trialTimeLeft / (24 * 60 * 60 * 1000)));
  const trialExpired = trialTimeLeft <= 0;

  // Actual visibility status
  const isVisible = guide.subscriptionStatus === 'active' || (guide.subscriptionStatus === 'trial' && !trialExpired);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateGuide({
      ...guide,
      name: editName,
      bio: editBio,
      specialty: editSpecialty,
      languages: editLanguages.split(',').map(l => l.trim()),
      pricePerDay: Number(editPrice),
      phone: editPhone,
      email: editEmail,
      photo: editPhoto
    });
    alert('Profil de guide mis à jour avec succès !');
  };

  const handlePaySubscription = () => {
    onUpdateGuide({
      ...guide,
      paymentRequested: true
    });
    alert('Votre demande de paiement de 15 000 Ar par Mobile Money a été soumise pour validation par le propriétaire du site.');
  };

  return (
    <div className="bg-slate-900 min-h-screen text-slate-100 flex flex-col md:flex-row font-sans">
      
      {/* Sidebar Controls */}
      <aside className="w-full md:w-64 bg-slate-950 border-b md:border-b-0 md:border-r border-slate-800 p-5 space-y-6 flex flex-col shrink-0">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-400 font-mono">ESPACE PRO GUIDE</span>
          <h3 className="text-sm font-bold uppercase tracking-widest text-white mt-1 truncate">{guide.name}</h3>
          
          <div className="mt-2 flex items-center gap-1.5 text-[10px]">
            <span className={`inline-block w-2 h-2 rounded-sm ${isVisible ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`}></span>
            <span className="text-slate-400 uppercase tracking-wider text-[9px] font-bold">
              Page : <strong className={isVisible ? "text-emerald-400" : "text-rose-400"}>{isVisible ? "Visible en ligne" : "Masquée (Expiré)"}</strong>
            </span>
          </div>
        </div>

        {/* Sidebar Menu Links */}
        <nav className="space-y-1.5 flex-1">
          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full text-left px-3.5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition ${
              activeTab === 'profile' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-900'
            }`}
          >
            <User size={14} />
            Editer Ma Page Pro
          </button>
          
          <button
            onClick={() => setActiveTab('subscription')}
            className={`w-full text-left px-3.5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition ${
              activeTab === 'subscription' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-900'
            }`}
          >
            <CreditCard size={14} className="text-indigo-400" />
            Mon Abonnement
          </button>
        </nav>

        {/* Visibility Card */}
        <div className="bg-slate-900 p-3.5 rounded-sm border border-slate-800 text-[10px] space-y-2">
          <span className="text-slate-400 font-extrabold uppercase tracking-wider block">TARIF SERVICE :</span>
          <span className="text-indigo-400 font-bold font-mono text-base block">{formatMoney(guide.pricePerDay)} / jour</span>
          <span className="text-[9px] text-slate-500 block uppercase tracking-wider leading-tight">Tarif affiché pour les clients</span>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className="flex-1 p-6 sm:p-8 space-y-6 overflow-y-auto">
        
        {/* Banner visibility warning if suspended */}
        {!isVisible && (
          <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-sm flex items-start gap-3">
            <AlertTriangle className="text-rose-400 shrink-0 mt-0.5" size={18} />
            <div className="text-xs text-rose-300 space-y-1">
              <h4 className="font-bold uppercase text-[10px] tracking-wider">Page de Guide Invisible</h4>
              <p>Votre période d'essai de 3 jours est terminée ou votre cotisation est arrivée à échéance. Votre page professionnelle n'est plus répertoriée auprès des touristes d'Antsirabe.</p>
              <button 
                onClick={() => setActiveTab('subscription')}
                className="mt-2 text-[9px] font-bold uppercase tracking-wider bg-rose-500 text-white px-3 py-1.5 rounded-sm hover:bg-rose-600 transition inline-block"
              >
                Régulariser mon abonnement
              </button>
            </div>
          </div>
        )}

        {/* TAB 1: PROFILE EDIT */}
        {activeTab === 'profile' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">Personnalisation</span>
                <h3 className="text-xl font-bold uppercase tracking-wider text-white mt-1">Ma Page Professionnelle</h3>
              </div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-indigo-400 bg-slate-950 px-3 py-1 border border-slate-800 rounded-sm">
                Rôle : Guide Touristique
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left Form column */}
              <div className="lg:col-span-2 bg-slate-950 p-6 rounded-sm border border-slate-800">
                <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Nom du Guide</label>
                      <input
                        type="text"
                        required
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-sm px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500 font-semibold"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Spécialités de visite</label>
                      <input
                        type="text"
                        required
                        value={editSpecialty}
                        onChange={(e) => setEditSpecialty(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-sm px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Tarif de guidage par Jour (Ar)</label>
                      <input
                        type="number"
                        required
                        value={editPrice}
                        onChange={(e) => setEditPrice(Number(e.target.value))}
                        className="w-full bg-slate-900 border border-slate-800 rounded-sm px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500 font-mono font-bold"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Langues maîtrisées</label>
                      <input
                        type="text"
                        required
                        value={editLanguages}
                        onChange={(e) => setEditLanguages(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-sm px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Téléphone de contact</label>
                      <input
                        type="text"
                        required
                        value={editPhone}
                        onChange={(e) => setEditPhone(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-sm px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500 font-mono"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">E-mail</label>
                      <input
                        type="email"
                        required
                        value={editEmail}
                        onChange={(e) => setEditEmail(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-sm px-3.5 py-2.5 text-xs text-white outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Photo URL</label>
                    <input
                      type="text"
                      value={editPhoto}
                      onChange={(e) => setEditPhoto(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-sm px-3.5 py-2.5 text-xs text-slate-300 outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Ma Biographie & Présentation</label>
                    <textarea
                      value={editBio}
                      onChange={(e) => setEditBio(e.target.value)}
                      required
                      className="w-full bg-slate-900 border border-slate-800 rounded-sm px-3.5 py-2 text-xs text-white outline-none focus:border-indigo-500 h-28 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-sm text-xs font-bold uppercase tracking-wider transition"
                  >
                    <Save size={14} />
                    Enregistrer les Modifications
                  </button>
                </form>
              </div>

              {/* Live Preview column */}
              <div className="bg-slate-950 p-6 rounded-sm border border-slate-800 flex flex-col items-center justify-center space-y-4 relative overflow-hidden">
                <span className="absolute top-3 left-3 bg-indigo-600/20 text-indigo-400 border border-indigo-500/25 px-2 py-0.5 rounded-sm text-[8px] font-bold uppercase tracking-wider flex items-center gap-1">
                  <Eye size={10} /> Aperçu de ma Fiche
                </span>

                <img 
                  src={editPhoto || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'} 
                  alt={editName} 
                  className="w-24 h-24 rounded-full object-cover border-2 border-indigo-500 shadow-lg mt-4" 
                />

                <div className="text-center space-y-1">
                  <h4 className="text-base font-bold text-white uppercase tracking-wider">{editName || 'Votre Nom'}</h4>
                  <p className="text-xs text-indigo-400 font-medium">{editSpecialty || 'Votre Spécialité'}</p>
                </div>

                <div className="w-full border-t border-slate-900 pt-3 space-y-2 text-[10px] text-slate-400 leading-normal font-light">
                  <p className="line-clamp-4 italic text-center">"{editBio || 'Rédigez votre biographie...'}"</p>
                  
                  <div className="flex flex-col gap-1 border-t border-slate-900 pt-3 text-[9px] font-mono">
                    <p className="flex justify-between">
                      <span>Tarif :</span> <span className="text-white font-bold">{formatMoney(editPrice)} / jour</span>
                    </p>
                    <p className="flex justify-between">
                      <span>Langues :</span> <span className="text-white">{editLanguages || 'Français'}</span>
                    </p>
                    <p className="flex justify-between">
                      <span>Téléphone :</span> <span className="text-white">{editPhone || 'Non renseigné'}</span>
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 2: SUBSCRIPTION */}
        {activeTab === 'subscription' && (
          <div className="space-y-6">
            <div>
              <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">Abonnement</span>
              <h3 className="text-xl font-bold uppercase tracking-wider text-white mt-1">Gestion de mon Abonnement</h3>
            </div>

            <div className="bg-slate-950 p-6 rounded-sm border-2 border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex gap-4 items-center">
                <div className="bg-indigo-600 text-white p-4 rounded-sm">
                  <Award size={32} />
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-widest">Abonnement Guide Certifié</span>
                  <h4 className="text-base font-bold text-white uppercase tracking-wider">FORMULE COMPTE PRO</h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {guide.subscriptionStatus === 'trial' ? (
                      `Période d'essai (${trialDaysLeft} jours restants)`
                    ) : guide.subscriptionStatus === 'active' ? (
                      `Statut Actif (Validé par l'administrateur)`
                    ) : (
                      `Statut Suspendu (Veuillez régler votre cotisation)`
                    )}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[9px] text-slate-500 block uppercase tracking-widest">Tarif mensuel de base :</span>
                <span className="text-xl font-black text-indigo-400 font-mono">15 000 Ar</span>
                <span className="text-xs text-slate-400 uppercase font-bold">/ mois</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Payment Details Panel */}
              <div className="bg-slate-950 p-6 rounded-sm border border-slate-800 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-white">Régulariser ma Cotisation</h4>
                <p className="text-xs text-slate-400 leading-relaxed font-light">
                  Pour maintenir ou restaurer l'affichage de votre fiche guide auprès des voyageurs, payez votre abonnement mensuel de <strong className="text-white">15 000 Ar</strong> via l'un de nos numéros Mobile Money agréés :
                </p>

                <div className="space-y-2 text-[10px] font-mono bg-slate-900 p-3.5 rounded-sm border border-slate-850">
                  <p className="text-slate-300"><span className="text-red-400 font-bold">MVOLA :</span> 034 00 123 45 (Nom: Antsirabe Connect)</p>
                  <p className="text-slate-300"><span className="text-orange-400 font-bold">ORANGE MONEY :</span> 032 00 123 45 (Nom: Antsirabe Connect)</p>
                  <p className="text-slate-300"><span className="text-yellow-400 font-bold">AIRTEL MONEY :</span> 033 00 123 45 (Nom: Antsirabe Connect)</p>
                </div>

                <div className="bg-slate-900 p-4 border border-slate-800 rounded-sm">
                  <span className="text-[9px] text-slate-500 block uppercase tracking-widest font-bold">Statut de la demande de paiement</span>
                  
                  {guide.paymentRequested ? (
                    <div className="mt-2 text-xs text-amber-400 font-bold flex items-center gap-1.5 bg-amber-500/10 p-2 border border-amber-500/20 rounded-sm">
                      <Clock size={14} className="animate-spin" />
                      Demande soumise ! En attente de validation admin.
                    </div>
                  ) : guide.subscriptionStatus === 'active' ? (
                    <div className="mt-2 text-xs text-emerald-400 font-bold flex items-center gap-1.5 bg-emerald-500/10 p-2 border border-emerald-500/20 rounded-sm">
                      <CheckCircle size={14} />
                      Abonnement actif et validé !
                    </div>
                  ) : (
                    <button
                      onClick={handlePaySubscription}
                      className="w-full mt-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-sm text-xs font-bold uppercase tracking-widest transition"
                    >
                      Déclarer un Règlement effectif
                    </button>
                  )}
                </div>
              </div>

              {/* Perks details */}
              <div className="bg-slate-950 p-6 rounded-sm border border-slate-800 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-white">Avantages du Compte Guide Pro</h4>
                <ul className="text-xs text-slate-400 space-y-2.5 leading-relaxed uppercase tracking-wider text-[9px]">
                  <li className="flex items-center gap-2"><CheckCircle size={14} className="text-indigo-500" /> Fiche de présentation riche visible par tous les touristes</li>
                  <li className="flex items-center gap-2"><CheckCircle size={14} className="text-indigo-500" /> Coordonnées téléphoniques et courriel direct affichés</li>
                  <li className="flex items-center gap-2"><CheckCircle size={14} className="text-indigo-500" /> Possibilité de fixer vos propres tarifs journaliers</li>
                  <li className="flex items-center gap-2"><CheckCircle size={14} className="text-indigo-500" /> Indexation prioritaire dans l'annuaire régional des guides</li>
                </ul>
              </div>

            </div>
          </div>
        )}

      </main>
    </div>
  );
}
