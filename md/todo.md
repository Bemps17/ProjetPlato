# Jeu du Baccalauréat Multijoueur - TODO

## Base de Données et Modèles
- [x] Créer les tables Drizzle : games, players, answers, votes, categories, game_results
- [x] Implémenter les helpers de requête dans server/db.ts
- [x] Migrer la base de données avec pnpm db:push

## Interface Utilisateur - Thème Cyberpunk
- [x] Configurer le thème cyberpunk (noir, rose néon, cyan) dans index.css
- [x] Importer les polices sans-serif géométriques (Google Fonts)
- [x] Créer les composants UI de base avec effets néon
- [x] Implémenter le système de crochets d'angle et HUD minimaliste

## Système de Salles Multijoueur
- [x] Créer la page d'accueil avec options "Créer une partie" / "Rejoindre une partie"
- [x] Implémenter la création de salles avec code d'invitation unique
- [x] Créer la page de lobby avec liste des joueurs
- [x] Ajouter la copie du code d'invitation et partage

## Synchronisation en Temps Réel
- [ ] Implémenter WebSocket pour la synchronisation des données
- [ ] Synchroniser le timer entre tous les joueurs
- [ ] Synchroniser les réponses en temps réel
- [ ] Synchroniser l'état du jeu (en attente, en cours, vote, résultats)

## Procédures tRPC
- [x] Créer les procédures pour créer/rejoindre une partie
- [x] Implémenter les procédures pour gérer les catégories
- [x] Ajouter les procédures pour soumettre les réponses et votes
- [x] Créer la procédure du classement

## Mécanique du Jeu
- [x] Créer la page de sélection de lettre (aléatoire ou manuelle)
- [x] Implémenter le timer de 60 secondes avec alerte visuelle
- [x] Créer l'interface de saisie des réponses par catégorie
- [x] Implémenter la validation des réponses (commence par la lettre)
- [ ] Créer la page de résultats avec affichage des réponses

## Système de Vote
- [ ] Créer l'interface de vote par catégorie
- [ ] Implémenter le comptage des votes en temps réel
- [ ] Créer le système de calcul des points
- [ ] Afficher les gagnants par catégorie

## Tableau de Classement et Statistiques
- [x] Créer la page de classement global
- [ ] Implémenter le calcul des statistiques (parties jouées, victoires, score moyen)
- [ ] Créer les profils joueurs avec historique
- [ ] Afficher les badges et réalisations

## Catégories Personnalisables
- [ ] Créer l'interface de gestion des catégories
- [ ] Implémenter la sélection de catégories avant le jeu
- [ ] Ajouter des catégories prédéfinies et custom

## Notifications
- [ ] Implémenter le système de notifications push
- [ ] Notifier au démarrage d'une partie
- [ ] Notifier lors du tour de vote
- [ ] Notifier à la disponibilité des résultats

## Tests et Optimisation
- [x] Écrire les tests Vitest pour les procédures tRPC
- [ ] Tester la synchronisation en temps réel
- [ ] Optimiser les performances
- [ ] Tester sur mobile et desktop

## Déploiement
- [ ] Créer un checkpoint final
- [ ] Préparer la documentation
- [ ] Livrer l'application
