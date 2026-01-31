# Programme DAVRANE

Programme DAVRANE est une application africaine destinée aux jeunes Africains souhaitant accéder légalement à des opportunités de voyage et de mobilité internationale vers :

- 🇩🇪 Allemagne
- 🇨🇦 Canada
- 🇬🇧 Angleterre
- 🇺🇸 États-Unis

## 🎯 Objectif

Lancer une plateforme inclusive, légale et éducative qui transforme l’immigration en opportunité structurée, grâce à un wallet sécurisé, une loterie transparente et des contenus de préparation culturelle.

## ✅ Démarrage rapide (structure initiale)

Ce dépôt contient le **squelette technique** du backend et les documents de cadrage.

### Lancer le backend (local)

```bash
cd backend
npm install
npm run start:dev
```

### Structure du dépôt

```
.
├── backend
│   ├── package.json
│   ├── tsconfig.json
│   └── src
│       ├── main.ts
│       └── modules
├── mobile
│   ├── pubspec.yaml
│   └── lib
│       ├── main.dart
│       └── screens
├── docs
│   ├── api.md
│   └── database.sql
└── README.md
```

## 🏗️ Architecture recommandée

- **Frontend (mobile)** : React Native ou Flutter (Android-first)
- **Backend** : Node.js (NestJS recommandé)
- **Base de données** : PostgreSQL
- **Authentification** : JWT + OTP SMS
- **Paiement** : Mobile Money (MTN, Orange, Moov, Wave)
- **Conversion** : automatique multi-devises africaines
- **Storage** : Firebase / S3
- **Admin Panel** : Web (React + Role-Based Access)

## 🧩 Modules fonctionnels (MVP)

1. **Authentification & Profil**
2. **Wallet sécurisé** (solde minimum 500 FCFA)
3. **Loterie mensuelle transparente**
4. **Contenu éducatif par pays**
5. **Partenaires officiels**
6. **Notifications et suivi**

## 🧠 Règles métier essentielles

- Solde minimum obligatoire **500 FCFA**.
- Participation à la loterie impossible si le solde est inférieur à 500 FCFA.
- Option : 1 pays ou tous les pays (2000 FCFA).
- Conversion automatique devise locale → FCFA interne.

## 📚 Documentation technique

- **API** : `docs/api.md`
- **Schéma base de données** : `docs/database.sql`

## 🧭 Prochaines étapes

- Brancher PostgreSQL et migrations.
- Ajouter la couche de sécurité (JWT + OTP SMS).
- Intégrer les paiements Mobile Money.
- Développer les interfaces mobiles et admin.
