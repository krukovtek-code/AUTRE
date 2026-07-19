/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Hotel, Room, Booking } from '../types';
import { X, Calendar, User, CreditCard, ChevronRight, CheckCircle, Ticket } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  hotel: Hotel;
  rooms: Room[];
  onSubmitBooking: (booking: Booking, referralFriendCode?: string, appliedCreditAmount?: number) => void;
  userId: string;
  userName: string;
  userEmail: string;
  userReferralCredits?: number;
}

export default function BookingModal({
  isOpen,
  onClose,
  hotel,
  rooms,
  onSubmitBooking,
  userId,
  userName,
  userEmail,
  userReferralCredits = 0
}: BookingModalProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  
  // Form fields
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [checkIn, setCheckIn] = useState<string>('2026-07-20');
  const [checkOut, setCheckOut] = useState<string>('2026-07-25');
  const [guests, setGuests] = useState<number>(2);
  const [clientName, setClientName] = useState<string>(userName || '');
  const [clientEmail, setClientEmail] = useState<string>(userEmail || '');
  const [clientPhone, setClientPhone] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'mvola' | 'orange' | 'airtel' | 'card' | 'onsite'>('onsite');
  const [promoCode, setPromoCode] = useState<string>('');
  const [promoApplied, setPromoApplied] = useState<boolean>(false);
  const [referralFriendCode, setReferralFriendCode] = useState<string>('');
  const [referralApplied, setReferralApplied] = useState<boolean>(false);
  const [useReferralCredits, setUseReferralCredits] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);

  // Auto-select first room
  useEffect(() => {
    if (rooms && rooms.length > 0 && !selectedRoom) {
      const availableRoom = rooms.find(r => r.availability) || rooms[0];
      setSelectedRoom(availableRoom);
    }
  }, [rooms, selectedRoom]);

  if (!isOpen) return null;

  // Calculations
  const dateFrom = new Date(checkIn);
  const dateTo = new Date(checkOut);
  const diffTime = Math.abs(dateTo.getTime() - dateFrom.getTime());
  const nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;

  const basePricePerNight = selectedRoom ? selectedRoom.price : 0;
  let totalAmount = basePricePerNight * nights;
  if (promoApplied) {
    totalAmount = Math.round(totalAmount * 0.9); // 10% discount
  }

  let appliedCreditAmount = 0;
  if (useReferralCredits && userReferralCredits > 0) {
    appliedCreditAmount = Math.min(userReferralCredits, totalAmount);
  }

  let finalCheckoutAmount = totalAmount - appliedCreditAmount;
  if (referralApplied) {
    finalCheckoutAmount = Math.round(finalCheckoutAmount * 0.95); // Friend referral code gives an extra 5% off!
  }

  // Commission is 10% for mobile payments / card, and 5% for onsite payment
  const commissionPercent = (paymentMethod === 'mvola' || paymentMethod === 'orange' || paymentMethod === 'airtel' || paymentMethod === 'card') ? 10 : 5;
  const commissionAmount = Math.round(finalCheckoutAmount * (commissionPercent / 100));

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'MGA', maximumFractionDigits: 0 })
      .format(amount)
      .replace('MGA', 'Ar');
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (!checkIn || !checkOut || new Date(checkIn) >= new Date(checkOut)) {
        alert('Veuillez saisir des dates valides (départ après l’arrivée).');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!selectedRoom) {
        alert('Veuillez sélectionner une chambre.');
        return;
      }
      setStep(3);
    } else if (step === 3) {
      if (!clientName.trim() || !clientEmail.trim()) {
        alert('Veuillez remplir votre nom et votre adresse email.');
        return;
      }
      setStep(4);
    }
  };

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'ANTISIRABE10') {
      setPromoApplied(true);
    } else {
      alert('Code promo invalide. Essayez ANTISIRABE10 pour 10% de réduction.');
    }
  };

  const handlePay = () => {
    setLoading(true);
    // Simulate payment authorization
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      
      const newBooking: Booking = {
        id: 'b_' + Math.random().toString(36).substring(2, 9),
        clientId: userId || 'tourist_anon',
        clientName,
        clientEmail,
        hotelId: hotel.id,
        hotelName: hotel.name,
        roomId: selectedRoom?.id || '',
        roomType: selectedRoom?.type || '',
        dates: {
          from: checkIn,
          to: checkOut
        },
        guestsCount: guests,
        amount: finalCheckoutAmount,
        status: paymentMethod === 'onsite' ? 'pending' : 'confirmed',
        paymentMethod,
        commissionAmount,
        createdAt: new Date().toISOString().split('T')[0]
      };

      onSubmitBooking(newBooking, referralFriendCode || undefined, appliedCreditAmount);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-sm shadow-2xl max-w-2xl w-full overflow-hidden border border-slate-200 flex flex-col md:max-h-[90vh]">
        {/* Header */}
        <div className="bg-slate-950 text-white p-5 flex items-center justify-between border-b border-slate-800">
          <div>
            <span className="text-[9px] uppercase tracking-widest text-indigo-400 font-extrabold">RÉSERVATION EN LIGNE</span>
            <h3 className="text-base font-bold uppercase tracking-tight text-white">{hotel.name}</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-sm hover:bg-slate-800 text-slate-400 hover:text-white transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Steps Indicators */}
        {!success && (
          <div className="bg-slate-50 border-b border-slate-200 px-6 py-3.5 flex justify-between text-[10px] font-bold uppercase tracking-wider text-slate-500">
            <div className={`flex items-center gap-1.5 ${step >= 1 ? 'text-indigo-600 font-black' : ''}`}>
              <span className={`w-5 h-5 rounded-sm flex items-center justify-center text-[10px] ${step >= 1 ? 'bg-indigo-600 text-white font-bold' : 'bg-slate-200'}`}>1</span>
              <span>Planification</span>
            </div>
            <ChevronRight size={13} className="text-slate-300 self-center" />
            <div className={`flex items-center gap-1.5 ${step >= 2 ? 'text-indigo-600 font-black' : ''}`}>
              <span className={`w-5 h-5 rounded-sm flex items-center justify-center text-[10px] ${step >= 2 ? 'bg-indigo-600 text-white font-bold' : 'bg-slate-200'}`}>2</span>
              <span>Chambre</span>
            </div>
            <ChevronRight size={13} className="text-slate-300 self-center" />
            <div className={`flex items-center gap-1.5 ${step >= 3 ? 'text-indigo-600 font-black' : ''}`}>
              <span className={`w-5 h-5 rounded-sm flex items-center justify-center text-[10px] ${step >= 3 ? 'bg-indigo-600 text-white font-bold' : 'bg-slate-200'}`}>3</span>
              <span>Détails</span>
            </div>
            <ChevronRight size={13} className="text-slate-300 self-center" />
            <div className={`flex items-center gap-1.5 ${step >= 4 ? 'text-indigo-600 font-black' : ''}`}>
              <span className={`w-5 h-5 rounded-sm flex items-center justify-center text-[10px] ${step >= 4 ? 'bg-indigo-600 text-white font-bold' : 'bg-slate-200'}`}>4</span>
              <span>Paiement</span>
            </div>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {success ? (
            <div className="py-10 text-center flex flex-col items-center">
              <CheckCircle size={64} className="text-emerald-600 mb-4 animate-pulse" />
              <h4 className="text-xl font-bold uppercase tracking-tight text-slate-900 mb-2">Tonga soa ! Réservation enregistrée</h4>
              <p className="text-slate-600 text-sm max-w-md mx-auto mb-6">
                Votre demande de réservation à <span className="font-semibold text-slate-800">{hotel.name}</span> a été traitée avec succès. Un email de confirmation contenant vos codes d’accès vous a été envoyé.
              </p>
              
              <div className="bg-slate-50 border border-slate-200 rounded-sm p-5 w-full text-left space-y-2.5 text-xs text-slate-700 max-w-md">
                <p><span className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">Hébergement :</span> {hotel.name}</p>
                <p><span className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">Type de Chambre :</span> {selectedRoom?.type}</p>
                <p><span className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">Dates :</span> Du {checkIn} au {checkOut} ({nights} nuit{nights > 1 ? 's' : ''})</p>
                <p><span className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">Paiement :</span> {paymentMethod === 'onsite' ? 'Paiement direct à l’hôtel' : `Mobile Money / Carte (${paymentMethod.toUpperCase()})`}</p>
                {appliedCreditAmount > 0 && (
                  <p className="text-emerald-600"><span className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">Crédits parrainage déduits :</span> -{formatMoney(appliedCreditAmount)}</p>
                )}
                {referralApplied && (
                  <p className="text-emerald-600"><span className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">Remise parrainage ami (-5%) :</span> Appliquée</p>
                )}
                <div className="border-t border-slate-200 pt-2.5 flex justify-between font-extrabold text-slate-900 text-sm">
                  <span>Montant payé :</span>
                  <span className="text-indigo-600 font-mono">{formatMoney(finalCheckoutAmount)}</span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="mt-8 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase tracking-widest text-xs rounded-sm transition shadow-md"
              >
                Fermer la fenêtre
              </button>
            </div>
          ) : (
            <div>
              {/* STEP 1: Dates & Guests */}
              {step === 1 && (
                <div className="space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-slate-900 mb-3 flex items-center gap-2">
                    <Calendar className="text-indigo-600" size={16} />
                    Étape 1 : Dates de séjour & Voyageurs
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Date d’arrivée *</label>
                      <input 
                        type="date" 
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        min="2026-07-17"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-sm text-xs text-slate-800 outline-none focus:border-indigo-600 focus:bg-white transition"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Date de départ *</label>
                      <input 
                        type="date" 
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        min={checkIn}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-sm text-xs text-slate-800 outline-none focus:border-indigo-600 focus:bg-white transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Nombre de personnes *</label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-sm text-xs text-slate-800 outline-none focus:border-indigo-600 focus:bg-white cursor-pointer transition"
                    >
                      {[1, 2, 3, 4, 5, 6].map(n => (
                        <option key={n} value={n}>{n} voyageur{n > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                  </div>

                  <div className="bg-indigo-50/40 text-indigo-950 text-xs p-3.5 rounded-sm border border-indigo-100/60 mt-4 leading-relaxed">
                    <strong>Note climat d’Antsirabe :</strong> En juillet, les températures nocturnes peuvent descendre sous les 10°C. Certains de nos hôtels comme <em>Couleur Café</em> proposent des cheminées privatives chaleureuses !
                  </div>
                </div>
              )}

              {/* STEP 2: Room Selection */}
              {step === 2 && (
                <div className="space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-slate-900 mb-3 flex items-center gap-2">
                    <User className="text-indigo-600" size={16} />
                    Étape 2 : Sélectionner votre chambre
                  </h4>
                  
                  <div className="space-y-3">
                    {rooms.map(room => (
                      <label 
                        key={room.id}
                        className={`flex flex-col sm:flex-row items-start sm:items-center justify-between p-3.5 rounded-sm border-2 cursor-pointer transition ${
                          selectedRoom?.id === room.id 
                            ? 'border-indigo-600 bg-indigo-50/10' 
                            : 'border-slate-100 hover:border-slate-200'
                        }`}
                      >
                        <div className="flex gap-2.5 items-start">
                          <input 
                            type="radio" 
                            name="room"
                            checked={selectedRoom?.id === room.id}
                            onChange={() => setSelectedRoom(room)}
                            disabled={!room.availability}
                            className="mt-1 accent-indigo-600"
                          />
                          <div>
                            <span className="font-bold text-slate-800 text-sm block">{room.type}</span>
                            <p className="text-xs text-slate-500 mt-0.5">{room.description}</p>
                            <span className="inline-block mt-1 text-[9px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 px-2 py-0.5 rounded-sm border border-slate-200">
                              Capacité : Max {room.capacity} pers.
                            </span>
                          </div>
                        </div>

                        <div className="text-right mt-2 sm:mt-0 self-end sm:self-center">
                          <span className="font-bold text-indigo-600 block text-base font-mono">{formatMoney(room.price)}</span>
                          <span className="text-[10px] text-slate-400">par nuit</span>
                          {!room.availability && (
                            <span className="block text-[10px] text-rose-500 font-extrabold uppercase tracking-wide mt-1">Épuisé</span>
                          )}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 3: Confirm Details & Information */}
              {step === 3 && (
                <div className="space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-slate-900 mb-3">
                    Étape 3 : Informations personnelles
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Nom complet *</label>
                      <input 
                        type="text" 
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        required
                        placeholder="Ex: Rakoto Jean"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-sm text-xs text-slate-800 outline-none focus:border-indigo-600 focus:bg-white transition"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Adresse Email *</label>
                      <input 
                        type="email" 
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        required
                        placeholder="Ex: jean@gmail.com"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-sm text-xs text-slate-800 outline-none focus:border-indigo-600 focus:bg-white transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Numéro de Téléphone (Mobile Money)</label>
                    <input 
                      type="tel" 
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="Ex: +261 34 XX XXX XX (Mvola / Orange / Airtel)"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-sm text-xs text-slate-800 outline-none focus:border-indigo-600 focus:bg-white transition"
                    />
                  </div>

                  {/* Referral and Promo Code section */}
                  <div className="border-t border-slate-200 pt-4 mt-3 space-y-4">
                    {/* 1. Use own referral credits */}
                    {userReferralCredits > 0 ? (
                      <div className="bg-indigo-50/50 border border-indigo-100 p-3 rounded-sm flex items-center justify-between">
                        <div>
                          <span className="text-xs font-bold text-slate-800 block">💸 Utiliser vos crédits de parrainage</span>
                          <span className="text-[10px] text-slate-500">Vous disposez de {formatMoney(userReferralCredits)} de crédits accumulés.</span>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={useReferralCredits}
                            onChange={(e) => setUseReferralCredits(e.target.checked)}
                            className="sr-only peer"
                          />
                          <div className="w-9 h-5 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
                        </label>
                      </div>
                    ) : null}

                    {/* 2. Friend's referral code */}
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1 flex items-center gap-1">
                        <Ticket size={12} className="text-indigo-600" />
                        Avez-vous un code de parrainage ami ?
                      </label>
                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          value={referralFriendCode}
                          onChange={(e) => setReferralFriendCode(e.target.value)}
                          placeholder="Ex: MIALY-REF-2026"
                          disabled={referralApplied}
                          className="flex-1 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-sm text-xs text-slate-800 outline-none focus:border-indigo-600 focus:bg-white uppercase tracking-wider"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (referralFriendCode.trim()) {
                              setReferralApplied(true);
                              alert(`Code de parrainage ${referralFriendCode.trim().toUpperCase()} appliqué ! Vous bénéficiez de 5% de réduction supplémentaire sur cette réservation et le parrain recevra son crédit de parrainage une fois le séjour validé !`);
                            } else {
                              alert('Veuillez entrer un code de parrainage valide.');
                            }
                          }}
                          disabled={referralApplied}
                          className="px-4 py-1.5 bg-indigo-600 text-white hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 font-bold rounded-sm text-xs uppercase tracking-wider transition"
                        >
                          {referralApplied ? 'Appliqué' : 'Parrainer'}
                        </button>
                      </div>
                      {referralApplied && (
                        <span className="text-xs text-indigo-600 font-bold block mt-1">✓ Code de parrainage ami actif (-5% de remise !)</span>
                      )}
                    </div>

                    {/* 3. Promo Code */}
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1">Code de Réduction Classique</label>
                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          placeholder="Ex: ANTISIRABE10"
                          className="flex-1 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-sm text-xs text-slate-800 outline-none focus:border-indigo-600 focus:bg-white uppercase tracking-wider"
                        />
                        <button
                          type="button"
                          onClick={handleApplyPromo}
                          className="px-4 py-1.5 bg-slate-200 text-slate-800 hover:bg-slate-300 font-bold rounded-sm text-xs uppercase tracking-wider transition"
                        >
                          Appliquer
                        </button>
                      </div>
                      {promoApplied && (
                        <span className="text-xs text-emerald-600 font-bold block mt-1">✓ Code ANTISIRABE10 activé ! 10% de réduction immédiate !</span>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4: Payment */}
              {step === 4 && (
                <div className="space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-slate-900 mb-3 flex items-center gap-2">
                    <CreditCard className="text-indigo-600" size={16} />
                    Étape 4 : Choisir un moyen de paiement
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Onsite */}
                    <label className={`flex gap-3 p-3 rounded-sm border-2 cursor-pointer items-center transition ${paymentMethod === 'onsite' ? 'border-indigo-600 bg-indigo-50/10' : 'border-slate-200 hover:bg-slate-50'}`}>
                      <input 
                        type="radio" 
                        name="payment" 
                        checked={paymentMethod === 'onsite'}
                        onChange={() => setPaymentMethod('onsite')}
                        className="accent-indigo-600"
                      />
                      <div>
                        <span className="font-bold text-slate-800 text-xs block uppercase tracking-wide">Paiement direct à l’hôtel</span>
                        <span className="text-[10px] text-slate-500">Aucun prépaiement requis (Frais : 5% commission)</span>
                      </div>
                    </label>

                    {/* MVola */}
                    <label className={`flex gap-3 p-3 rounded-sm border-2 cursor-pointer items-center transition ${paymentMethod === 'mvola' ? 'border-indigo-600 bg-indigo-50/10' : 'border-slate-200 hover:bg-slate-50'}`}>
                      <input 
                        type="radio" 
                        name="payment" 
                        checked={paymentMethod === 'mvola'}
                        onChange={() => setPaymentMethod('mvola')}
                        className="accent-indigo-600"
                      />
                      <div>
                        <span className="font-bold text-emerald-700 text-xs block font-mono uppercase tracking-wide">MVola (Telma)</span>
                        <span className="text-[10px] text-slate-500">Paiement instantané mobile local</span>
                      </div>
                    </label>

                    {/* Orange Money */}
                    <label className={`flex gap-3 p-3 rounded-sm border-2 cursor-pointer items-center transition ${paymentMethod === 'orange' ? 'border-indigo-600 bg-indigo-50/10' : 'border-slate-200 hover:bg-slate-50'}`}>
                      <input 
                        type="radio" 
                        name="payment" 
                        checked={paymentMethod === 'orange'}
                        onChange={() => setPaymentMethod('orange')}
                        className="accent-indigo-600"
                      />
                      <div>
                        <span className="font-bold text-orange-600 text-xs block font-mono uppercase tracking-wide">Orange Money</span>
                        <span className="text-[10px] text-slate-500">Paiement instantané mobile local</span>
                      </div>
                    </label>

                    {/* Airtel Money */}
                    <label className={`flex gap-3 p-3 rounded-sm border-2 cursor-pointer items-center transition ${paymentMethod === 'airtel' ? 'border-indigo-600 bg-indigo-50/10' : 'border-slate-200 hover:bg-slate-50'}`}>
                      <input 
                        type="radio" 
                        name="payment" 
                        checked={paymentMethod === 'airtel'}
                        onChange={() => setPaymentMethod('airtel')}
                        className="accent-indigo-600"
                      />
                      <div>
                        <span className="font-bold text-red-600 text-xs block font-mono uppercase tracking-wide">Airtel Money</span>
                        <span className="text-[10px] text-slate-500">Paiement instantané mobile local</span>
                      </div>
                    </label>

                    {/* Visa / MasterCard */}
                    <label className={`flex gap-3 p-3 rounded-sm border-2 cursor-pointer items-center transition ${paymentMethod === 'card' ? 'border-indigo-600 bg-indigo-50/10' : 'border-slate-200 hover:bg-slate-50'}`}>
                      <input 
                        type="radio" 
                        name="payment" 
                        checked={paymentMethod === 'card'}
                        onChange={() => setPaymentMethod('card')}
                        className="accent-indigo-600"
                      />
                      <div>
                        <span className="font-bold text-indigo-700 text-xs block uppercase tracking-wide">Visa / MasterCard</span>
                        <span className="text-[10px] text-slate-500">Carte bancaire internationale</span>
                      </div>
                    </label>
                  </div>

                  {paymentMethod !== 'onsite' && (
                    <div className="bg-slate-50 border border-slate-200 rounded-sm p-4 mt-3 space-y-2">
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Le système de paiement sécurisé <strong className="text-slate-800 font-bold">Antsirabe Hotels Pay</strong> va générer une demande de validation sur votre mobile ou votre banque.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div>
                          <label className="block text-[9px] uppercase tracking-widest font-extrabold text-slate-500 mb-1">Code secret ou PIN Mobile</label>
                          <input type="password" placeholder="••••" className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-sm text-center text-sm outline-none focus:border-indigo-600" />
                        </div>
                        <div>
                          <label className="block text-[9px] uppercase tracking-widest font-extrabold text-slate-500 mb-1">Téléphone de transaction</label>
                          <input type="text" value={clientPhone || '034 00 000 00'} readOnly className="w-full px-2 py-1.5 bg-slate-100 border border-slate-200 rounded-sm text-center text-sm outline-none text-slate-500" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Billing Details & CTA */}
        {!success && (
          <div className="bg-slate-50 border-t border-slate-200 p-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="space-y-1 flex-1">
              <span className="text-[9px] text-slate-400 font-extrabold tracking-wider block">DÉTAIL DU DEVIS</span>
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <span className="text-lg font-bold text-slate-900 font-mono">{formatMoney(finalCheckoutAmount)}</span>
                <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">pour {nights} nuit{nights > 1 ? 's' : ''}</span>
                {appliedCreditAmount > 0 && (
                  <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 border border-emerald-100 rounded-sm">
                    -{formatMoney(appliedCreditAmount)} crédits
                  </span>
                )}
                {referralApplied && (
                  <span className="text-[10px] text-indigo-600 font-bold bg-indigo-50 px-1.5 py-0.5 border border-indigo-100 rounded-sm">
                    -5% parrainage ami
                  </span>
                )}
              </div>
              <span className="text-[9px] text-slate-400 block font-mono">
                (Base : {formatMoney(totalAmount)} | Commission : {formatMoney(commissionAmount)})
              </span>
            </div>

            <div className="flex gap-2 justify-end">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => (s - 1) as any)}
                  className="px-4 py-2 bg-white border border-slate-200 text-slate-700 font-bold uppercase tracking-widest text-[10px] rounded-sm hover:bg-slate-100 transition"
                >
                  Retour
                </button>
              )}
              
              {step < 4 ? (
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase tracking-widest text-[10px] rounded-sm transition flex items-center gap-1"
                >
                  Continuer
                  <ChevronRight size={14} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handlePay}
                  disabled={loading}
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold uppercase tracking-widest text-[10px] rounded-sm transition flex items-center gap-2 shadow-sm"
                >
                  {loading ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      Validation en cours...
                    </>
                  ) : (
                    'Confirmer & Payer'
                  )}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
