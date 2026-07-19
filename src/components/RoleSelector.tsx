/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Role } from '../types';
import { Shield, User, Hotel, HelpCircle, Compass, LogIn, LogOut } from 'lucide-react';

interface RoleSelectorProps {
  currentRole: Role;
  onChangeRole: (role: Role) => void;
  selectedHotelId: string;
  setSelectedHotelId: (id: string) => void;
  hotels: Array<{ id: string; name: string }>;
  currentUser: any;
  onOpenAuthModal: () => void;
  onLogout: () => void;
}

export default function RoleSelector({
  currentRole,
  onChangeRole,
  selectedHotelId,
  setSelectedHotelId,
  hotels,
  currentUser,
  onOpenAuthModal,
  onLogout
}: RoleSelectorProps) {
  return (
    <div className="bg-slate-950 text-white py-2.5 px-4 shadow-xl flex flex-wrap items-center justify-between gap-3 border-b border-slate-900 relative z-50 font-sans">
      <div className="flex items-center gap-2">
        <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        <span className="font-mono text-[10px] text-slate-300 font-bold tracking-wider uppercase">
          ANTISIRABE CONNECT • CONSOLE DE SIMULATION MVP
        </span>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-[10px] uppercase font-black tracking-wider text-slate-400 mr-1 hidden sm:inline">Rôle actif :</span>
        
        <div className="bg-slate-900 rounded-sm p-0.5 flex gap-1 border border-slate-800">
          <button
            onClick={() => onChangeRole('tourist')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-sm text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
              currentRole === 'tourist'
                ? 'bg-amber-600 text-white shadow-md font-black'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
            id="btn-role-tourist"
          >
            <User size={12} />
            Touriste
          </button>

          <button
            onClick={() => onChangeRole('guide')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-sm text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
              currentRole === 'guide'
                ? 'bg-amber-600 text-white shadow-md font-black'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
            id="btn-role-guide"
          >
            <Compass size={12} />
            Guide
          </button>

          <button
            onClick={() => onChangeRole('hotelier')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-sm text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
              currentRole === 'hotelier'
                ? 'bg-amber-600 text-white shadow-md font-black'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
            id="btn-role-hotelier"
          >
            <Hotel size={12} />
            Hôtelier
          </button>

          <button
            onClick={() => onChangeRole('admin')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-sm text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
              currentRole === 'admin'
                ? 'bg-amber-600 text-white shadow-md font-black'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
            id="btn-role-admin"
          >
            <Shield size={12} />
            Admin
          </button>
        </div>

        {currentRole === 'hotelier' && hotels.length > 0 && (
          <div className="flex items-center gap-1.5 bg-slate-900 px-2.5 py-1 rounded-sm border border-slate-850">
            <span className="text-[9px] text-slate-400 uppercase tracking-wider font-extrabold">Hôtel :</span>
            <select
              value={selectedHotelId}
              onChange={(e) => setSelectedHotelId(e.target.value)}
              className="bg-transparent text-[10px] text-amber-500 border-none outline-none font-bold uppercase cursor-pointer"
              id="select-hotel-manager"
            >
              {hotels.map((h) => (
                <option key={h.id} value={h.id} className="bg-slate-900 text-white">
                  {h.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="flex items-center gap-3">
        {currentUser ? (
          <div className="flex items-center gap-2">
            <span className="text-[10px] bg-slate-900 border border-slate-800 text-slate-300 px-2 py-1 rounded-sm font-bold font-mono">
              👤 {currentUser.name}
            </span>
            <button
              onClick={onLogout}
              className="p-1.5 bg-slate-900 hover:bg-slate-800 text-rose-400 border border-slate-800 rounded-sm text-xs flex items-center gap-1 font-bold uppercase tracking-wider cursor-pointer"
              title="Se déconnecter"
            >
              <LogOut size={12} />
              <span className="hidden sm:inline text-[9px]">Quitter</span>
            </button>
          </div>
        ) : (
          <button
            onClick={onOpenAuthModal}
            className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white text-[10px] font-bold uppercase tracking-wider rounded-sm flex items-center gap-1.5 transition cursor-pointer"
          >
            <LogIn size={12} />
            Se Connecter / S'Inscrire
          </button>
        )}

        <div className="hidden lg:flex items-center gap-2 text-slate-400 text-[10px] uppercase font-bold tracking-wider">
          <HelpCircle size={13} className="text-amber-500" />
          <span>Abonnements Certifiés Actifs</span>
        </div>
      </div>
    </div>
  );
}
