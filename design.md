# Système de Design Mobile - M-RAP UNITY

## Philosophie de Design
**'Street Meets Tradition'** : Le design fusionne l'énergie brute de la culture street rap avec les éléments traditionnels marocains. L'esthétique est audacieuse, authentique et accessible, reflétant la diversité de la scène rap marocaine.

## Palette de Couleurs
### Couleurs Primaires
- **Noir Urbain** (#000000) : Fond principal, textes
- **Blanc Purement** (#FFFFFF) : Contraste, cartes
- **Rouge Rap** (#D32F2F) : Accents, boutons d'action (inspiré des couleurs streetwear)

### Couleurs Secondaires
- **Bleu Marocain** (#1976D2) : Liens, icônes (référence aux motifs traditionnels)
- **Vert Olive** (#4CAF50) : Éléments positifs, upvotes
- **Gris Béton** (#757575) : Textes secondaires, bordures

### Couleurs Neutres
- **Gris Clair** (#F5F5F5) : Arrière-plans
- **Gris Moyen** (#BDBDBD) : Éléments inactifs

### Gradient Street
- Linear gradient de #D32F2F à #1976D2 pour les headers et accents

## Typographie
### Famille de Polices
- **Principale** : 'Roboto' (sans-serif, moderne et lisible)
- **Accent** : 'Playfair Display' (serif, pour titres artistiques, inspiré des calligraphies traditionnelles)

### Tailles et Poids
- **H1 (Titre Principal)** : 32px, Bold (700)
- **H2 (Sous-titre)** : 24px, SemiBold (600)
- **Body** : 16px, Regular (400)
- **Caption** : 12px, Regular (400)
- **Button** : 14px, Medium (500)

### Hiérarchie
- Utiliser des tailles relatives pour l'adaptabilité mobile
- Espacement ligne : 1.5 pour body text

## Icônes et Éléments Visuels
### Système d'Icônes
- Utiliser 'Material Icons' pour la cohérence
- Icônes personnalisées pour rap : micro, vinyle, graffiti
- Taille standard : 24dp pour mobile

### Composants de Base
- **Bouton Primaire** : Fond rouge rap, texte blanc, bordure arrondie (8px), padding 12px 24px
- **Carte Artiste** : Image arrondie (16px), overlay gradient pour bio
- **Input** : Bordure grise, focus avec bleu marocain
- **Header** : Fixed, avec logo et navigation hamburger
- **Footer** : Navigation tab bar avec 5 onglets (Home, Search, Feed, Profile, Settings)

### Composants Spécifiques
- **Player Spotify** : Barre fixe en bas avec contrôles, artwork arrondi
- **Event Card** : Badge pour type (freestyle/beef), timer pour événements
- **Lyric Editor** : Champ texte avec compteur de caractères, mode sombre optionnel
- **Upvote Button** : Icône cœur, animation scale sur tap

## Espacement et Layout
- **Grid System** : 4-colonne pour mobile, gutters 16px
- **Espacement** : Scale de 4px (4, 8, 16, 24, 32, 48)
- **Marges** : 16px pour écrans, safe area pour iOS
- **Padding** : 16px pour contenus

## Accessibilité
- Contraste minimum 4.5:1 pour textes
- Tailles tactiles minimum 44x44px pour boutons
- Labels ARIA pour icônes
- Support VoiceOver/TalkBack

## Thème Sombre
- Fond : #121212
- Textes : #FFFFFF
- Accents : Mêmes couleurs avec ajustement luminosité



### Palette de Couleurs Néon et Street
- **Néons Vibrants** : #FF0080 (rose néon), #00FFFF (cyan électrique), #FFFF00 (jaune néon), #FF6600 (orange feu)
- **Nuances Nocturnes** : #1a1a2e (bleu nuit profond), #16213e (marine sombre), #0f3460 (océan profond)
- **Accents Lumineux** : #e94560 (rouge framboise), #f39c12 (orange doré), #2ecc71 (vert émeraude)
- **Dégradés Dynamiques** : sunsetStreet (de #ff6b6b à #4ecdc4), cyberPunk (de #ff0080 à #00FFFF)

### Système de Thèmes Contextuels
#### Night City (Thème Sombre Avancé)
- Fond : Dégradé radial de #0f0f23 à #1a1a2e
- Accents : Néons roses et bleus avec effets de lueur
- Utilisation : Sessions d'écoute nocturne, événements underground

#### Day Street (Thème Lumineux)
- Fond : Blanc cassé (#fefefe) avec textures béton légères
- Accents : Couleurs vives inspirées du street art urbain
- Utilisation : Navigation diurne, découverte de contenu

#### Artist Mode (Thème Personnalisable)
- Fond : Noir profond avec overlays de textures graffiti
- Accents : Palette personnalisable par l'artiste/utilisateur
- Utilisation : Pages d'artistes, création de contenu

#### Festival Vibe (Thème Énergique)
- Fond : Dégradés vibrants avec particules animées
- Accents : Couleurs de fête avec effets de confettis
- Utilisation : Événements, challenges, moments de célébration

### Typographie Graffiti et Street
#### Polices Principales
- **Graffiti Tags** : 'Street Warrior' (style graffiti authentique)
- **Display Hip-Hop** : 'Breakbeat' (inspiré des pochettes d'album rap)
- **Corps de Texte** : 'Urban Roboto' (version modifiée de Roboto avec edges street)
- **Accents Calligraphiques** : 'Morocco Style' (fusion arabe/traditionnel)

#### Hiérarchie Typographique Étendue
- **Mega Title** : 48px, Graffiti Tags, pour headers impactants
- **Display** : 36px, Breakbeat Bold, pour noms d'artistes
- **Headline** : 28px, Street Warrior, pour titres de tracks
- **Subhead** : 20px, Urban Roboto Medium, pour sous-titres
- **Body Large** : 18px, Urban Roboto Regular, pour descriptions
- **Body** : 16px, Urban Roboto Regular, pour texte principal
- **Caption** : 14px, Urban Roboto Regular, pour métadonnées
- **Micro** : 12px, Urban Roboto Light, pour détails secondaires

### Système d'Icônes Street Art
#### Catégories d'Icônes
- **Musique** : microphone_vintage, vinyl_record, headphones_street, speaker_ghettoblaster
- **Actions** : play_button_graffiti, pause_scribble, skip_forward_stencil, heart_spraypaint
- **Navigation** : home_street_sign, search_magnifier, profile_avatar_graffiti, settings_gear_urban
- **Social** : comment_bubble_tag, share_arrow_street, upvote_fist_bump, follow_plus_circle
- **Événements** : calendar_street_art, trophy_urban, flame_hot_streak, crown_king_rap

#### Variantes d'Icônes
- **Outline** : Version légère pour arrière-plans sombres
- **Filled** : Version pleine pour contraste maximum
- **Animated** : Versions avec micro-animations (bounce, pulse, rotate)
- **Contextual** : Changement de couleur selon l'état (actif/inactif/hover)

### Textures et Motifs Urbains
#### Background Patterns
- **Concrete Texture** : Subtile texture béton pour arrière-plans
- **Brick Wall** : Motif briques pour sections artistiques
- **Street Art Overlay** : Filtres inspirés du street art (spray, stencil)
- **Metal Grunge** : Texture métal vieilli pour éléments vintage
- **Neon Grid** : Grille néon pour thèmes cyberpunk

#### Effets Visuels
- **Glow Effects** : Lueur néon autour des éléments actifs
- **Shadow Street** : Ombres portées inspirées de l'éclairage urbain
- **Gradient Overlays** : Superposition de dégradés pour profondeur
- **Particle Systems** : Particules flottantes pour événements spéciaux

## Système de Motion Design

### Principes d'Animation
- **Rythme Hip-Hop** : Animations synchronisées avec des beats (120 BPM baseline)
- **Énergie Street** : Mouvements rapides et impactants
- **Fluidité Urbaine** : Transitions smooth avec personnalité
- **Feedback Immédiat** : Réactions visuelles instantanées aux interactions

### Transitions d'Écran
#### Swipe Transitions
- **Street Slide** : Glissement avec effet de spray paint reveal
- **Fade Street** : Fondu avec particules urbaines flottantes
- **Scale Bounce** : Mise à l'échelle avec rebond hip-hop
- **Rotate Flip** : Rotation 3D révélant contenu backside

#### Navigation Transitions
- **Tab Bounce** : Animation élastique sur changement d'onglet
- **Drawer Slide** : Tiroir glissant avec texture béton
- **Modal Rise** : Montée de modal avec ombre portée urbaine
- **Toast Drop** : Notification tombante avec gravité street

### Micro-Interactions
#### Button Animations
- **Press Ripple** : Onde concentrique depuis point de pression
- **Hold Glow** : Lueur croissante pendant appui maintenu
- **Release Bounce** : Petit rebond après relâchement
- **Loading Pulse** : Pulsation rythmée pendant chargement

#### Icon Animations
- **Hover Lift** : Légère élévation au survol
- **Active Pulse** : Pulsation sur état actif
- **Transition Morph** : Changement de forme fluide
- **Spin Enter** : Rotation d'entrée avec style

### Animations Contextuelles
#### Music Related
- **Waveform Dance** : Visualisation audio dansante
- **Vinyl Spin** : Rotation de disque vinyle pendant lecture
- **Equalizer Bars** : Barres d'égaliseur réactives
- **Lyrics Flow** : Paroles défilantes avec rythme

#### Social Features
- **Heart Spray** : Cœur apparaissant avec effet spray
- **Comment Bubble** : Bulle de commentaire gonflante
- **Upvote Fist** : Poing serré avec animation de frappe
- **Share Burst** : Éclatement d'éléments partagés

#### Loading States
- **Skeleton Street** : Squelette avec texture urbaine
- **Spinner Graffiti** : Spinner avec style graffiti
- **Progress Bar** : Barre de progression avec street art
- **Shimmer Effect** : Effet scintillant urbain

### Performance d'Animation
- **60 FPS Target** : Animations optimisées pour fluidité
- **Hardware Acceleration** : Utilisation GPU pour performances
- **Reduced Motion** : Option pour utilisateurs sensibles
- **Memory Efficient** : Animations légères en mémoire

## Composants UI Avancés

### Cartes Urbaines Étendues
- **Artist Card Pro** : Avec background parallax et overlay dégradé
- **Track Card Interactive** : Waveform intégré et contrôles inline
- **Event Card Dynamic** : Compte à rebours animé et particules
- **Playlist Card Stack** : Effet de pile avec perspective 3D

### Navigation Avancée
- **Bottom Tab Street** : Onglets avec animations contextuelles
- **Side Drawer Urban** : Menu latéral avec texture béton
- **Floating Action Button** : FAB avec effet de flottement urbain
- **Search Bar Expandable** : Barre de recherche extensible avec style

### Feedback Systèmes
- **Toast Notifications** : Notifications avec style street art
- **Loading Overlays** : Overlays de chargement immersifs
- **Error States** : États d'erreur avec illustrations urbaines
- **Success Celebrations** : Célébrations avec confettis hip-hop

Ce système de design urbain avancé transforme M-RAP UNITY en une expérience visuelle unique qui capture l'essence de la culture rap marocaine à travers chaque pixel et animation.
