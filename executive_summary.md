# Résumé Exécutif - M-RAP UNITY

## Vue d'ensemble du Projet
M-RAP UNITY est une application mobile dédiée à la scène rap marocaine, servant de hub central pour les fans, les artistes et les critiques afin de découvrir de la musique, discuter de culture et autonomiser les artistes. L'application vise à devenir le hub numérique définitif pour la vibrante scène rap marocaine.

## Objectifs d'Affaires
- **Acquisition d'utilisateurs** : Atteindre 10 000 utilisateurs actifs mensuels (MAU) en 6 mois
- **Engagement communautaire** : Générer 100 profils d'artistes auto-gérés
- **Activité communautaire** : Produire 50 publications communautaires par semaine
- **Rétention** : Maintenir 20% de rétention des utilisateurs à la semaine 4
- **Performance** : Assurer des temps de chargement d'application <2 secondes
- **Fiabilité** : Atteindre 99,9% de disponibilité de l'API

## Audience Cible
- **Fan hardcore** (Fatima, 24 ans) : Recherche de nouvelle musique, participation aux discussions
- **Rappeur aspirant** (Amine, 19 ans) : Partage de musique, construction d'une base de fans
- **Critique/Blogueur** (Youssef, 28 ans) : Recherche d'informations sur les sorties, évaluation de la réaction communautaire
- **Modérateur communautaire** (Amina, 26 ans) : Gestion des discussions, assurance d'un environnement positif
- **Producteur de musique** (Karim, 32 ans) : Découverte de talents, collaboration sur des pistes
- **Organisateur d'événements** (Leila, 25 ans) : Organisation de défis freestyle, promotion des événements rap locaux
- **Enthousiaste culturel** (Omar, 35 ans) : Exploration de l'histoire du rap marocain, soutien aux artistes locaux
- **Fan international** (Sara, 22 ans) : Découverte du rap marocain à l'échelle mondiale, apprentissage de la culture

## Portée MVP
### Inclus
- Authentification utilisateur
- Écrans artiste et piste
- Forum communautaire de base
- Profils utilisateurs
- Recherche
- Page d'accueil avec sections organisées
- Intégration Spotify pour lecture de musique et playlists utilisateur
- Événements : défis freestyle, beefs (confrontations) avec vote
- Bloc-notes de paroles pour sauvegarder les paroles
- Téléchargement et lecture de vocaux dans les événements
- Application mobile pour iOS et Android

### Exclus
- Streaming en direct
- Billetterie/marchandises
- Messagerie directe
- Marketplace de beats
- Analyses avancées
- Plateforme web

## Décisions Technologiques Clés
- **Mobile** : React Native avec Expo
- **Base de données** : Supabase (Postgres)
- **Authentification** : Supabase Auth
- **Calcul en périphérie** : Cloudflare Workers
- **Stockage** : Cloudflare R2
- **Recherche** : MeiliSearch (auto-hébergé)
- **Musique** : API Spotify
- **CI/CD** : GitHub Actions
- **Services tiers** : MailerSend, Sentry, Plausible, Stripe

## Calendrier et Budget
- **Calendrier** : Lancement MVP en 12 semaines
- **Budget** : Coûts d'infrastructure quasi nuls utilisant des niveaux freemium, ~7$/mo initialement

## Vision et Impact
M-RAP UNITY vise à créer une communauté vibrante autour du rap marocain, en offrant aux artistes une plateforme pour se connecter avec leurs fans et en permettant aux utilisateurs de découvrir et d'interagir avec la musique locale. En intégrant des fonctionnalités sociales comme les événements, les votes et les playlists, l'application favorise l'engagement et la découverte culturelle.

Cette initiative répond à un besoin croissant d'espaces numériques dédiés aux scènes musicales régionales, en particulier dans le contexte du rap marocain en pleine expansion.
