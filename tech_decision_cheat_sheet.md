# Feuille de Triche des Décisions Technologiques - M-RAP UNITY

## Vue d'ensemble
Cette feuille de triche documente la pile technologique choisie pour M-RAP UNITY, axée sur des solutions freemium pour minimiser les coûts initiaux tout en permettant une évolutivité. La pile est conçue pour un lancement MVP en 12 semaines avec un budget quasi nul.

## Pile Technologique Sélectionnée

### Application Mobile
- **Technologie**: React Native avec Expo
- **Raison**: Développement cross-platform (iOS/Android) rapide, communauté forte, freemium avec EAS Build pour le déploiement.
- **Migration**: Si nécessaire, migrer vers React Native CLI pour plus de contrôle, ou envisager Flutter pour de meilleures performances natives.

### Base de Données
- **Technologie**: Supabase (Postgres)
- **Raison**: Base de données Postgres gérée avec authentification intégrée, RLS (Row Level Security), freemium jusqu'à 500 MB et 50 000 utilisateurs actifs mensuels.
- **Migration**: Migrer vers AWS RDS ou Google Cloud SQL si les limites freemium sont atteintes, ou vers PlanetScale pour une scalabilité accrue.

### Authentification
- **Technologie**: Supabase Auth
- **Raison**: Intégrée à Supabase, supporte email/password, OAuth (Google, etc.), gestion des sessions JWT.
- **Migration**: Si besoin de plus de personnalisation, intégrer Auth0 ou Firebase Auth.

### Calcul en Périphérie
- **Technologie**: Cloudflare Workers
- **Raison**: Exécution serverless à faible latence, freemium avec 100 000 requêtes gratuites par jour, facile à déployer.
- **Migration**: Migrer vers AWS Lambda ou Vercel Edge Functions si Cloudflare devient limitant.

### Stockage
- **Technologie**: Cloudflare R2
- **Raison**: Stockage objet compatible S3, freemium avec 10 GB gratuit, intégré à Cloudflare Workers.
- **Migration**: Vers AWS S3 ou Google Cloud Storage pour plus de fonctionnalités avancées.

### Cache
- **Technologie**: Upstash Redis
- **Raison**: Redis serverless, freemium avec 10 000 requêtes par jour, pour mise en cache et sessions.
- **Migration**: Vers Redis Labs ou AWS ElastiCache pour clusters plus grands.

### File d'Attente
- **Technologie**: Upstash QStash
- **Raison**: File d'attente serverless basée sur Redis, freemium, pour tâches asynchrones.
- **Migration**: Vers AWS SQS ou Google Pub/Sub.

### Recherche
- **Technologie**: MeiliSearch (auto-hébergé)
- **Raison**: Recherche en texte intégral rapide, open-source, auto-hébergé pour contrôle total, freemium via Cloudflare Workers.
- **Migration**: Vers Algolia ou Elasticsearch si besoin de plus de puissance.

### CI/CD
- **Technologie**: GitHub Actions
- **Raison**: Intégré à GitHub, freemium avec 2 000 minutes par mois, workflows pour linting, tests, builds EAS.
- **Migration**: Vers CircleCI ou Jenkins pour plus de complexité.

### Email
- **Technologie**: MailerSend
- **Raison**: Service email transactionnel, freemium avec 12 000 emails par mois, API simple.
- **Migration**: Vers SendGrid ou AWS SES.

### Surveillance
- **Technologie**: Sentry
- **Raison**: Monitoring d'erreurs et performances, freemium avec 5 000 événements par mois.
- **Migration**: Vers DataDog ou New Relic.

### Analytique
- **Technologie**: Plausible (auto-hébergé)
- **Raison**: Analytique web privacy-friendly, open-source, auto-hébergé pour conformité RGPD.
- **Migration**: Vers Google Analytics ou Mixpanel.

### Paiements
- **Technologie**: Stripe
- **Raison**: Traitement des paiements sécurisé, freemium avec frais par transaction, API robuste.
- **Migration**: Vers PayPal ou Adyen si nécessaire.

## Chemins de Migration Généraux
- **Évolutivité**: Tous les services freemium ont des chemins clairs vers des tiers payants ou auto-hébergés.
- **Coûts**: Surveiller les seuils freemium ; migrer progressivement pour éviter les interruptions.
- **Alternatives**: Préférer des alternatives open-source/auto-hébergées pour réduire la dépendance fournisseur.

## Risques et Mitigations
- **Verrouillage Fournisseur**: Diversifier avec des standards ouverts (e.g., S3-compatible pour stockage).
- **Limites Freemium**: Monitoring des usages ; plans de migration prêts.
- **Performance**: Tests de charge pour identifier les goulots d'étranglement tôt.

Cette pile permet un lancement rapide et économique tout en étant prête pour la croissance.
