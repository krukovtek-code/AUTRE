/**
 * SPDX-License-Identifier: Apache-2.0
 */

export type LanguageCode = 'mg' | 'fr' | 'en' | 'it';

export interface TranslationDict {
  appName: string;
  slogan: string;
  welcome: string;
  subtitle: string;
  searchPlaceholder: string;
  filterStars: string;
  maxPrice: string;
  guests: string;
  servicesFilter: string;
  allHotelsTitle: string;
  recommendedPOI: string;
  rickshawFactTitle: string;
  rickshawFactDesc: string;
  thermalFactTitle: string;
  thermalFactDesc: string;
  tritrivaFactTitle: string;
  tritrivaFactDesc: string;
  bookNow: string;
  viewDetails: string;
  addToCompare: string;
  removeCompare: string;
  writeReview: string;
  sendMessage: string;
  stars: string;
  freeTrialBadge: string;
  activeBookingCount: string;
  compareLimit: string;
  fihavananaTitle: string;
  fihavananaDesc: string;
  hornArtTitle: string;
  hornArtDesc: string;
  currencyFormat: string;
  discoverTab: string;
  favoritesTab: string;
  compareTab: string;
  bookingsTab: string;
  blogTab: string;
  referralTitle: string;
  referralDesc: string;
  referralCodeText: string;
  referredCountText: string;
  creditsBalanceText: string;
  exclusiveElite: string;
  partnerStandard: string;
  averageRating: string;
  reviewsCount: string;
  noResults: string;
  selectRoom: string;
  pricePerNight: string;
  roomCapacity: string;
  availableRooms: string;
  aboutHotel: string;
  hotelServices: string;
  hotelLocation: string;
  discussionTitle: string;
  typeMessagePlaceholder: string;
  sendBtn: string;
  submitReviewBtn: string;
  commentPlaceholder: string;
  reviewSuccessAlert: string;
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDict> = {
  mg: {
    appName: "Antsirabe Hotels Connect",
    slogan: "Ny vavahadin-tserasera ofisialy momba ny fizahantany ao Antsirabe, Vakinankaratra",
    welcome: "Tongasoa eto Antsirabe, Renivohitry ny Rano",
    subtitle: "Tadiavo ireo toerana mahafinaritra sy trano fandraisam-bahiny tsara indrindra ao afovoan'i Madagasikara.",
    searchPlaceholder: "Hikaroka trano fandraisam-bahiny na toerana malaza...",
    filterStars: "Sokajy (Kintana)",
    maxPrice: "Sarany ambony indrindra (isaky ny alina)",
    guests: "Isan'ny mpivahiny",
    servicesFilter: "Tolotra sy Fitaovana",
    allHotelsTitle: "Ireo trano fandraisam-bahiny mpiara-miombon'antoka ao Antsirabe",
    recommendedPOI: "Ireo toerana tsy azo dinganina ao Vakinankaratra",
    rickshawFactTitle: "Tanànan'ny Pousse-Pousse",
    rickshawFactDesc: "Misy pousse-pousse marevaka maherin'ny 3 000, Antsirabe no renivohitry ny fitaterana nentim-paharazana sy mirindra amin'ny tontolo iainana eto amin'ny Tany Atsimo.",
    thermalFactTitle: "Loharano Mafana Curative",
    thermalFactDesc: "Malaza amin'ny rano mineraly manasitrana sy ny toetrandro mangatsiatsiaka eny an-tendrombohitra, Antsirabe dia antsoina koa hoe Vichy-n'i Madagasikara.",
    tritrivaFactTitle: "Ilay Farihy feno Fady Tritriva",
    tritrivaFactDesc: "Farihy ao anaty vava-volkano izay manana endrika mitovy amin'ny sarintany Madagasikara, voahodidin'ny angano momba ny fitiavana mandrakizay an'i Rabeniomby sy Ravolahanta.",
    bookNow: "Hamandrika izao",
    viewDetails: "Hijery antsipiriany",
    addToCompare: "Ampitahaina",
    removeCompare: "Esory amin'ny fampitahana",
    writeReview: "Hanome hevitra",
    sendMessage: "Hiresaka amin'ny trano",
    stars: "kintana",
    freeTrialBadge: "Andrana maimaimpoana 3 andro",
    activeBookingCount: "Famandrihana mavitrika",
    compareLimit: "Afaka mampitaha trano fandraisam-bahiny hatramin'ny 3 ianao indray mandeha.",
    fihavananaTitle: "Ny Fihavanana Malagasy",
    fihavananaDesc: "Miaina ny firaisankina, ny fifanampiana ary ny fandraisana vahiny am-pifaliana izay mampiavaka ny vahoakan'i Vakinankaratra.",
    hornArtTitle: "Asa Tanana amin'ny Tandrok'omby",
    hornArtDesc: "Diniho ny fahaizan'ireo mpanao asa tanana mandrendrika sy mamolavola ny tandroky ny zebu ho lasa firavaka sy haingon-trano kanto dia kanto.",
    currencyFormat: "Ar",
    discoverTab: "Hikaroka",
    favoritesTab: "Sombin'ny foko",
    compareTab: "Fampitahana",
    bookingsTab: "Famandrihana",
    blogTab: "Torolalana & Bilaogy",
    referralTitle: "Fizarana & Tamby (Fihavanana)",
    referralDesc: "Asao ireo namanao hitsidika an'Antsirabe. Hahazo tombony 15 000 Ar ianao ary izy ireo koa hahazo 10 000 Ar amin'ny famandrihana voalohany.",
    referralCodeText: "Kaody fizaranao",
    referredCountText: "Namana nasaina",
    creditsBalanceText: "Tamberim-bola anananao",
    exclusiveElite: "Sokajy ambony Elite Vakinankaratra",
    partnerStandard: "Mpiara-miombon'antoka",
    averageRating: "Naoty antonony",
    reviewsCount: "hevitra",
    noResults: "Tsy misy vokany mifanaraka amin'ny fikarohanao. Andramo ovaina ny sivana.",
    selectRoom: "Hifidy efitrano",
    pricePerNight: "alina",
    roomCapacity: "Olona",
    availableRooms: "Efitrano malalaka",
    aboutHotel: "Mombamomba ny trano fandraisam-bahiny",
    hotelServices: "Tolotra omen'ny trano",
    hotelLocation: "Toerana misy azy (GPS)",
    discussionTitle: "Hiresaka mivantana amin'ny mpandray vahiny",
    typeMessagePlaceholder: "Soraty eto ny hafatrao...",
    sendBtn: "Handefa",
    submitReviewBtn: "Handefa ny Hevitrao",
    commentPlaceholder: "Zarao ny traikefanao tamin'ity trano fandraisam-bahiny ity...",
    reviewSuccessAlert: "Misaotra betsaka! Voaray ny hevitrao ary hita mivantana amin'ny tranonkala."
  },
  fr: {
    appName: "Antsirabe Hotels Connect",
    slogan: "Le portail officiel du tourisme à Antsirabe, Vakinankaratra",
    welcome: "Tongasoa eto Antsirabe, la Ville d'Eau",
    subtitle: "Découvrez la majestueuse 'Ville d'Eau' et réservez les meilleurs séjours au cœur de Madagascar.",
    searchPlaceholder: "Rechercher un hôtel, un lieu ou une spécialité...",
    filterStars: "Catégorie (Étoiles)",
    maxPrice: "Tarif maximum par nuit",
    guests: "Nombre de voyageurs",
    servicesFilter: "Services & Équipements",
    allHotelsTitle: "Établissements partenaires d'Antsirabe",
    recommendedPOI: "Incontournables du Vakinankaratra",
    rickshawFactTitle: "Capitale des Pousse-Pousse",
    rickshawFactDesc: "Avec plus de 3 000 pousse-pousse colorés, Antsirabe est la capitale incontestée de ce transport écologique typique des Hautes Terres.",
    thermalFactTitle: "Sources Thermales Bienfaisantes",
    thermalFactDesc: "Réputée pour ses eaux minérales gazeuses curatives (la fameuse Visy Gasy) et son climat frais, la ville est surnommée le Vichy malgache.",
    tritrivaFactTitle: "Le Mystique Lac Tritriva",
    tritrivaFactDesc: "Un lac de cratère sacré ayant la forme de la carte de Madagascar, habité par la légende d'amour éternel de Rabeniomby et Ravolahanta.",
    bookNow: "Réserver maintenant",
    viewDetails: "Voir les détails",
    addToCompare: "Comparer",
    removeCompare: "Retirer du comparateur",
    writeReview: "Laisser un avis",
    sendMessage: "Contacter la réception",
    stars: "étoiles",
    freeTrialBadge: "Essai gratuit 3 jours",
    activeBookingCount: "Réservations actives",
    compareLimit: "Vous pouvez comparer jusqu'à 3 hôtels simultanément.",
    fihavananaTitle: "Valeur sacrée du Fihavanana",
    fihavananaDesc: "Découvrez la solidarité, l'harmonie sociale et l'hospitalité légendaire qui caractérisent le peuple du Vakinankaratra.",
    hornArtTitle: "Artisanat en Corne de Zébu",
    hornArtDesc: "Admirez le savoir-faire des artisans locaux qui chauffent, redressent et polissent la corne pour créer des objets d'art d'une finesse incroyable.",
    currencyFormat: "Ar",
    discoverTab: "Découvrir",
    favoritesTab: "Sombin'ny foko (Favoris)",
    compareTab: "Comparateur",
    bookingsTab: "Réservations",
    blogTab: "Guides & Blog",
    referralTitle: "Parrainage & Fihavanana",
    referralDesc: "Partagez votre amour d'Antsirabe. Gagnez 15 000 Ar et offrez 10 000 Ar de crédit à vos amis parrainés dès leur premier séjour.",
    referralCodeText: "Votre code de parrainage",
    referredCountText: "Amis parrainés inscrits",
    creditsBalanceText: "Votre solde de crédits",
    exclusiveElite: "Sélection Prestige Elite Vakinankaratra",
    partnerStandard: "Hôtels Partenaires Officiels",
    averageRating: "Note moyenne",
    reviewsCount: "avis",
    noResults: "Aucun établissement ne correspond à vos critères. Essayez d'ajuster les filtres.",
    selectRoom: "Choisir cette chambre",
    pricePerNight: "nuit",
    roomCapacity: "Pers.",
    availableRooms: "Chambres disponibles",
    aboutHotel: "À propos de l'établissement",
    hotelServices: "Services proposés",
    hotelLocation: "Coordonnées de l'établissement (GPS)",
    discussionTitle: "Messagerie directe avec la réception",
    typeMessagePlaceholder: "Écrivez votre message ici...",
    sendBtn: "Envoyer",
    submitReviewBtn: "Publier l'avis",
    commentPlaceholder: "Racontez-nous votre séjour dans cet établissement...",
    reviewSuccessAlert: "Merci ! Votre avis a été publié et est visible immédiatement."
  },
  en: {
    appName: "Antsirabe Hotels Connect",
    slogan: "The official tourism gateway of Antsirabe, Vakinankaratra",
    welcome: "Tongasoa to Antsirabe, the Water City",
    subtitle: "Explore the majestic Malagasy 'Water City' and book top-rated accommodations in the highlands.",
    searchPlaceholder: "Search hotels, attractions or crafts...",
    filterStars: "Category (Stars)",
    maxPrice: "Maximum rate per night",
    guests: "Number of travelers",
    servicesFilter: "Amenities & Services",
    allHotelsTitle: "Partner Hotels in Antsirabe",
    recommendedPOI: "Vakinankaratra Highlights & Landmarks",
    rickshawFactTitle: "The Rickshaw Capital",
    rickshawFactDesc: "Boasting over 3,000 brightly colored rickshaws ('Pousse-Pousse'), Antsirabe is the ultimate capital for this green highland transport.",
    thermalFactTitle: "Healing Thermal Springs",
    thermalFactDesc: "Famous for its natural curative sparkling mineral waters ('Ranovisy') and refreshing climate, the city is known as the Vichy of Madagascar.",
    tritrivaFactTitle: "The Mystic Lake Tritriva",
    tritrivaFactDesc: "A sacred volcanic crater lake shaped like the Madagascar map, shrouded in the legendary tragic love story of Rabeniomby and Ravolahanta.",
    bookNow: "Book now",
    viewDetails: "View details",
    addToCompare: "Compare",
    removeCompare: "Remove from comparison",
    writeReview: "Write a review",
    sendMessage: "Chat with front desk",
    stars: "stars",
    freeTrialBadge: "3-day free trial",
    activeBookingCount: "Active bookings",
    compareLimit: "You can compare up to 3 hotels at the same time.",
    fihavananaTitle: "Fihavanana Core Values",
    fihavananaDesc: "Experience the profound solidarity, harmony, and heartwarming hospitality of the Vakinankaratra local community.",
    hornArtTitle: "Zebu Horn Handcrafts",
    hornArtDesc: "Watch master craftsmen heat, shape, and polish organic zebu horn into exquisite lightweight jewelry and ornamental items.",
    currencyFormat: "Ar",
    discoverTab: "Discover",
    favoritesTab: "Favorites",
    compareTab: "Compare",
    bookingsTab: "My Trips",
    blogTab: "Guides & Blog",
    referralTitle: "Referral & Fihavanana",
    referralDesc: "Share your passion for Antsirabe. Earn 15,000 Ar and give 10,000 Ar credit to your referred friends on their first stay.",
    referralCodeText: "Your referral link code",
    referredCountText: "Referred friends signed up",
    creditsBalanceText: "Your credit wallet balance",
    exclusiveElite: "Vakinankaratra Elite Collection",
    partnerStandard: "Official Partner Accommodations",
    averageRating: "Average rating",
    reviewsCount: "reviews",
    noResults: "No hotels match your specific search filters. Try adjusting them.",
    selectRoom: "Select this room",
    pricePerNight: "night",
    roomCapacity: "Guests",
    availableRooms: "Available rooms",
    aboutHotel: "About this property",
    hotelServices: "Available amenities",
    hotelLocation: "Property Location (GPS coordinates)",
    discussionTitle: "Direct chat with hotel receptionist",
    typeMessagePlaceholder: "Type your message here...",
    sendBtn: "Send",
    submitReviewBtn: "Post Review",
    commentPlaceholder: "Describe your overall experience at this hotel...",
    reviewSuccessAlert: "Thank you! Your review has been recorded and is visible immediately."
  },
  it: {
    appName: "Antsirabe Hotels Connect",
    slogan: "Il portale ufficiale del turismo ad Antsirabe, Vakinankaratra",
    welcome: "Tongasoa ad Antsirabe, la Città dell'Acqua",
    subtitle: "Esplora la maestosa 'Città dell'Acqua' malgascia e prenota i migliori soggiorni nel cuore del Madagascar.",
    searchPlaceholder: "Cerca hotel, attrazioni o artigianato...",
    filterStars: "Categoria (Stelle)",
    maxPrice: "Prezzo massimo a notte",
    guests: "Numero di viaggiatori",
    servicesFilter: "Servizi e Dotazioni",
    allHotelsTitle: "Hotel partner ufficiali ad Antsirabe",
    recommendedPOI: "Attrazioni principali del Vakinankaratra",
    rickshawFactTitle: "La Capitale dei Risciò",
    rickshawFactDesc: "Con oltre 3.000 risciò colorati ('Pousse-Pousse'), Antsirabe è la capitale indiscussa di questo mezzo di trasporto ecologico tipico degli altipiani.",
    thermalFactTitle: "Sorgenti Termali Curative",
    thermalFactDesc: "Famosa per le sue sorgenti minerali naturali gassate curative (Ranovisy) e per il suo clima fresco, la città è soprannominata la Vichy del Madagascar.",
    tritrivaFactTitle: "Il Mistico Lago Tritriva",
    tritrivaFactDesc: "Un lago vulcanico craterico sacro con la forma geografica del Madagascar, avvolto nella leggenda d'amore eterno di Rabeniomby e Ravolahanta.",
    bookNow: "Prenota ora",
    viewDetails: "Visualizza dettagli",
    addToCompare: "Confronta",
    removeCompare: "Rimuovi dal confronto",
    writeReview: "Scrivi una recensione",
    sendMessage: "Contatta la reception",
    stars: "stelle",
    freeTrialBadge: "Prova gratuita di 3 giorni",
    activeBookingCount: "Prenotazioni attive",
    compareLimit: "Puoi confrontare fino a 3 hotel contemporaneamente.",
    fihavananaTitle: "Valore Sacro del Fihavanana",
    fihavananaDesc: "Sperimenta la solidarietà, l'armonia comunitaria e l'ospitalità leggendaria che caratterizzano la gente del Vakinankaratra.",
    hornArtTitle: "Artigianato in Corno di Zebu",
    hornArtDesc: "Ammira la maestria degli artigiani locali che riscaldano, modellano e lucidano il corno di zebu per creare splendidi gioielli e oggetti d'arte.",
    currencyFormat: "Ar",
    discoverTab: "Scopri",
    favoritesTab: "Preferiti",
    compareTab: "Confronta",
    bookingsTab: "I Miei Viaggi",
    blogTab: "Guide e Blog",
    referralTitle: "Passaparola & Fihavanana",
    referralDesc: "Condividi il tuo amore per Antsirabe. Guadagna 15.000 Ar e regala 10.000 Ar di credito ai tuoi amici presentati fin dal primo soggiorno.",
    referralCodeText: "Il tuo codice invito",
    referredCountText: "Amici registrati invitati",
    creditsBalanceText: "Il tuo saldo crediti",
    exclusiveElite: "Selezione di Prestigio Elite Vakinankaratra",
    partnerStandard: "Hotel Partner Ufficiali",
    averageRating: "Valutazione media",
    reviewsCount: "recensioni",
    noResults: "Nessun hotel corrisponde ai filtri selezionati. Prova a modificarli.",
    selectRoom: "Scegli questa camera",
    pricePerNight: "notte",
    roomCapacity: "Pers.",
    availableRooms: "Camere disponibili",
    aboutHotel: "Informazioni sulla struttura",
    hotelServices: "Servizi offerti",
    hotelLocation: "Posizione geografica (GPS)",
    discussionTitle: "Chat diretta con la reception",
    typeMessagePlaceholder: "Scrivi qui il tuo messaggio...",
    sendBtn: "Invia",
    submitReviewBtn: "Invia Recensione",
    commentPlaceholder: "Raccontaci la tua esperienza in questa struttura...",
    reviewSuccessAlert: "Grazie! La tua recensione è stata pubblicata ed è visibile immediatamente."
  }
};
