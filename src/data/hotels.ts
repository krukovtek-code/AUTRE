/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Hotel, Room } from '../types';

export const INITIAL_HOTELS: Hotel[] = [
  {
    id: 'h1',
    name: 'Hôtel des Thermes Antsirabe',
    description: 'Monument historique emblématique d’Antsirabe, célèbre pour avoir accueilli le Roi Mohammed V de Maroc lors de son exil. Un havre de paix combinant charme colonial, histoire et bien-être.',
    extendedDescription: 'Situé au cœur de la ville thermale, face à un parc majestueux, l’Hôtel des Thermes est une adresse légendaire. Disposant d’une immense piscine olympique (non chauffée), d’un grand salon de réception avec cheminée, et de chambres chargées d’histoire. Cet établissement de prestige incarne l’élégance intemporelle malgache.',
    address: 'Place de l’Indépendance, Antsirabe 110, Madagascar',
    gps: { lat: -19.8631, lng: 47.0325, formatted: '19°51\'47.2"S 47°01\'57.0"E' },
    stars: 4,
    rating: 4.8,
    reviewsCount: 124,
    photos: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80'
    ],
    services: ['wifi', 'parking', 'restaurant', 'piscine', 'spa', 'bar', 'jardin', 'salle_reunion'],
    ownerId: 'owner_thermes',
    ownerName: 'Société d’Exploitation des Thermes',
    subscription: {
      type: 'elite',
      pricePerMonth: 120000,
      startDate: '2026-01-01',
      expiryDate: '2027-01-01',
      status: 'active'
    },
    status: 'approved',
    isPromoted: true,
    createdAt: '2025-12-15'
  },
  {
    id: 'h2',
    name: 'Plumeria Hotel',
    description: 'Hôtel moderne et chaleureux offrant des prestations haut de gamme avec une décoration raffinée alliant bois locaux (palissandre) et lignes contemporaines.',
    extendedDescription: 'Le Plumeria Hotel est renommé pour son confort moderne absolu au centre d’Antsirabe. Son restaurant gourmet propose des spécialités fusionnant gastronomie française et saveurs locales. Son spa haut de gamme propose des massages aux huiles essentielles de Madagascar.',
    address: 'Rue Jean Ralaimongo, Antsirabe 110, Madagascar',
    gps: { lat: -19.8595, lng: 47.0351, formatted: '19°51\'34.2"S 47°02\'06.4"E' },
    stars: 3,
    rating: 4.7,
    reviewsCount: 88,
    photos: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80'
    ],
    services: ['wifi', 'parking', 'restaurant', 'spa', 'bar', 'climatisation'],
    ownerId: 'owner_plumeria',
    ownerName: 'Mamy Rakotomalala',
    subscription: {
      type: 'elite',
      pricePerMonth: 120000,
      startDate: '2026-02-15',
      expiryDate: '2027-02-15',
      status: 'active'
    },
    status: 'approved',
    isPromoted: true,
    createdAt: '2026-02-15'
  },
  {
    id: 'h3',
    name: 'Hôtel Vatolahy',
    description: 'Une véritable institution à Antsirabe offrant un cadre luxueux et traditionnel, des boiseries splendides et un accueil typiquement malgache d’exception.',
    extendedDescription: 'L’Hôtel Vatolahy, doté d’une élégante architecture, offre un cadre romantique idéal. L’établissement se distingue par ses chambres finement décorées d’artisanat local, son excellente table d’hôtes réputée et son ambiance de salon de thé cossu où crépite un feu de cheminée durant les fraîches soirées d’hiver d’Antsirabe.',
    address: 'Rue du Maréchal Foch, Antsirabe 110, Madagascar',
    gps: { lat: -19.8654, lng: 47.0308, formatted: '19°51\'55.4"S 47°01\'50.9"E' },
    stars: 3,
    rating: 4.6,
    reviewsCount: 74,
    photos: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1568495248636-6432b97bd949?auto=format&fit=crop&w=800&q=80'
    ],
    services: ['wifi', 'parking', 'restaurant', 'bar', 'jardin', 'climatisation'],
    ownerId: 'owner_vatolahy',
    ownerName: 'Vero Randrianarisoa',
    subscription: {
      type: 'premium',
      pricePerMonth: 80000,
      startDate: '2026-03-01',
      expiryDate: '2027-03-01',
      status: 'active'
    },
    status: 'approved',
    isPromoted: false,
    createdAt: '2026-01-10'
  },
  {
    id: 'h4',
    name: 'Couleur Café',
    description: 'Bungalows en briques et toits de chaume dans un jardin verdoyant. Des chambres avec cheminée privative pour une expérience de confort inégalée.',
    extendedDescription: 'Situé dans un quartier calme, Couleur Café charme immédiatement par sa douceur de vivre. Les bungalows, spacieux et individuels, disposent tous de cheminées qu’un majordome allume sur demande en soirée. Un grand jardin fleuri, une boutique d’artisanat d’art et un petit-déjeuner maison d’exception en font un coup de cœur absolu.',
    address: 'Route d’Andraikiba, Antsirabe 110, Madagascar',
    gps: { lat: -19.8672, lng: 47.0188, formatted: '19°52\'01.9"S 47°01\'07.7"E' },
    stars: 3,
    rating: 4.9,
    reviewsCount: 95,
    photos: [
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80'
    ],
    services: ['wifi', 'parking', 'restaurant', 'bar', 'jardin', 'cheminee'],
    ownerId: 'owner_couleurcafe',
    ownerName: 'Lanto Alida',
    subscription: {
      type: 'premium',
      pricePerMonth: 80000,
      startDate: '2026-01-20',
      expiryDate: '2027-01-20',
      status: 'active'
    },
    status: 'approved',
    isPromoted: false,
    createdAt: '2026-01-20'
  },
  {
    id: 'h5',
    name: 'Eco Lodge Les Chambres du Voyageur',
    description: 'Un magnifique domaine écologique entouré de jardins tropicaux luxuriants, doté d’une piscine et alimenté à 100% à l’énergie solaire.',
    extendedDescription: 'Les Chambres du Voyageur offrent une déconnexion complète. Un étang aux nénuphars, des sentiers arborés, une belle piscine rafraîchissante et une cuisine bio de la ferme à la table font de cet éco-lodge une escale idéale pour les amoureux de nature et de tourisme responsable.',
    address: 'Bâtiment Voyageur, Route de la source, Antsirabe 110, Madagascar',
    gps: { lat: -19.8788, lng: 47.0382, formatted: '19°52\'43.7"S 47°02\'17.5"E' },
    stars: 3,
    rating: 4.7,
    reviewsCount: 61,
    photos: [
      'https://images.unsplash.com/photo-1549693578-d683be217e58?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80'
    ],
    services: ['wifi', 'parking', 'restaurant', 'piscine', 'jardin', 'solaire'],
    ownerId: 'owner_voyageur',
    ownerName: 'Raoul Germain',
    subscription: {
      type: 'premium',
      pricePerMonth: 80000,
      startDate: '2026-02-10',
      expiryDate: '2027-02-10',
      status: 'active'
    },
    status: 'approved',
    isPromoted: false,
    createdAt: '2026-02-10'
  },
  {
    id: 'h6',
    name: 'Villa Sylvestre',
    description: 'Résidence de charme chargée d’histoire, caractérisée par une architecture traditionnelle des Hautes Terres et des intérieurs raffinés boisés.',
    extendedDescription: 'La Villa Sylvestre est une ancienne demeure coloniale soigneusement restaurée avec beaucoup de goût. Située en plein centre-ville mais à l’abri du bruit, elle propose des chambres douillettes chauffées en hiver, décorées avec d’authentiques meubles anciens malgaches.',
    address: 'Rue Sylvain Roux, Antsirabe 110, Madagascar',
    gps: { lat: -19.8601, lng: 47.0311, formatted: '19°51\'36.4"S 47°01\'52.0"E' },
    stars: 3,
    rating: 4.5,
    reviewsCount: 43,
    photos: [
      'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80'
    ],
    services: ['wifi', 'parking', 'restaurant', 'jardin', 'cheminee'],
    ownerId: 'owner_sylvestre',
    ownerName: 'Sylvestre Ratsimbazafy',
    subscription: {
      type: 'premium',
      pricePerMonth: 80000,
      startDate: '2026-03-10',
      expiryDate: '2027-03-10',
      status: 'active'
    },
    status: 'approved',
    isPromoted: false,
    createdAt: '2026-03-10'
  },
  {
    id: 'h7',
    name: 'Chambres d’Hôtes Le Trianon',
    description: 'Une ravissante bâtisse historique à la gestion familiale, réputée pour sa cuisine généreuse et son ambiance d’autrefois chaleureuse.',
    extendedDescription: 'Situé à proximité immédiate de la gare d’Antsirabe, Le Trianon propose des chambres confortables et spacieuses au style rustique charmant. Un coin cheminée chaleureux et un bistrot français de premier ordre en font une halte gourmande incontournable de la ville thermale.',
    address: 'Avenue de la Gare, Antsirabe 110, Madagascar',
    gps: { lat: -19.8582, lng: 47.0329, formatted: '19°51\'29.5"S 47°01\'58.4"E' },
    stars: 2,
    rating: 4.4,
    reviewsCount: 39,
    photos: [
      'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=800&q=80'
    ],
    services: ['wifi', 'parking', 'restaurant', 'bar'],
    ownerId: 'owner_trianon',
    ownerName: 'Pierre Dubois',
    subscription: {
      type: 'basic',
      pricePerMonth: 50000,
      startDate: '2026-01-05',
      expiryDate: '2026-12-05',
      status: 'active'
    },
    status: 'approved',
    isPromoted: false,
    createdAt: '2026-01-05'
  },
  {
    id: 'h8',
    name: 'Hôtel Souimanga Andraikiba',
    description: 'Situé au bord du légendaire lac volcanique d’Andraikiba, cet établissement propose un hébergement poétique au grand calme en pleine nature.',
    extendedDescription: 'Le Souimanga Lodge propose une expérience rurale et paisible à seulement 7km de la ville d’Antsirabe. Ses terrasses surplombent le lac d’Andraikiba, offrant de splendides couchers de soleil. Idéal pour faire le tour du lac à pied ou en VTT.',
    address: 'Bord du Lac Andraikiba, Route de Betafo, Antsirabe 110, Madagascar',
    gps: { lat: -19.8710, lng: 46.9690, formatted: '19°52\'15.6"S 46°58\'08.4"E' },
    stars: 3,
    rating: 4.6,
    reviewsCount: 52,
    photos: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80'
    ],
    services: ['wifi', 'parking', 'restaurant', 'jardin', 'vtt', 'activités_lac'],
    ownerId: 'owner_souimanga',
    ownerName: 'Fara Andrianina',
    subscription: {
      type: 'premium',
      pricePerMonth: 80000,
      startDate: '2026-04-01',
      expiryDate: '2027-04-01',
      status: 'active'
    },
    status: 'approved',
    isPromoted: false,
    createdAt: '2026-04-01'
  },
  {
    id: 'h9',
    name: 'Green Land Lodge',
    description: 'Lodge éco-responsable axé sur le bien-être et l’autosuffisance dans un cadre rustique chic très soigné.',
    extendedDescription: 'Le Green Land Lodge prône l’harmonie avec la nature. Doté de structures en bois massif, de jardins en permaculture approvisionnant le restaurant, et d’un spa prodiguant des soins d’herboristerie malgache traditionnelle.',
    address: 'Quartier Antanetibe, Antsirabe 110, Madagascar',
    gps: { lat: -19.8450, lng: 47.0420, formatted: '19°50\'42.0"S 47°02\'31.2"E' },
    stars: 3,
    rating: 4.8,
    reviewsCount: 29,
    photos: [
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=80'
    ],
    services: ['wifi', 'parking', 'restaurant', 'jardin', 'spa', 'solaire'],
    ownerId: 'owner_greenland',
    ownerName: 'Norbert Rajaona',
    subscription: {
      type: 'premium',
      pricePerMonth: 80000,
      startDate: '2026-03-15',
      expiryDate: '2027-03-15',
      status: 'active'
    },
    status: 'approved',
    isPromoted: false,
    createdAt: '2026-03-15'
  },
  {
    id: 'h10',
    name: 'Hôtel H1 Antsirabe',
    description: 'Hôtel urbain, fonctionnel et ultra-propre, conçu pour les voyageurs d’affaires ou de passage recherchant le meilleur rapport qualité-prix.',
    extendedDescription: 'Le H1 Antsirabe propose des chambres de style moderne et minimaliste très confortables, d’une propreté irréprochable avec connexion internet par fibre optique très rapide, idéales pour les professionnels.',
    address: 'Route Nationale 7, Entrée Ville, Antsirabe 110, Madagascar',
    gps: { lat: -19.8492, lng: 47.0385, formatted: '19°50\'57.1"S 47°02\'18.6"E' },
    stars: 2,
    rating: 4.3,
    reviewsCount: 47,
    photos: [
      'https://images.unsplash.com/photo-1554009975-d74653b849f1?auto=format&fit=crop&w=800&q=80'
    ],
    services: ['wifi', 'parking', 'bar', 'climatisation'],
    ownerId: 'owner_h1',
    ownerName: 'Hery Randria',
    subscription: {
      type: 'basic',
      pricePerMonth: 50000,
      startDate: '2026-02-01',
      expiryDate: '2027-02-01',
      status: 'active'
    },
    status: 'approved',
    isPromoted: false,
    createdAt: '2026-01-30'
  },
  {
    id: 'h11',
    name: 'Hôtel Camélia',
    description: 'Hôtel classique et familial idéalement situé au cœur du quartier des banques et de l’administration commerciale.',
    extendedDescription: 'L’Hôtel Camélia propose des chambres basiques mais chaleureuses et spacieuses. Un accueil très attentionné, un service de blanchisserie impeccable et une proximité avec les restaurants font de cet hôtel une base idéale.',
    address: 'Rue d’Andrano, Antsirabe 110, Madagascar',
    gps: { lat: -19.8615, lng: 47.0338, formatted: '19°51\'41.4"S 47°02\'01.7"E' },
    stars: 2,
    rating: 4.1,
    reviewsCount: 31,
    photos: [
      'https://images.unsplash.com/photo-1543968332-f99478b1ebdc?auto=format&fit=crop&w=800&q=80'
    ],
    services: ['wifi', 'parking', 'restaurant'],
    ownerId: 'owner_camelia',
    ownerName: 'Aline Razafindrakoto',
    subscription: {
      type: 'basic',
      pricePerMonth: 50000,
      startDate: '2026-01-15',
      expiryDate: '2027-01-15',
      status: 'active'
    },
    status: 'approved',
    isPromoted: false,
    createdAt: '2026-01-15'
  },
  {
    id: 'h12',
    name: 'La Résidence d’Antsirabe',
    description: 'Bâtisse élégante avec un superbe patio, offrant un cadre paisible et intime et un service sur mesure.',
    extendedDescription: 'La Résidence d’Antsirabe est réputée pour sa tranquillité absolue. Des chambres agréablement décorées s’articulent autour d’un salon chaleureux équipé de jeux de société et d’une belle bibliothèque, idéal pour se reposer.',
    address: 'Rue de la Fonderie, Antsirabe 110, Madagascar',
    gps: { lat: -19.8640, lng: 47.0292, formatted: '19°51\'50.4"S 47°01\'45.1"E' },
    stars: 2,
    rating: 4.2,
    reviewsCount: 22,
    photos: [
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=80'
    ],
    services: ['wifi', 'parking', 'restaurant', 'jardin'],
    ownerId: 'owner_residence',
    ownerName: 'Michel Rakoto',
    subscription: {
      type: 'basic',
      pricePerMonth: 50000,
      startDate: '2026-05-01',
      expiryDate: '2027-05-01',
      status: 'active'
    },
    status: 'approved',
    isPromoted: false,
    createdAt: '2026-04-20'
  },
  {
    id: 'h13',
    name: 'Hôtel Hasina',
    description: 'Une adresse abordable et simple au cœur bouillonnant de la ville, idéale pour les routards et aventuriers.',
    extendedDescription: 'L’Hôtel Hasina propose des chambres économiques et fonctionnelles à proximité du grand marché d’Asabotsy. C’est un point de départ abordable pour explorer la ville thermale à bord des fameux pousse-pousse multicolores.',
    address: 'Près du Marché Asabotsy, Antsirabe 110, Madagascar',
    gps: { lat: -19.8550, lng: 47.0370, formatted: '19°51\'18.0"S 47°02\'13.2"E' },
    stars: 1,
    rating: 3.9,
    reviewsCount: 18,
    photos: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80'
    ],
    services: ['parking', 'restaurant'],
    ownerId: 'owner_hasina',
    ownerName: 'Hasina Rajaonarison',
    subscription: {
      type: 'basic',
      pricePerMonth: 50000,
      startDate: '2026-03-01',
      expiryDate: '2026-09-01',
      status: 'active'
    },
    status: 'approved',
    isPromoted: false,
    createdAt: '2026-02-28'
  },
  {
    id: 'h14',
    name: 'Hôtel Diamant',
    description: 'Établissement spacieux de style traditionnel, apprécié pour l’accueil de groupes et de grandes familles.',
    extendedDescription: 'Idéalement équipé de vastes parkings sécurisés et de chambres familiales communicantes, l’Hôtel Diamant offre un hébergement chaleureux et efficace pour les voyageurs arpentant la route nationale 7.',
    address: 'Route de Fandriana, Antsirabe 110, Madagascar',
    gps: { lat: -19.8720, lng: 47.0450, formatted: '19°52\'19.2"S 47°02\'42.0"E' },
    stars: 2,
    rating: 4.0,
    reviewsCount: 26,
    photos: [
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80'
    ],
    services: ['wifi', 'parking', 'restaurant'],
    ownerId: 'owner_diamant',
    ownerName: 'Zoly Ramilison',
    subscription: {
      type: 'basic',
      pricePerMonth: 50000,
      startDate: '2026-02-10',
      expiryDate: '2027-02-10',
      status: 'active'
    },
    status: 'approved',
    isPromoted: false,
    createdAt: '2026-02-08'
  },
  {
    id: 'h15',
    name: 'Le Karibo Hotel',
    description: 'Une maison d’hôtes intime et typique incarnant la légendaire hospitalité et gentillesse malgache.',
    extendedDescription: 'Le Karibo vous accueille « comme à la maison ». Notre personnel aux petits soins se fera un plaisir de vous recommander les meilleurs circuits de randonnées et artisans sculpteurs de cornes de zébu d’Antsirabe.',
    address: 'Quartier Mahazoarivo, Antsirabe 110, Madagascar',
    gps: { lat: -19.8650, lng: 47.0410, formatted: '19°51\'54.0"S 47°02\'27.6"E' },
    stars: 2,
    rating: 4.3,
    reviewsCount: 15,
    photos: [
      'https://images.unsplash.com/photo-1495562569060-2eec283d5391?auto=format&fit=crop&w=800&q=80'
    ],
    services: ['wifi', 'parking', 'restaurant', 'jardin'],
    ownerId: 'owner_karibo',
    ownerName: 'Marie Jeanne',
    subscription: {
      type: 'basic',
      pricePerMonth: 50000,
      startDate: '2026-04-15',
      expiryDate: '2027-04-15',
      status: 'active'
    },
    status: 'approved',
    isPromoted: false,
    createdAt: '2026-04-10'
  },
  {
    id: 'h16',
    name: 'Royal Palace Hotel',
    description: 'Hôtel de grand standing situé au calme à Antsirabe, offrant une piscine extérieure, un restaurant gastronomique et un service haut de gamme de premier ordre.',
    extendedDescription: 'Le Royal Palace Hotel est l’une des adresses modernes de référence d’Antsirabe. Doté d’une architecture somptueuse, de jardins d’une tenue impeccable, d’une très belle piscine chauffée et de suites d’affaires hautement équipées. Son personnel s’assure d’un service personnalisé royal.',
    address: 'Rue Philibert Tsiranana, Antsirabe 110, Madagascar',
    gps: { lat: -19.8661, lng: 47.0345, formatted: '19°51\'57.9"S 47°02\'04.2"E' },
    stars: 3,
    rating: 4.6,
    reviewsCount: 79,
    photos: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'
    ],
    services: ['wifi', 'parking', 'restaurant', 'bar', 'piscine', 'climatisation', 'jardin'],
    ownerId: 'owner_royalpalace',
    ownerName: 'Rasoa Heritiana',
    subscription: {
      type: 'premium',
      pricePerMonth: 80000,
      startDate: '2026-05-10',
      expiryDate: '2027-05-10',
      status: 'active'
    },
    status: 'approved',
    isPromoted: false,
    createdAt: '2026-05-10'
  },
  {
    id: 'h17',
    name: 'Flower Palace Hotel',
    description: 'Une alliance d’élégance contemporaine et de convivialité, célèbre pour son magnifique spa de relaxation et ses buffets thématiques du week-end.',
    extendedDescription: 'Niché à quelques minutes du centre thermal, le Flower Palace Hotel se distingue par ses chambres spacieuses, ses balcons fleuris et son spa réputé utilisant des huiles essentielles de Madagascar. Son restaurant propose d’excellents mets malgaches traditionnels revisités.',
    address: 'Rue Dr. Joseph Raseta, Antsirabe 110, Madagascar',
    gps: { lat: -19.8542, lng: 47.0361, formatted: '19°51\'15.1"S 47°02\'10.0"E' },
    stars: 3,
    rating: 4.4,
    reviewsCount: 65,
    photos: [
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80'
    ],
    services: ['wifi', 'parking', 'restaurant', 'spa', 'bar', 'climatisation'],
    ownerId: 'owner_flowerpalace',
    ownerName: 'Andry Solofonirina',
    subscription: {
      type: 'elite',
      pricePerMonth: 120000,
      startDate: '2026-04-01',
      expiryDate: '2027-04-01',
      status: 'active'
    },
    status: 'approved',
    isPromoted: true,
    createdAt: '2026-03-25'
  },
  {
    id: 'h18',
    name: 'Imperial Hotel Antsirabe',
    description: 'Hôtel classique confortable idéalement positionné, alliant charme d’autrefois chaleureux, chambres bien chauffées et excellent rapport qualité-prix.',
    extendedDescription: 'L’Imperial Hotel offre un accès direct aux principales attractions d’Antsirabe. Ses intérieurs de bois de palissandre ciré procurent une ambiance cosy. Idéal pour les familles et voyageurs d’affaires cherchant un séjour efficace et authentique dans la ville d’eau.',
    address: 'Avenue de la Myre de Vilers, Antsirabe 110, Madagascar',
    gps: { lat: -19.8598, lng: 47.0332, formatted: '19°51\'35.3"S 47°01\'59.5"E' },
    stars: 2,
    rating: 4.1,
    reviewsCount: 42,
    photos: [
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=80'
    ],
    services: ['wifi', 'parking', 'restaurant', 'bar'],
    ownerId: 'owner_imperial',
    ownerName: 'Michel Ramanantsoa',
    subscription: {
      type: 'basic',
      pricePerMonth: 50000,
      startDate: '2026-06-01',
      expiryDate: '2027-06-01',
      status: 'active'
    },
    status: 'approved',
    isPromoted: false,
    createdAt: '2026-05-28'
  }
];

export const DEFAULT_ROOMS: Room[] = [
  // h1: Thermes
  { id: 'r1_1', hotelId: 'h1', type: 'Chambre Coloniale Standard', price: 120000, capacity: 2, availability: true, description: 'Chambre historique confortable avec mobilier d’époque et vue sur le jardin thermal.', photos: ['https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=400&q=80'] },
  { id: 'r1_2', hotelId: 'h1', type: 'Suite Royale Mohammed V', price: 350000, capacity: 2, availability: true, description: 'La réplique exacte de la suite occupée par la famille royale marocaine, spacieuse avec cheminée active.', photos: ['https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=400&q=80'] },
  { id: 'r1_3', hotelId: 'h1', type: 'Chambre Familiale Thermale', price: 180000, capacity: 4, availability: true, description: 'Grande chambre lumineuse idéale pour les familles explorant Antsirabe.', photos: ['https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=400&q=80'] },

  // h2: Plumeria
  { id: 'r2_1', hotelId: 'h2', type: 'Chambre Double Palissandre', price: 150000, capacity: 2, availability: true, description: 'Équipée d’un lit King-size en bois de palissandre précieux et d’une douche à l’italienne.', photos: ['https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=400&q=80'] },
  { id: 'r2_2', hotelId: 'h2', type: 'Suite Deluxe Plumeria', price: 280000, capacity: 2, availability: true, description: 'Suite luxueuse avec jacuzzi privatif chaud et coin salon contemporain confortable.', photos: ['https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=400&q=80'] },

  // h3: Vatolahy
  { id: 'r3_1', hotelId: 'h3', type: 'Chambre Traditionnelle Cozy', price: 110000, capacity: 2, availability: true, description: 'Une ambiance boisée très douce, équipée d’un système de chauffage d’appoint pour l’hiver.', photos: ['https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=400&q=80'] },
  { id: 'r3_2', hotelId: 'h3', type: 'Suite Prestige Vatolahy', price: 210000, capacity: 3, availability: true, description: 'Spacieuse et superbement ouvragée par les menuisiers de renom d’Ambositra.', photos: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80'] },

  // h4: Couleur Cafe
  { id: 'r4_1', hotelId: 'h4', type: 'Bungalow Jardin avec Cheminée', price: 160000, capacity: 2, availability: true, description: 'Bungalow individuel blotti dans les fleurs, avec sa cheminée privée allumée chaque soir.', photos: ['https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=400&q=80'] },
  { id: 'r4_2', hotelId: 'h4', type: 'Bungalow Familial Couleur Café', price: 240000, capacity: 4, availability: true, description: 'Grande mezzanine boisée accueillant toute la famille dans une ambiance de chalet malgache.', photos: ['https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=400&q=80'] },

  // h5: Eco Lodge
  { id: 'r5_1', hotelId: 'h5', type: 'Bungalow Solaire Nature', price: 130000, capacity: 2, availability: true, description: 'Alimenté en électricité et eau chaude par capteurs solaires haut de gamme. Vue magnifique sur le potager.', photos: ['https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=400&q=80'] },

  // h6: Villa Sylvestre
  { id: 'r6_1', hotelId: 'h6', type: 'Chambre Prestige Sylvestre', price: 140000, capacity: 2, availability: true, description: 'Planchers cirés d’époque, lit à baldaquin traditionnel sculpté en bois précieux.', photos: ['https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=400&q=80'] },

  // h7: Le Trianon
  { id: 'r7_1', hotelId: 'h7', type: 'Chambre Classique Double', price: 90000, capacity: 2, availability: true, description: 'Confortable avec literie douillette au cœur d’une bâtisse d’époque centenaire.', photos: ['https://images.unsplash.com/photo-1560185893-a55cbc2c78a9?auto=format&fit=crop&w=400&q=80'] },

  // h8: Souimanga
  { id: 'r8_1', hotelId: 'h8', type: 'Chambre Vue Lac', price: 140000, capacity: 2, availability: true, description: 'Fenêtres ouvrant directement sur le lac Andraikiba, bercé par le chant des oiseaux endémiques.', photos: ['https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=400&q=80'] },

  // h9: Green Land
  { id: 'r9_1', hotelId: 'h9', type: 'Chambre Rustique Chic', price: 150000, capacity: 2, availability: true, description: 'Épurée, élégante, conçue en matériaux locaux, lit en lin naturel hautement respirant.', photos: ['https://images.unsplash.com/photo-1611048267451-e6ed903d4a38?auto=format&fit=crop&w=400&q=80'] },

  // h10: H1
  { id: 'r10_1', hotelId: 'h10', type: 'Chambre Standard Fibre Internet', price: 95000, capacity: 2, availability: true, description: 'Parfaite pour les séjours de travail, climatisation silencieuse, bureau de travail.', photos: ['https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=400&q=80'] },

  // h11: Camelia
  { id: 'r11_1', hotelId: 'h11', type: 'Chambre Double Confort', price: 80000, capacity: 2, availability: true, description: 'Simple, propre et efficace pour les voyageurs d’affaires ou de passage.', photos: ['https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=400&q=80'] },

  // h12: Residence
  { id: 'r12_1', hotelId: 'h12', type: 'Chambre Cozy Patio', price: 85000, capacity: 2, availability: true, description: 'Chambre mignonne donnant directement sur le patio calme et fleuri.', photos: ['https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=400&q=80'] },

  // h13: Hasina
  { id: 'r13_1', hotelId: 'h13', type: 'Chambre Standard Éco', price: 60000, capacity: 2, availability: true, description: 'Chambre basique très économique au cœur de la vie urbaine d’Antsirabe.', photos: ['https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=400&q=80'] },

  // h14: Diamant
  { id: 'r14_1', hotelId: 'h14', type: 'Grande Chambre Familiale', price: 100000, capacity: 4, availability: true, description: 'Parfaite pour 4 personnes, calme avec eau chaude garantie 24h/24.', photos: ['https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=400&q=80'] },

  // h15: Karibo
  { id: 'r15_1', hotelId: 'h15', type: 'Chambre d’Hôtes Chaleureuse', price: 75000, capacity: 2, availability: true, description: 'Une véritable ambiance locale, lit confortable avec moustiquaire fournie.', photos: ['https://images.unsplash.com/photo-1495562569060-2eec283d5391?auto=format&fit=crop&w=400&q=80'] },

  // h16: Royal Palace
  { id: 'r16_1', hotelId: 'h16', type: 'Chambre Exécutive Privilège', price: 190000, capacity: 2, availability: true, description: 'Luxe contemporain, literie douillette de premier ordre, balcon privé fleuri avec vue sur piscine.', photos: ['https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=400&q=80'] },
  { id: 'r16_2', hotelId: 'h16', type: 'Suite Impériale Royale', price: 320000, capacity: 3, availability: true, description: 'La plus belle suite du Royal Palace, combinant espace de vie d’affaires, salon cosy et douche sensorielle.', photos: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80'] },

  // h17: Flower Palace
  { id: 'r17_1', hotelId: 'h17', type: 'Chambre Confort Balcon Fleuri', price: 140000, capacity: 2, availability: true, description: 'Chambre spacieuse agrémentée de touches florales d’Antsirabe, douche chaude moderne.', photos: ['https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=400&q=80'] },

  // h18: Imperial
  { id: 'r18_1', hotelId: 'h18', type: 'Chambre Impériale Standard', price: 95000, capacity: 2, availability: true, description: 'Décoration en bois de palissandre ciré traditionnel, lit double confortable avec moustiquaire.', photos: ['https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=400&q=80'] }
];
