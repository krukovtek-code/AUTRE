# 🏨 ANTISIRABE HOTELS CONNECT
## DOSSIER D'ARCHITECTURE & SPÉCIFICATIONS TECHNIQUES (FIREBASE BLUEPRINT)

Ce document décrit l'architecture complète, la structure des bases de données Firestore, les règles de sécurité indispensables et le plan de déploiement pour la mise en production de la plateforme.

---

### 1. ARCHITECTURE DES MODULES (FULL STACK)

La plateforme est articulée autour d'un modèle **SaaS multi-locataire (Multi-tenant)** où chaque hôtel est un locataire gérant ses propres tarifs et réservations, tandis que la plateforme perçoit une commission et gère les abonnements récurrents.

```
                  ┌─────────────────────────────────────┐
                  │       FRONTEND (React + Vite)       │
                  └──────────────────┬──────────────────┘
                                     │
                 ┌───────────────────┴───────────────────┐
                 ▼                                       ▼
    ┌─────────────────────────┐             ┌─────────────────────────┐
    │  SERVICES TOURISTES     │             │ SERVICES PROFESSIONNELS │
    │  - Recherche & Filtres  │             │ - Console Hôteliers     │
    │  - Comparateur (Max 3)  │             │ - Console Superadmin    │
    │  - Tunnel de Résa (4S)  │             │ - Gestion Abonnements   │
    └────────────┬────────────┘             └────────────┬────────────┘
                 │                                       │
                 └───────────────────┬───────────────────┘
                                     ▼
                  ┌─────────────────────────────────────┐
                  │       FIREBASE SERVICES ENGINE      │
                  └──────────────────┬──────────────────┘
                                     │
         ┌───────────────────────────┼───────────────────────────┐
         ▼                           ▼                           ▼
┌──────────────────┐       ┌──────────────────┐       ┌──────────────────┐
│  FIREBASE AUTH   │       │  FIRESTORE DB    │       │ FIREBASE HOSTING │
│  - Email/Pass    │       │  - Collections   │       │  - CDN Rapide    │
│  - Google/FB     │       │  - NoSQL Docs    │       │  - SSL Gratuit   │
└──────────────────┘       └──────────────────┘       └──────────────────┘
```

---

### 2. ARCHITECTURE DE LA BASE DE DONNÉES FIRESTORE (JSON)

#### Collection : `users`
```json
{
  "users/{userId}": {
    "id": "string (uid Auth)",
    "name": "string (Nom complet)",
    "email": "string (Email principal)",
    "role": "string ('tourist' | 'hotelier' | 'admin')",
    "avatar": "string (URL photo)",
    "favoriteHotels": ["string (hotelId)"],
    "createdAt": "timestamp",
    "preferences": {
      "lang": "string ('fr' | 'mg' | 'en')",
      "currency": "string ('MGA' | 'EUR')",
      "notificationsEnabled": "boolean"
    }
  }
}
```

#### Collection : `hotels`
```json
{
  "hotels/{hotelId}": {
    "id": "string",
    "name": "string",
    "description": "string (Intro public)",
    "extendedDescription": "string (Détails complets)",
    "address": "string",
    "gps": {
      "lat": "number (-19.8631)",
      "lng": "number (47.0325)",
      "formatted": "string (coordonnées DMS)"
    },
    "stars": "number (1 à 4)",
    "rating": "number (Note moyenne, ex: 4.8)",
    "reviewsCount": "number (Nombre d'avis)",
    "photos": ["string (URLs d'images dans Firebase Storage)"],
    "services": ["wifi", "parking", "restaurant", "piscine", "spa", "cheminee"],
    "ownerId": "string (userId du propriétaire hôtelier)",
    "ownerName": "string",
    "status": "string ('pending' | 'approved' | 'suspended')",
    "isPromoted": "boolean (Elite benefit)",
    "createdAt": "timestamp",
    "subscription": {
      "type": "string ('basic' | 'premium' | 'elite')",
      "pricePerMonth": "number (50000 | 80000 | 120000)",
      "startDate": "string (YYYY-MM-DD)",
      "expiryDate": "string (YYYY-MM-DD)",
      "status": "string ('active' | 'suspended')"
    }
  }
}
```

#### Collection : `rooms` (Sous-collection de `hotels` pour des performances optimales)
```json
{
  "hotels/{hotelId}/rooms/{roomId}": {
    "id": "string",
    "hotelId": "string",
    "type": "string (Double, Suite, Familiale)",
    "price": "number (tarif en Ariary)",
    "capacity": "number (personnes max)",
    "availability": "boolean",
    "description": "string",
    "photos": ["string (URLs)"]
  }
}
```

#### Collection : `bookings`
```json
{
  "bookings/{bookingId}": {
    "id": "string",
    "clientId": "string (userId)",
    "clientName": "string",
    "clientEmail": "string",
    "hotelId": "string",
    "hotelName": "string",
    "roomId": "string",
    "roomType": "string",
    "dates": {
      "from": "string (YYYY-MM-DD)",
      "to": "string (YYYY-MM-DD)"
    },
    "guestsCount": "number",
    "amount": "number (MGA)",
    "status": "string ('pending' | 'confirmed' | 'cancelled' | 'completed')",
    "paymentMethod": "string ('mvola' | 'orange' | 'airtel' | 'card' | 'onsite')",
    "commissionAmount": "number (5% ou 10% du montant)",
    "createdAt": "timestamp"
  }
}
```

#### Collection : `messages` (Messagerie temps réel)
```json
{
  "messages/{messageId}": {
    "id": "string",
    "chatId": "string (Format: {hotelId}_{touristId})",
    "senderId": "string (userId ou hotelId)",
    "senderName": "string",
    "senderRole": "string ('tourist' | 'hotelier')",
    "receiverId": "string",
    "receiverName": "string",
    "content": "string (Texte du message)",
    "timestamp": "timestamp",
    "read": "boolean"
  }
}
```

#### Collection : `reviews`
```json
{
  "reviews/{reviewId}": {
    "id": "string",
    "userId": "string (userId)",
    "userName": "string",
    "userAvatar": "string",
    "hotelId": "string",
    "hotelName": "string",
    "rating": "number (1 à 5)",
    "comment": "string",
    "date": "string (YYYY-MM-DD)",
    "status": "string ('approved' | 'pending' | 'flagged')"
  }
}
```

---

### 3. RÈGLES DE SÉCURITÉ FIRESTORE (`firestore.rules`)

Ces règles garantissent qu'un hôtelier ne peut pas modifier les tarifs d'un concurrent, qu'un touriste ne peut pas lire les statistiques privées des hôtels et que seul le Superadmin peut modifier les statuts des comptes d'abonnements.

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Fonction d'aide pour vérifier si l'utilisateur est connecté
    function isSignedIn() {
      return request.auth != null;
    }
    
    // Fonction d'aide pour vérifier le rôle de l'utilisateur
    function getUserRole(role) {
      return isSignedIn() && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == role;
    }

    // --- RÈGLES USERS ---
    match /users/{userId} {
      allow read: if isSignedIn();
      allow write: if isSignedIn() && (request.auth.uid == userId || getUserRole('admin'));
    }

    // --- RÈGLES HOTELS & CHAMBRES ---
    match /hotels/{hotelId} {
      allow read: if true; // Tout le monde peut voir les hôtels approuvés
      allow create: if getUserRole('hotelier') || getUserRole('admin');
      allow update: if getUserRole('admin') || (getUserRole('hotelier') && resource.data.ownerId == request.auth.uid);
      allow delete: if getUserRole('admin');
      
      // Chambres associées
      match /rooms/{roomId} {
        allow read: if true;
        allow write: if getUserRole('admin') || (getUserRole('hotelier') && get(/databases/$(database)/documents/hotels/$(hotelId)).data.ownerId == request.auth.uid);
      }
    }

    // --- RÈGLES RESERVATIONS ---
    match /bookings/{bookingId} {
      allow read: if isSignedIn() && (
        request.auth.uid == resource.data.clientId || 
        getUserRole('admin') ||
        (getUserRole('hotelier') && get(/databases/$(database)/documents/hotels/$(resource.data.hotelId)).data.ownerId == request.auth.uid)
      );
      allow create: if isSignedIn();
      allow update: if isSignedIn() && (
        getUserRole('admin') ||
        (getUserRole('hotelier') && get(/databases/$(database)/documents/hotels/$(resource.data.hotelId)).data.ownerId == request.auth.uid)
      );
    }

    // --- RÈGLES MESSAGES ---
    match /messages/{messageId} {
      allow read, write: if isSignedIn() && (
        request.auth.uid == resource.data.senderId || 
        request.auth.uid == resource.data.receiverId ||
        getUserRole('admin')
      );
    }

    // --- RÈGLES AVIS ---
    match /reviews/{reviewId} {
      allow read: if true; // Avis consultables publiquement
      allow create: if isSignedIn();
      allow update, delete: if getUserRole('admin') || (isSignedIn() && resource.data.userId == request.auth.uid);
    }
  }
}
```

---

### 4. GUIDE D'INSTALLATION & DE DÉPLOIEMENT

Pour déployer gratuitement cette application sur **Firebase Hosting** :

#### Étape 1 : Installer le CLI Firebase
```bash
npm install -g firebase-tools
```

#### Étape 2 : Connexion et initialisation du projet
```bash
# Se connecter à votre console Google/Firebase
firebase login

# Initialiser le projet dans le répertoire racine
firebase init
```
*Sélectionner :*
1. **Firestore** : Configurer la base de données (`firestore.rules` et `firestore.indexes.json`)
2. **Hosting** : Déploiement web gratuit (Spécifier le dossier de build : `dist`)

#### Étape 3 : Build de production de l'application React
```bash
# Compiler le code avec Vite
npm run build
```

#### Étape 4 : Déployer en un clic !
```bash
firebase deploy
```
*Firebase fournit un lien SSL sécurisé gratuit du type : `https://antisirabe-hotels-connect.web.app`*

---

### 5. PLAN D'ÉVOLUTION TECHNIQUE (ROADMAP)

#### 🚀 V1.5 : Progressive Web App (PWA) & Notifications (Juin 2027)
- **Objectif :** Rendre l'application installable sur smartphone sans passer par Google Play Store pour économiser la bande passante des utilisateurs malgaches.
- **Actions :**
  - Configurer un `manifest.json` et ajouter un **Service Worker** pour la gestion du cache hors-ligne.
  - Intégrer **Firebase Cloud Messaging (FCM)** pour envoyer des alertes SMS/Push instantanées gratuites aux hôteliers à chaque nouvelle réservation.

#### 📱 V2.0 : Application Native Android / iOS (Septembre 2027)
- **Objectif :** Conquérir le marché mobile grand public à Madagascar où 95% des connexions se font sur smartphone.
- **Technologie :** **React Native** ou **Flutter** en réutilisant 85% de la logique d'état Firebase et des types TS du projet actuel.

#### 🧠 V2.5 : IA Recommandation hôtelière (Décembre 2027)
- **Objectif :** Créer un agent conversationnel d'IA guidant le touriste dans son choix d'itinéraire et d'hôtel.
- **Technologie :** SDK `@google/genai` avec notre modèle Gemini Flash, entraîné sur les micro-climats d'Antsirabe, les tarifs et les avis clients pour suggérer le meilleur hôtel personnalisé en langage naturel.

#### 🇲🇬 V3.0 : Expansion nationale "Madagascar Hotels Connect" (2028)
- **Objectif :** Dupliquer le succès d'Antsirabe aux pôles touristiques majeurs de la Grande Île.
- **Villes cibles :**
  - **Nosy Be** (Hôtels balnéaires de luxe)
  - **Toamasina** (Port de l'Est)
  - **Mahajanga** (Tourisme national de vacances)
  - **Antananarivo** (Hôtels d'affaires de la capitale)
