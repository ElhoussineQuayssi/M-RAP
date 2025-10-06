-- SQL Schema for M-RAP UNITY Project

CREATE TABLE profiles (
    id UUID PRIMARY KEY,
    username VARCHAR(255) NOT NULL,
    avatar_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE artists (
    id UUID PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    bio TEXT,
    image_url TEXT,
    user_id UUID REFERENCES profiles(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE albums (
    id UUID PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    release_year INT,
    cover_art_url TEXT,
    artist_id UUID REFERENCES artists(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tracks (
    id UUID PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    embed_url TEXT,
    stream_count INT DEFAULT 0,
    artist_id UUID REFERENCES artists(id),
    album_id UUID REFERENCES albums(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE posts (
    id UUID PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT,
    author_id UUID REFERENCES profiles(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    comment_count INT DEFAULT 0,
    upvote_count INT DEFAULT 0
);

CREATE TABLE comments (
    id UUID PRIMARY KEY,
    content TEXT,
    author_id UUID REFERENCES profiles(id),
    post_id UUID REFERENCES posts(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    upvote_count INT DEFAULT 0
);

CREATE TABLE upvotes (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES profiles(id),
    target_id UUID,
    target_type VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE playlists (
    id UUID PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    user_id UUID REFERENCES profiles(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE playlist_tracks (
    id UUID PRIMARY KEY,
    playlist_id UUID REFERENCES playlists(id),
    track_id UUID REFERENCES tracks(id),
    position INT,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE events (
    id UUID PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    type VARCHAR(50),
    creator_id UUID REFERENCES profiles(id),
    start_time TIMESTAMP,
    end_time TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE event_participants (
    id UUID PRIMARY KEY,
    event_id UUID REFERENCES events(id),
    user_id UUID REFERENCES profiles(id),
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE votes (
    id UUID PRIMARY KEY,
    event_id UUID REFERENCES events(id),
    voter_id UUID REFERENCES profiles(id),
    participant_id UUID REFERENCES profiles(id),
    voted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE lyrics_notepad (
    id UUID PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT,
    user_id UUID REFERENCES profiles(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE TABLE vocals (
    id UUID PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    file_url TEXT,
    uploader_id UUID REFERENCES profiles(id),
    event_id UUID REFERENCES events(id),
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
