# User Journeys et Wireframes Mobile - M-RAP UNITY

## Vue d'ensemble
Ce document décrit les principaux parcours utilisateur pour M-RAP UNITY, avec des wireframes textuels et des diagrammes de flux. Les parcours sont optimisés pour mobile, considérant les interactions tactiles et la navigation intuitive.

## 1. Parcours : Fan Découvre une Piste (Fatima, 24 ans)

### Flux Principal
1. **Ouverture App** : Splash screen → Homepage (feed avec sections "Nouveautés", "Populaires", "Recommandées")
2. **Navigation** : Swipe ou tab bar pour explorer
3. **Découverte** : Tap sur carte piste → Track Screen (détails, player Spotify, commentaires)
4. **Interaction** : Play musique, like/upvote, commenter
5. **Ajout Playlist** : Tap "Ajouter à Playlist" → Sélection playlist ou création nouvelle

### Wireframe Textuel - Homepage
```
[Header: Logo | Search Icon | Profile Icon]
----------------------------------------
| Nouveautés                          |
| [Card: Artist Photo | Track Title]  |
| [Card: Artist Photo | Track Title]  |
----------------------------------------
| Populaires                          |
| [Card: Artist Photo | Track Title]  |
| [Card: Artist Photo | Track Title]  |
----------------------------------------
[Tab Bar: Home | Search | Feed | Profile]
```

### Wireframe Textuel - Track Screen
```
[Header: Back | Share Icon]
----------------------------------------
| [Album Art Large]                   |
| Track Title - Artist Name           |
| [Player Controls: Play/Pause | Next]|
----------------------------------------
| Description / Lyrics Snippet        |
----------------------------------------
| Commentaires (5)                    |
| [Input: Write Comment]              |
----------------------------------------
[Tab Bar]
```

### Diagramme de Flux (Mermaid-like)
Fan Journey:
- Start → Open App → View Homepage → Select Track → View Details → Play Music → Interact (Like/Comment) → Add to Playlist → End

## 2. Parcours : Artiste Crée un Profil (Amine, 19 ans)

### Flux Principal
1. **Inscription** : Auth Screen → Signup (email/password) → Profile Setup (bio, photo, genre)
2. **Vérification** : Upload photo artiste, ajouter bio
3. **Publication** : Nav to Feed → Create Post (texte, photo, track link)
4. **Gestion** : Profile Screen → Edit Profile, View Stats

### Wireframe Textuel - Profile Setup
```
[Header: Skip | Next]
----------------------------------------
| Upload Photo                        |
| [Camera/Gallery Button]             |
----------------------------------------
| Bio (Max 160 chars)                 |
| [Text Input]                        |
----------------------------------------
| Genre: [Dropdown: Rap, Trap, etc.]  |
----------------------------------------
[Next Button]
```

### Wireframe Textuel - Create Post
```
[Header: Back | Post Icon]
----------------------------------------
| What's on your mind?                |
| [Text Area]                         |
----------------------------------------
| Add Photo / Track                   |
| [Gallery | Spotify Search Button]   |
----------------------------------------
[Post Button (Disabled until content)]
```

### Diagramme de Flux
Artist Journey:
- Start → Signup → Setup Profile (Photo/Bio/Genre) → Verify → Create First Post → View Profile → End

## 3. Parcours : Critique Trouve Info (Youssef, 28 ans)

### Flux Principal
1. **Recherche** : Search Screen → Query "Don Bigg" → Results (artists, tracks, posts)
2. **Détails** : Tap Artist → Artist Profile (bio, albums, latest posts)
3. **Analyse** : View Album → Track List → Read Comments/Upvotes
4. **Engagement** : Write Post in Feed about release

### Wireframe Textuel - Search Screen
```
[Header: Back | Clear]
----------------------------------------
| [Search Bar: "Don Bigg"]            |
----------------------------------------
| Artists (3)                         |
| [Card: Photo | Name | Followers]    |
----------------------------------------
| Tracks (5)                          |
| [Card: Album Art | Title - Artist]  |
----------------------------------------
[Tab Bar]
```

### Wireframe Textuel - Artist Profile
```
[Header: Back | Follow Button]
----------------------------------------
| [Profile Photo Large]               |
| Artist Name                         |
| Genre | Followers | Following       |
----------------------------------------
| Bio Text                            |
----------------------------------------
| Albums (2) | Tracks (10) | Posts (5)|
| [Grid/List Toggle]                  |
----------------------------------------
[Tab Bar]
```

### Diagramme de Flux
Critic Journey:
- Start → Open Search → Enter Query → View Results → Select Artist → View Profile → Explore Content → Engage in Feed → End

## 4. Parcours : Participation Événement (Leila, 25 ans - Organisatrice)

### Flux Principal
1. **Création Événement** : Profile → Create Event (title, type: freestyle/beef, date)
2. **Gestion** : Event Screen → View Participants, Votes
3. **Upload Vocal** : During Event → Vocal Upload (record/upload)
4. **Vote** : View Participants → Vote for Best

### Wireframe Textuel - Create Event
```
[Header: Back | Create]
----------------------------------------
| Title: "Freestyle Battle Rabat"     |
| [Text Input]                        |
----------------------------------------
| Type: [Toggle: Freestyle | Beef]    |
----------------------------------------
| Date/Time: [Date Picker]            |
| Description: [Text Area]            |
----------------------------------------
[Create Event Button]
```

### Wireframe Textuel - Event Details
```
[Header: Back | Join Button]
----------------------------------------
| Event Title                         |
| Type | Date | Participants (5/10)  |
----------------------------------------
| Description                         |
----------------------------------------
| [Vocal Upload Button]               |
----------------------------------------
| Participants List                   |
| [Card: User Photo | Name | Vote Btn]|
----------------------------------------
[Tab Bar]
```

### Diagramme de Flux
Event Journey:
- Start → Create Event → Share → Participants Join → Upload Vocals → Voting Opens → View Results → End

## 5. Parcours : Sauvegarde Paroles (Amine, 19 ans)

### Flux Principal
1. **Accès Notepad** : Profile → Lyrics Notepad
2. **Création** : New Lyric (title, content)
3. **Édition** : Edit existing, save changes
4. **Export/Share** : Share to Feed or Export Text

### Wireframe Textuel - Lyrics Notepad
```
[Header: Back | New Lyric]
----------------------------------------
| My Lyrics (3)                       |
| [List: Title | Last Edited | Edit]  |
----------------------------------------
| [New Lyric Button]                  |
----------------------------------------
[Tab Bar]
```

### Wireframe Textuel - Edit Lyric
```
[Header: Back | Save]
----------------------------------------
| Title: [Text Input]                 |
----------------------------------------
| Content: [Large Text Area]          |
| [Character Count: 0/5000]           |
----------------------------------------
| Tags: [Chip Input]                  |
----------------------------------------
[Save Button]
```

### Diagramme de Flux
Lyrics Journey:
- Start → Open Notepad → Create New → Write/Edit → Save → View List → Share → End

## Considérations Mobile
- **Navigation** : Bottom tab bar pour accès rapide, drawer pour menu secondaire
- **Interactions** : Swipe to delete comments, long press for options
- **Offline** : Cache local pour feed, sync on reconnect
- **Performance** : Lazy loading for lists, image optimization

Ces parcours couvrent les cas d'usage principaux, assurant une expérience fluide et engageante pour tous les types d'utilisateurs.
