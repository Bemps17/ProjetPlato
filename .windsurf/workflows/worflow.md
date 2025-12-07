---
description: Workflow Agent Cascade - NextUI + Supabase-projetPlato
auto_execution_mode: 3
---

# Workflow Agent Cascade - NextUI + Supabase

## Stack Validée
```
Frontend: React + Vite + TypeScript + NextUI + Tailwind
Backend: Supabase (PostgreSQL + Realtime + Auth)
Host: Vercel
Analytics: Plausible
Animations: Framer Motion (intégré NextUI)
```

---

## Phase 0: Setup Projet (30min)
```
DEV: "Init projet React + Vite + TypeScript.
      Install NextUI + Supabase client + React Router.
      Structure : /components, /pages, /hooks, /lib, /types
      Configure NextUI thème cyberpunk (bleu #00F0FF, violet #8B5CF6)"

CASCADE: Crée projet + installe dépendances
CASCADE: Configure tailwind.config + NextUI provider
CASCADE: Setup Supabase client dans /lib/supabase.ts
CASCADE: Crée router basique

DEV: Test dev server
```

---

## Phase 1: Design System NextUI (2h)

### Tokens & Thème
```
CASCADE: Configure NextUI theme dans App.tsx
         - Couleurs: primary (bleu #00F0FF), secondary (violet #8B5CF6)
         - Dark mode activé par défaut
         - Fonts: Space Grotesk (headings), Inter (body)

CASCADE: Crée /styles/globals.css
         - Backgrounds glassmorphism
         - Grilles isométriques
         - Animations custom (pulse, slide)
```

### Composants Base (NextUI ready)
```
CASCADE: Crée /components/ui/
         - GameCard.tsx (NextUI Card + Image)
         - PlayerAvatar.tsx (NextUI Avatar + Badge)
         - StatCounter.tsx (NextUI Chip animé)
         - ActionButton.tsx (NextUI Button variants)

DEV: Review composants mobile
CASCADE: Ajustements responsive
```

**Checkpoint:** Design tokens OK + 5 composants base testés

---

## Phase 2: Auth Supabase (1h30)

```
DEV: "Crée projet Supabase, donne-moi clés API"

CASCADE: Setup .env avec SUPABASE_URL + ANON_KEY
CASCADE: Crée schema SQL users table (id, pseudo, avatar_url, stats)

CASCADE: Pages Auth:
         - /pages/Login.tsx (NextUI Input + Button)
         - /pages/Signup.tsx
         - /pages/Profile.tsx (NextUI Card + Avatar upload)

CASCADE: Hook useAuth() dans /hooks/
         - Login, signup, logout
         - Session persistance

DEV: Test flow complet signup → login → profile
```

**Checkpoint:** Auth fonctionnelle + profil éditable

---

## Phase 3: Hub Central (2h)

```
CASCADE: Crée /pages/Home.tsx
         - Hero avec NextUI Card glassmorphism
         - Grid jeux (NextUI Card + Image)
         - Quick Join QR code (lib qrcode.react)
         - Stats user sidebar (NextUI Progress)

CASCADE: Navigation
         - Mobile: NextUI Tabs bottom fixed
         - Desktop: NextUI Navbar
         - Notifications: NextUI Badge + Dropdown

CASCADE: /pages/Leaderboard.tsx
         - NextUI Table responsive
         - Filtres: Dropdown (hebdo/mois/all-time)
         - Top 3 avec animations

DEV: Test navigation + responsive
```

**Checkpoint:** Hub complet + navigation fluide

---

## Phase 4: Système Salles (1h30)

```
CASCADE: Crée tables Supabase:
         - games (id, code, status, host_id, settings)
         - players (id, game_id, user_id, is_ready)

CASCADE: /pages/GameLobby.tsx
         - Liste joueurs (NextUI Listbox + Avatar)
         - Code invite + bouton copy (NextUI Snippet)
         - QR code affiché
         - Chat pré-jeu (NextUI Input + ScrollShadow)
         - Mode spectateur toggle

CASCADE: Hooks Realtime:
         - useGameRoom() : sync players, status
         - usePresence() : qui est connecté

DEV: Test création salle + 3 joueurs simultanés
```

**Checkpoint:** Salles multijoueur sync OK

---

## Phase 5: Baccalauréat MVP (5h)

### 5.1 Configuration (30min)
```
CASCADE: /pages/GameSetup.tsx
         - Sélection catégories (NextUI Checkbox group)
         - Timer ON/OFF (NextUI Switch)
         - Nb manches (NextUI Slider)
         - Lettre aléatoire (Button avec animation)
```

### 5.2 Phase Jeu (2h)
```
CASCADE: /pages/GamePlay.tsx
         - Timer 60s (NextUI Progress circular)
         - Inputs catégories (NextUI Input avec validation)
         - Indicateur "Joueur en appel" (NextUI Chip orange)
         - Mode Pause global (freeze timer)
         - Auto-save Supabase toutes les 5s

CASCADE: Realtime sync:
         - Broadcast answers submit
         - Timer sync tous joueurs
         - Pause état partagé
```

### 5.3 Phase Vote (1h30)
```
CASCADE: /pages/GameVote.tsx
         - Affichage réponses par catégorie (NextUI Card)
         - Boutons vote (NextUI ButtonGroup: ✅❌🤷)
         - Intégration GIFs Tenor (NextUI Modal picker)
         - Chat réactions (NextUI ScrollShadow)
         - Timer vote 30s
```

### 5.4 Résultats (1h)
```
CASCADE: /pages/GameResults.tsx
         - Podium animé (Framer Motion)
         - Détail scores (NextUI Accordion)
         - Highlights (NextUI Card avec badges)
         - Boutons: Revanche, Nouveau jeu, Quitter
```

**Checkpoint:** Partie complète jouable 3+ joueurs

---

## Phase 6: Gamification (2h)

```
CASCADE: Tables Supabase:
         - achievements (id, user_id, badge_type, unlocked_at)
         - daily_goals (id, user_id, date, parties_count)

CASCADE: /components/AchievementToast.tsx
         - NextUI Toast animé déblocage badge
         - Confetti effect (canvas-confetti)

CASCADE: /components/DailyGoals.tsx
         - NextUI Progress bar "5 parties/jour"
         - Streak counter
         - Reward preview

CASCADE: Leaderboard équipe:
         - Filtre par équipe (NextUI Select)
         - Reset hebdo (Supabase function)

DEV: Test déblocage achievements
```

**Checkpoint:** Gamification visible + motivante

---

## Phase 7: PWA + Perf (1h30)

```
CASCADE: Install vite-plugin-pwa
CASCADE: Configure manifest.json
         - Icons 192x192, 512x512
         - Couleurs thème cyberpunk
         - Orientation: any

CASCADE: Service Worker:
         - Cache assets NextUI
         - Offline fallback page

CASCADE: Optimisations:
         - Lazy load pages (React.lazy)
         - NextUI purge unused
         - Images WebP + lazy

DEV: Test Lighthouse (target >90)
```

**Checkpoint:** PWA installable + Lighthouse >90

---

## Phase 8: Deploy Vercel (30min)

```
CASCADE: Crée vercel.json
         - Rewrites pour React Router
         - Env variables

DEV: "Push GitHub + connecte Vercel"
CASCADE: Configure auto-deploy (main → prod)

DEV: Test prod URL + preview PR
```

---

## Phase 9: Beta Test (3 jours)

```
DEV: "Invite 10 agents équipe téléprospection"

Jour 1-3: Playtest + feedback
CASCADE: Fix bugs critiques
CASCADE: Ajustements UX rapides

DEV: Formulaire feedback (NextUI Form)
```

---

## Commandes Cascade Utiles

### Création Composant NextUI
```
"Crée composant [NOM] avec NextUI [COMPOSANT].
Mobile-first, variants [SPECS]"
```

### Supabase Query
```
"Crée query Supabase pour [ACTION].
Utilise Realtime si besoin.
Gère erreurs avec toast NextUI"
```

### Debug Realtime
```
"Debug sync Supabase channel [NOM].
Logs détaillés + gestion déco/reco"
```

### Optimisation
```
"Analyse bundle size, propose optimisations.
Lazy load routes, purge NextUI unused"
```

---

## Checkpoints Validation

### Fin Phase 2
- [ ] Auth Supabase fonctionne
- [ ] Profil modifiable + avatar
- [ ] Dark mode NextUI appliqué

### Fin Phase 5
- [ ] Partie Baccalauréat complète
- [ ] Sync 3+ joueurs fluide
- [ ] Mode pause appel OK
- [ ] Calcul points correct

### Fin Phase 7
- [ ] PWA installable mobile
- [ ] Lighthouse >90
- [ ] Bundle <500kb

### Fin Phase 9
- [ ] 10 users beta OK
- [ ] 0 bugs bloquants
- [ ] Feedback positif >80%

---

## Tips Productivité Cascade

**Context clair NextUI:**
```
"Dans [FICHIER], utilise NextUI [COMPOSANT] pour [ACTION]"
```

**Batch composants:**
```
"Crée 5 composants NextUI: Button, Card, Input, Modal, Avatar.
Thème cyberpunk appliqué"
```

**Itération rapide:**
```
"Version simple d'abord avec NextUI defaults.
On custom après validation"
```

**Supabase + Realtime:**
```
"Setup Realtime sur table [NOM].
Broadcast [EVENTS], gère conflits"
```

---

## Timeline MVP (10 jours)

**Semaine 1:**
- J1: Setup + Design System (Phase 0-1)
- J2: Auth + Hub (Phase 2-3)
- J3: Salles multijoueur (Phase 4)
- J4-5: Baccalauréat complet (Phase 5)

**Semaine 2:**
- J6: Gamification (Phase 6)
- J7: PWA + Perf (Phase 7)
- J8: Deploy + polish (Phase 8)
- J9-10: Beta test + fixes (Phase 9)

**Launch:** Jour 11 🚀