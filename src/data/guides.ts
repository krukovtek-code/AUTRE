/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PointOfInterest, GuideProfile } from '../types';

export const INITIAL_GUIDE_PROFILES: GuideProfile[] = [
  {
    id: 'g1',
    userId: 'guide_hery',
    name: 'Hery Randriamalala',
    bio: 'Passionné de géologie et d’histoire locale, je guide les explorateurs depuis plus de 15 ans à travers les cratères volcaniques et les forêts de tapia du Vakinankaratra.',
    specialty: 'Randonnées & Géologie',
    languages: ['Français', 'Anglais', 'Malagasy'],
    phone: '+261 34 56 789 01',
    email: 'hery.guide@gmail.com',
    pricePerDay: 75000,
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    experienceYears: 15,
    subscriptionStatus: 'active',
    trialStartDate: '2026-07-10',
    paymentRequested: false
  },
  {
    id: 'g2',
    userId: 'guide_leila',
    name: 'Leïla Razafy',
    bio: 'Artisanat, marchés locaux et secrets culinaires d’Antsirabe n’ont plus de secrets pour moi. Accompagnez-moi pour une immersion authentique chez l’habitant.',
    specialty: 'Immersion Culturelle & Artisanat',
    languages: ['Français', 'Italien', 'Malagasy'],
    phone: '+261 32 45 612 89',
    email: 'leila.antsirabe@yahoo.fr',
    pricePerDay: 60000,
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    experienceYears: 6,
    subscriptionStatus: 'trial',
    trialStartDate: '2026-07-16',
    paymentRequested: false
  }
];

export const INITIAL_GUIDES: PointOfInterest[] = [
  {
    id: 'poi1',
    title: 'Le Sacré Lac Tritriva',
    category: 'attraction',
    description: 'Niché à 17 km d’Antsirabe, ce lac de cratère volcanique d’un vert émeraude profond fascine par ses falaises abruptes et sa forme mystique qui rappelle la carte de Madagascar. Selon la légende locale, deux amoureux interdits s’y jetèrent pour sceller leur union éternelle.',
    address: 'Route de Tritriva, Antsirabe, Madagascar',
    photo: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
    isExpert: true,
    expertName: 'Hery Randriamalala',
    expertBio: 'Guide naturaliste certifié de l’Office Régional du Tourisme du Vakinankaratra',
    likes: 42,
    likedBy: [],
    createdAt: '2026-05-10'
  },
  {
    id: 'poi2',
    title: 'Restaurant Le Retrait',
    category: 'restaurant',
    description: 'Une adresse gastronomique incontournable d’Antsirabe. Célèbre pour ses spécialités de canard, son foie gras artisanal d’exception et sa cuisine de terroir raffinée servie dans un cadre chaleureux.',
    address: 'Rue de l’Indépendance, Antsirabe, Madagascar',
    photo: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    contributedBy: {
      hotelId: 'h1',
      hotelName: 'Hôtel des Thermes Antsirabe'
    },
    likes: 29,
    likedBy: [],
    createdAt: '2026-06-01'
  },
  {
    id: 'poi3',
    title: 'Festival Culturel Mamahoaka',
    category: 'event',
    description: 'Le grand événement culturel annuel du Vakinankaratra. Pendant trois jours, les rues d’Antsirabe s’animent au rythme des défilés de pousse-pousse colorés, des concerts de Valiha, de Hira Gasy (opéra traditionnel des hautes terres) et de danses folkloriques réunissant des artistes de toute l’île.',
    address: 'Avenue de la Gare, Antsirabe, Madagascar',
    photo: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
    isExpert: true,
    expertName: 'Rindra Solofonirina',
    expertBio: 'Historienne et Directrice de la programmation culturelle du Vakinankaratra',
    likes: 56,
    likedBy: [],
    createdAt: '2026-06-20'
  },
  {
    id: 'poi4',
    title: 'L’Atelier d’Art de Corne de Zébu "Chez Mamy"',
    category: 'culture',
    description: 'Découvrez la transformation fascinante de la corne de zébu, emblème de Madagascar. Dans cet atelier familial renommé, vous observerez comment les artisans chauffent, redressent, façonnent et polissent cette matière noble pour créer des bijoux, saladiers et objets d’art d’une finesse incroyable.',
    address: 'Quartier d’Ambohimena, Antsirabe, Madagascar',
    photo: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
    contributedBy: {
      hotelId: 'h2',
      hotelName: 'Plumeria Hotel'
    },
    likes: 31,
    likedBy: [],
    createdAt: '2026-07-01'
  },
  {
    id: 'poi5',
    title: 'Atelier de Miniatures de Pousse-Pousse en Canettes Recyclées',
    category: 'culture',
    description: 'Une véritable prouesse d’ingéniosité locale. Les artisans d’Antsirabe recyclent des canettes d’aluminium, du fil de fer et des morceaux de plastique de récupération pour créer des maquettes miniatures ultra-précises de bicyclettes, de motos et de pousse-pousse emblématiques.',
    address: 'Rue de la Gare, Antsirabe, Madagascar',
    photo: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=800&q=80',
    isExpert: true,
    expertName: 'Jean-Baptiste Razafindrabe',
    expertBio: 'Maître Artisan d’Antsirabe, 25 ans de métier dans la miniature de précision',
    likes: 48,
    likedBy: [],
    createdAt: '2026-07-12'
  },
  {
    id: 'poi6',
    title: 'Le Grand Lac Andraikiba',
    category: 'attraction',
    description: 'Ancien cratère volcanique paisible à 7 km du centre-ville d’Antsirabe, ce lac de 5 km de circonférence est propice aux pique-niques familiaux, aux randonnées douces et aux tours en VTT. C’est un havre tranquille où s’exercent les rameurs locaux sur leurs pirogues traditionnelles.',
    address: 'Route de Betafo, Antsirabe, Madagascar',
    photo: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
    contributedBy: {
      hotelId: 'h8',
      hotelName: 'Hôtel Souimanga Andraikiba'
    },
    likes: 35,
    likedBy: [],
    createdAt: '2026-07-15'
  }
];
