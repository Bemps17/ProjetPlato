# Plateforme de Jeux Multijoueur - TODO Refonte Complète

## 🎯 Vision Produit
**Plateforme évolutive de mini-jeux multijoueur temps réel pour équipes de téléprospection**
- Design "Salle de classe High-Tech" moderne et funky (Gen Z)
- Mobile-first, responsive, PWA
- Adapté aux interruptions (appels clients)
- Architecture modulaire pour accueillir plusieurs jeux
- **Gamification téléprospection** : boost moral et cohésion équipe

---

## 📋 Phase 0 : Architecture & Décisions Techniques

### Stack Recommandée (validée)
- [ ] **Frontend** : React + TypeScript + Tailwind + shadcn/ui
- [ ] **Backend** : Supabase (PostgreSQL + Realtime + Auth gratuit)
- [ ] **Hébergement** : Vercel (preview auto, deploy instant)
- [ ] **Analytics** : Plausible (privacy-first, gratuit tier)
- [ ] **Animations** : Framer Motion
- [ ] **GIFs** : Tenor API (réactions sociales)

### Configuration Projet
- [ ] Créer `.windsurfrules` ✅
- [ ] Initialiser React + Vite + TypeScript
- [ ] Configurer Supabase (projet + clés API)
- [ ] Setup shadcn/ui (components registry)
- [ ] Configurer PWA (Vite PWA plugin)
- [ ] Git + MCP Git installé
- [ ] CI/CD Vercel (main → prod, PR → preview)

---

## 🎨 Phase 1 : Design System "High-Tech Classroom"

### Thème Visuel Gen Z
- [ ] **Palette** : Bleu électrique (#00F0FF) + Violet holo (#8B5CF6) + Vert Matrix (#00FF41)
- [ ] **Typographie** : Space Grotesk (titres) + Inter (corps)
- [ ] **Effets** : Glassmorphism, grilles isométriques, micro-animations

### Composants shadcn/ui
- [ ] Button, Card, Input, Dialog, Toast
- [ ] Avatar + Badge système
- [ ] Tabs, Select, Switch
- [ ] Skeleton loaders

### Responsive Mobile-First
- [ ] Breakpoints : 320px / 768px / 1024px
- [ ] Touch-friendly (44px min)
- [ ] Safe areas (notch)
- [ ] Bottom navigation mobile

---

## 🔐 Phase 2 : Authentification & Profils

### Auth Supabase
- [ ] Email/password + Google OAuth
- [ ] Mode Invité (session anonyme)
- [ ] Password reset

### Profil Utilisateur
- [ ] Pseudo + avatar (upload ou générateur)
- [ ] Bio courte
- [ ] **Badges gamification** (première victoire, 10 parties, streak 7 jours)
- [ ] Stats globales (parties, victoires, temps jeu, **nb appels passés si intégration CRM**)

### Équipes Téléprospection
- [ ] Création équipe + code invite
- [ ] Rôles : Manager / Agent
- [ ] **Leaderboard équipe hebdo** (top 3 mis en avant)
- [ ] **Objectifs journaliers** : "5 parties jouées aujourd'hui"

---

## 🏠 Phase 3 : Hub Central

### Page Accueil
- [ ] Hero animé (isométrique 3D optionnel)
- [ ] **Quick Join via QR code** (scan rapide au bureau)
- [ ] Liste jeux (cards avec preview)
- [ ] Parties en cours (rejoin)
- [ ] **Défis du jour** : "Challenge ton collègue Pierre"

### Navigation
- [ ] Bottom bar mobile (5 icônes : Home, Jeux, Profil, Équipe, Classement)
- [ ] Notifications push + badge compteur
- [ ] **Mode TV** : URL spéciale pour écran commun (scores live, pas de contrôles)

### Notifications
- [ ] Push PWA (partie démarre, ton tour, résultats)
- [ ] Toast in-app
- [ ] Son/vibration optionnels

---

## 🎮 Phase 4 : Architecture Multi-Jeux

### Système Modulaire
- [ ] Interface `IGame` commune
- [ ] Hooks partagés : `useGame`, `useRealtime`, `useTimer`
- [ ] Composants réutilisables : Timer, Scoreboard, Chat, **ReactionGIFs**

### Gestion Salles
- [ ] Création salle (choix jeu + params)
- [ ] Code invite + **QR code généré**
- [ ] **Mode Spectateur** (managers regardent sans jouer)
- [ ] Lobby avec chat + emojis
- [ ] Reconnexion auto (<60s)

---

## 📝 Phase 5 : Jeu Baccalauréat (MVP)

### Configuration Pré-Partie
- [ ] Sélection 6-10 catégories (preset + custom)
- [ ] **Timer ON/OFF** (mode pause appel)
- [ ] **Baccalauréat Express** : 3 catégories, 30s (variante rapide)
- [ ] Nb manches (1-5)
- [ ] Lettre aléatoire ou manuelle

### Phase 1 : Saisie Réponses
- [ ] Interface saisie par catégorie
- [ ] Timer sync (60s standard)
- [ ] **Indicateur "Joueur en appel..." si pause activée**
- [ ] Validation lettre initiale
- [ ] Auto-save toutes les 5s
- [ ] **Mode Pause global** : freeze pour tous si 1 joueur en appel

### Phase 2 : Vote Social
- [ ] Révélation catégorie par catégorie
- [ ] Vote : ✅ Valide / ❌ Invalide / 🤷 Abstention
- [ ] **Réactions GIFs Tenor** : 3s max par vote
- [ ] Chat temps réel
- [ ] Timer vote 30s/catégorie

### Phase 3 : Résultats
- [ ] Calcul points (unique: 2pts, partagée: 1pt)
- [ ] Podium animé top 3
- [ ] **Replay highlights** : meilleures réponses
- [ ] Stats manche
- [ ] Bouton "Revanche" ou "Nouveau jeu"

### Synchronisation Supabase Realtime
- [ ] State machine : WAITING → PLAYING → VOTING → RESULTS
- [ ] Broadcast events (join, answer, vote)
- [ ] Heartbeat joueurs actifs
- [ ] Reconnexion avec restore state

---

## 🕹️ Phase 6 : Jeux Supplémentaires (<5min chacun)

### Devinette Minute
- [ ] 1 joueur décrit (pas le mot), autres devinent
- [ ] 60s timer
- [ ] Points : deviner vite = + points

### Reaction Game
- [ ] Signal visuel aléatoire (3-7s)
- [ ] Clic rapide sync
- [ ] Classement vitesse réaction

### Quiz Express
- [ ] 10 questions MCQ
- [ ] 10s par question
- [ ] Thèmes : culture G, télépro, équipe

---

## 📊 Phase 7 : Gamification & Analytics

### Système Achievements
- [ ] Badges : "Première victoire", "10 parties", "Streak 7 jours", "Roi du Bac"
- [ ] Progression visible (barre)
- [ ] **Récompenses** : Avatars exclusifs, titres, effets VFX

### Leaderboards
- [ ] **Hebdo équipe** (reset lundi)
- [ ] Global (mois/all-time)
- [ ] Filtres : par jeu, par catégorie

### Dashboard Manager (Business)
- [ ] **Temps pause moyen/jour** (combien de jeux = combien de minutes)
- [ ] **Engagement équipe** : parties/semaine, joueurs actifs
- [ ] **Corrélation moral ↔ perf ventes** (si intégration CRM)
- [ ] Export CSV stats

### Social Features
- [ ] **Voice notes** : 3s max commentaires audio
- [ ] **Défis personnalisés** : "Challenge Pierre sur Géographie"
- [ ] Partage résultats (image générée)

---

## 🔄 Phase 8 : PWA & Performance

### Progressive Web App
- [ ] Manifest (icônes, splash screen)
- [ ] Service Worker (cache assets)
- [ ] Install prompt custom
- [ ] Update auto
- [ ] **Offline fallback** : "Connexion requise pour jouer"

### Performance
- [ ] Code splitting routes
- [ ] Lazy load jeux
- [ ] Images WebP
- [ ] Bundle <500kb initial
- [ ] Lighthouse >90

---

## 🧪 Phase 9 : Tests & Beta

### Tests Unitaires
- [ ] Logique calcul points (Vitest)
- [ ] Validation réponses
- [ ] Hooks custom

### Beta Fermée
- [ ] **Playtest équipe téléprospection réelle** (10 users, 2 semaines)
- [ ] Formulaire feedback UX/UI
- [ ] Heatmap Hotjar (optionnel)
- [ ] Itération rapide bugs critiques

---

## 🚀 Phase 10 : Déploiement & Monétisation

### Deploy Production
- [ ] Vercel main branch → prod
- [ ] Preview URLs automatiques (PR)
- [ ] Monitoring Sentry (errors)
- [ ] Analytics Plausible

### Monétisation Future
- [ ] **Freemium** : 10 parties/mois gratuit
- [ ] **Pro Équipe** : 9€/mois (illimité + stats manager)
- [ ] **White Label** : 99€/mois par call center (rebrand complet)
- [ ] **Marketplace jeux** : devs externes créent jeux (30% revshare)

---

## 🎯 MVP Timeline (2 semaines)

### Week 1 : Fondations
- Jour 1-2 : Setup stack + Design System
- Jour 3-4 : Auth + Profils + Hub
- Jour 5 : Baccalauréat base (UI)

### Week 2 : Temps Réel & Launch
- Jour 6-7 : Sync Supabase Realtime
- Jour 8 : Mode pause + votes
- Jour 9 : PWA + optimisations
- Jour 10 : Beta fermée équipe

---

## 📁 Fichiers Projet

### `.windsurfrules` ✅
### `cascade-workflow.md` ✅

### À créer :
- [ ] `ARCHITECTURE.md` (diagrammes stack)
- [ ] `CONTRIBUTING.md` (guide dev)
- [ ] `ADR/` (Architecture Decision Records)

---

## ✅ Prochaine Action

**Commande Cascade :**
```
"Init projet React + Vite + TypeScript + Supabase. 
Configure shadcn/ui avec thème cyberpunk (bleu #00F0FF, violet #8B5CF6).
Crée structure dossiers : /components, /pages, /hooks, /lib, /types"
```

Puis Phase 1 : Design System 🎨