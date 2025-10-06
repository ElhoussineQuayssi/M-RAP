# Configuration des Projets Cloud - M-RAP UNITY

## Vue d'ensemble
Ce guide détaille la configuration des projets cloud pour M-RAP UNITY, utilisant la pile technologique freemium.

## 1. Supabase Setup

### Création du Projet
1. Aller sur https://supabase.com
2. Créer un compte gratuit
3. Créer un nouveau projet "m-rap-unity"
4. Choisir la région la plus proche (EU-West pour l'Europe)
5. Attendre la création (environ 2 minutes)

### Configuration Base de Données
1. Aller dans "SQL Editor"
2. Exécuter le script schema.sql pour créer toutes les tables
3. Activer Row Level Security (RLS) pour toutes les tables
4. Créer les politiques RLS pour chaque table

### Configuration Authentification
1. Aller dans "Authentication > Settings"
2. Configurer les URLs de redirection pour mobile
3. Activer l'authentification email/mot de passe
4. Configurer les templates d'email (optionnel)

### Variables d'Environnement
Créer un fichier `.env.local` :
```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

## 2. Cloudflare Setup

### Création du Compte
1. Aller sur https://cloudflare.com
2. Créer un compte gratuit
3. Vérifier l'email

### Configuration Workers
1. Aller dans "Workers & Pages"
2. Créer un nouveau Worker "m-rap-unity-api"
3. Utiliser le plan gratuit (100k requêtes/jour)

### Configuration R2 Storage
1. Aller dans "R2"
2. Créer un bucket "m-rap-unity-storage"
3. Générer des tokens d'accès API

### Variables d'Environnement Workers
Dans le dashboard Workers :
- SUPABASE_URL
- SUPABASE_SERVICE_ROLE_KEY
- SPOTIFY_CLIENT_ID
- SPOTIFY_CLIENT_SECRET
- MEILISEARCH_HOST
- MEILISEARCH_API_KEY

## 3. MeiliSearch Setup

### Auto-hébergement avec Cloudflare
1. Créer un Worker supplémentaire pour MeiliSearch
2. Utiliser MeiliSearch en mode embedded
3. Configuration des index pour artists, tracks, posts

### Variables d'Environnement
- MEILISEARCH_MASTER_KEY (générer une clé sécurisée)

## 4. Spotify API Setup

### Création App Spotify
1. Aller sur https://developer.spotify.com/dashboard
2. Créer un compte développeur
3. Créer une nouvelle app "M-RAP UNITY"
4. Configurer les redirect URIs pour mobile

### Permissions Requises
- user-read-private
- user-read-email
- playlist-read-private
- playlist-modify-public
- playlist-modify-private
- streaming

### Variables d'Environnement
- SPOTIFY_CLIENT_ID
- SPOTIFY_CLIENT_SECRET

## 5. Services Tiers Setup

### MailerSend
1. Créer un compte sur https://mailersend.com
2. Vérifier le domaine
3. Générer une clé API

### Sentry
1. Créer un projet sur https://sentry.io
2. Configurer pour React Native et Cloudflare Workers

### Plausible Analytics
1. Auto-héberger sur Cloudflare Pages
2. Configurer le tracking pour mobile

### Stripe
1. Créer un compte sur https://stripe.com
2. Configurer pour les paiements (si nécessaire)

## 6. Environnement de Développement Local

### Docker Compose Setup
Créer un fichier `docker-compose.yml` :
```yaml
version: '3.8'
services:
  postgres:
    image: postgres:15
    environment:
      POSTGRES_DB: mrap_unity
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  meilisearch:
    image: getmeili/meilisearch:v1.1
    ports:
      - "7700:7700"
    environment:
      MEILI_MASTER_KEY: masterKey
    volumes:
      - meili_data:/meili_data

volumes:
  postgres_data:
  meili_data:
```

### Installation Outils Locaux
```bash
# Supabase CLI
npm install -g supabase

# Cloudflare Wrangler
npm install -g wrangler

# Expo CLI
npm install -g @expo/cli
```

### Lancement Environnement Local
```bash
docker-compose up -d
supabase start
```

## 7. Sécurité et Conformité

### Clés API
- Stocker toutes les clés dans des variables d'environnement
- Utiliser des clés différentes pour dev/prod
- Rotation régulière des clés

### RLS Policies Supabase
Assurer que toutes les tables ont des politiques appropriées :
- Users peuvent voir/modifier leurs propres données
- Contenu public accessible à tous
- Modération pour le contenu communautaire

### Backup et Monitoring
- Activer les backups automatiques Supabase
- Configurer les alertes Sentry
- Monitoring des quotas Cloudflare

## 8. Checklist de Validation

- [ ] Projet Supabase créé et configuré
- [ ] Schéma de base de données appliqué
- [ ] Worker Cloudflare déployé
- [ ] Bucket R2 créé
- [ ] App Spotify configurée
- [ ] Services tiers configurés
- [ ] Environnement local fonctionnel
- [ ] Variables d'environnement définies
- [ ] Tests de connectivité réussis

Cette configuration fournit une base solide pour le développement de M-RAP UNITY.
