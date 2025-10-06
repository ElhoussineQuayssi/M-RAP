import { Router } from 'itty-router';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';

// Supabase client will be initialized in fetch
let supabase;

// Spotify client
let spotifyToken = null;
let tokenExpiry = null;

// MeiliSearch client
let meiliClient = null;

async function getSpotifyToken() {
  if (spotifyToken && tokenExpiry && Date.now() < tokenExpiry) {
    return spotifyToken;
  }

  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Authorization': 'Basic ' + btoa(`${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`)
    },
    body: 'grant_type=client_credentials'
  });

  const data = await response.json();
  spotifyToken = data.access_token;
  tokenExpiry = Date.now() + (data.expires_in * 1000);
  return spotifyToken;
}

// Initialize router
const router = Router();

// Middleware for CORS
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

router.options('*', () => new Response(null, { headers: corsHeaders }));

// Middleware for authentication
const authenticate = async (request) => {
  const authHeader = request.headers.get('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }

  const token = authHeader.substring(7);
  const { data: { user }, error } = await supabase.auth.getUser(token);

  if (error || !user) {
    return new Response(JSON.stringify({ error: 'Invalid token' }), {
      status: 401,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }

  request.user = user;
  return null;
};

// Health check endpoint
router.get('/health', () => {
  return new Response(JSON.stringify({ status: 'ok', timestamp: new Date().toISOString() }), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json' }
  });
});

// Auth endpoints
router.post('/auth/signup', async (request) => {
  try {
    const body = await request.json();
    const { email, password, username } = body;

    // Validate input
    const schema = z.object({
      email: z.string().email(),
      password: z.string().min(6),
      username: z.string().min(3).max(255)
    });

    schema.parse({ email, password, username });

    // Create user with Supabase Auth
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { username }
      }
    });

    if (error) throw error;

    // Create user profile
    if (data.user) {
      const { error: profileError } = await supabase
        .from('user_profiles')
        .insert({
          id: data.user.id,
          username
        });

      if (profileError) throw profileError;
    }

    return new Response(JSON.stringify({
      message: 'User created successfully',
      user: data.user
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.post('/auth/login', async (request) => {
  try {
    const body = await request.json();
    const { email, password } = body;

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) throw error;

    return new Response(JSON.stringify({
      access_token: data.session.access_token,
      refresh_token: data.session.refresh_token,
      user: data.user
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.post('/auth/logout', authenticate, async (request) => {
  try {
    const { error } = await supabase.auth.signOut();

    if (error) throw error;

    return new Response(JSON.stringify({ message: 'Logged out successfully' }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.post('/auth/reset-password', async (request) => {
  try {
    const body = await request.json();
    const { email } = body;

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: 'your-app-url/reset-password'
    });

    if (error) throw error;

    return new Response(JSON.stringify({ message: 'Password reset email sent' }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

// User profile endpoints
router.get('/users/profile', authenticate, async (request) => {
  try {
    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', request.user.id)
      .single();

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.put('/users/profile', authenticate, async (request) => {
  try {
    const body = await request.json();
    const { username, avatar_url } = body;

    const schema = z.object({
      username: z.string().min(1).max(255).optional(),
      avatar_url: z.string().url().optional()
    });

    const validated = schema.parse({ username, avatar_url });

    const { data, error } = await supabase
      .from('user_profiles')
      .update(validated)
      .eq('id', request.user.id)
      .select()
      .single();

    if (error) throw error;

    // Update auth.users metadata if username changed
    if (username && username !== request.user.user_metadata?.username) {
      await supabase.auth.updateUser({
        data: { username }
      });
    }

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

// Artists endpoints
router.get('/artists', async (request) => {
  try {
    const url = new URL(request.url);
    const limit = parseInt(url.searchParams.get('limit')) || 20;
    const offset = parseInt(url.searchParams.get('offset')) || 0;

    const { data, error } = await supabase
      .from('artists')
      .select(`
        *,
        user_profiles!artists_user_id_fkey (username)
      `)
      .range(offset, offset + limit - 1);

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.post('/artists', authenticate, async (request) => {
  try {
    const body = await request.json();
    const { name, bio, image_url } = body;

    const schema = z.object({
      name: z.string().min(1).max(255),
      bio: z.string().optional(),
      image_url: z.string().url().optional()
    });

    schema.parse({ name, bio, image_url });

    const { data, error } = await supabase
      .from('artists')
      .insert({
        name,
        bio,
        image_url,
        user_id: request.user.id
      })
      .select()
      .single();

    if (error) throw error;

    // Index in MeiliSearch
    try {
      await fetch(`${MEILISEARCH_HOST}/indexes/artists/documents`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${MEILISEARCH_API_KEY}`
        },
        body: JSON.stringify([data])
      });
    } catch (indexError) {
      console.log('MeiliSearch indexing failed:', indexError);
    }

    return new Response(JSON.stringify(data), {
      status: 201,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.get('/artists/:artistId', async (request) => {
  try {
    const { artistId } = request.params;

    const { data, error } = await supabase
      .from('artists')
      .select(`
        *,
        albums (
          id,
          title,
          release_year,
          cover_art_url
        ),
        tracks (
          id,
          title,
          embed_url,
          stream_count
        ),
        user_profiles!artists_user_id_fkey (username)
      `)
      .eq('id', artistId)
      .single();

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.put('/artists/:artistId', authenticate, async (request) => {
  try {
    const { artistId } = request.params;
    const body = await request.json();
    const { name, bio, image_url } = body;

    const schema = z.object({
      name: z.string().min(1).max(255).optional(),
      bio: z.string().optional(),
      image_url: z.string().url().optional()
    });

    const validated = schema.parse({ name, bio, image_url });

    // Check ownership
    const { data: artist, error: fetchError } = await supabase
      .from('artists')
      .select('user_id')
      .eq('id', artistId)
      .single();

    if (fetchError || artist.user_id !== request.user.id) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const { data, error } = await supabase
      .from('artists')
      .update(validated)
      .eq('id', artistId)
      .select()
      .single();

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

// Tracks endpoints
router.get('/tracks', async (request) => {
  try {
    const url = new URL(request.url);
    const limit = parseInt(url.searchParams.get('limit')) || 20;
    const offset = parseInt(url.searchParams.get('offset')) || 0;

    const { data, error } = await supabase
      .from('tracks')
      .select(`
        *,
        artists (name),
        albums (title)
      `)
      .range(offset, offset + limit - 1);

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.post('/tracks', authenticate, async (request) => {
  try {
    const body = await request.json();
    let { title, embed_url, album_id, artist_id } = body;

    const schema = z.object({
      title: z.string().min(1).max(255),
      embed_url: z.string().url().optional(),
      album_id: z.string().uuid().optional(),
      artist_id: z.string().uuid()
    });

    schema.parse({ title, embed_url, album_id, artist_id });

    // If no embed_url, try to get from Spotify
    if (!embed_url) {
      try {
        const token = await getSpotifyToken();
        const artist = await supabase.from('artists').select('name').eq('id', artist_id).single();
        const query = `${title} ${artist.data.name}`;
        const searchResponse = await fetch(`https://api.spotify.com/v1/search?q=${encodeURIComponent(query)}&type=track&limit=1`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const searchData = await searchResponse.json();
        if (searchData.tracks && searchData.tracks.items.length > 0) {
          const track = searchData.tracks.items[0];
          embed_url = `https://open.spotify.com/embed/track/${track.id}`;
        }
      } catch (spotifyError) {
        console.log('Spotify integration failed:', spotifyError);
        // Continue without embed_url
      }
    }

    const { data, error } = await supabase
      .from('tracks')
      .insert({
        title,
        embed_url,
        album_id,
        artist_id
      })
      .select()
      .single();

    if (error) throw error;

    // Index in MeiliSearch
    try {
      await fetch(`${MEILISEARCH_HOST}/indexes/tracks/documents`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${MEILISEARCH_API_KEY}`
        },
        body: JSON.stringify([data])
      });
    } catch (indexError) {
      console.log('MeiliSearch indexing failed:', indexError);
    }

    return new Response(JSON.stringify(data), {
      status: 201,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.get('/tracks/:trackId', async (request) => {
  try {
    const { trackId } = request.params;

    const { data, error } = await supabase
      .from('tracks')
      .select(`
        *,
        artists (*),
        albums (*)
      `)
      .eq('id', trackId)
      .single();

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.put('/tracks/:trackId', authenticate, async (request) => {
  try {
    const { trackId } = request.params;
    const body = await request.json();
    const { title, embed_url } = body;

    const schema = z.object({
      title: z.string().min(1).max(255).optional(),
      embed_url: z.string().url().optional()
    });

    const validated = schema.parse({ title, embed_url });

    // Check ownership via artist
    const { data: track, error: fetchError } = await supabase
      .from('tracks')
      .select('artists!tracks_artist_id_fkey (user_id)')
      .eq('id', trackId)
      .single();

    if (fetchError || track.artists.user_id !== request.user.id) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const { data, error } = await supabase
      .from('tracks')
      .update(validated)
      .eq('id', trackId)
      .select()
      .single();

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

// Albums endpoints
router.get('/albums', async (request) => {
  try {
    const url = new URL(request.url);
    const limit = parseInt(url.searchParams.get('limit')) || 20;
    const offset = parseInt(url.searchParams.get('offset')) || 0;

    const { data, error } = await supabase
      .from('albums')
      .select(`
        *,
        artists (name)
      `)
      .range(offset, offset + limit - 1);

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.get('/albums/:albumId', async (request) => {
  try {
    const { albumId } = request.params;

    const { data, error } = await supabase
      .from('albums')
      .select(`
        *,
        artists (*),
        tracks (*)
      `)
      .eq('id', albumId)
      .single();

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

// Feed endpoint
router.get('/feed', async (request) => {
  try {
    const url = new URL(request.url);
    const sort = url.searchParams.get('sort') || 'hot';
    const limit = parseInt(url.searchParams.get('limit')) || 20;
    const offset = parseInt(url.searchParams.get('offset')) || 0;

    let query = supabase
      .from('posts')
      .select(`
        *,
        user_profiles!posts_author_id_fkey (username, avatar_url)
      `)
      .range(offset, offset + limit - 1);

    if (sort === 'new') {
      query = query.order('created_at', { ascending: false });
    } else {
      // Hot sorting - could be based on upvotes and recency
      query = query.order('upvote_count', { ascending: false }).order('created_at', { ascending: false });
    }

    const { data, error } = await query;

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

// Posts endpoints
router.post('/posts', authenticate, async (request) => {
  try {
    const body = await request.json();
    const { title, content, tags } = body;

    const schema = z.object({
      title: z.string().min(1).max(255),
      content: z.string().min(1),
      tags: z.array(z.string()).optional()
    });

    schema.parse({ title, content, tags });

    const { data, error } = await supabase
      .from('posts')
      .insert({
        title,
        content,
        author_id: request.user.id
      })
      .select()
      .single();

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      status: 201,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.get('/posts/:postId', async (request) => {
  try {
    const { postId } = request.params;

    const { data, error } = await supabase
      .from('posts')
      .select(`
        *,
        user_profiles!posts_author_id_fkey (username, avatar_url),
        comments (
          *,
          user_profiles!comments_author_id_fkey (username, avatar_url)
        )
      `)
      .eq('id', postId)
      .single();

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.put('/posts/:postId', authenticate, async (request) => {
  try {
    const { postId } = request.params;
    const body = await request.json();
    const { title, content } = body;

    const schema = z.object({
      title: z.string().min(1).max(255).optional(),
      content: z.string().min(1).optional()
    });

    const validated = schema.parse({ title, content });

    // Check ownership
    const { data: post, error: fetchError } = await supabase
      .from('posts')
      .select('author_id')
      .eq('id', postId)
      .single();

    if (fetchError || post.author_id !== request.user.id) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const { data, error } = await supabase
      .from('posts')
      .update(validated)
      .eq('id', postId)
      .select()
      .single();

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.delete('/posts/:postId', authenticate, async (request) => {
  try {
    const { postId } = request.params;

    // Check ownership
    const { data: post, error: fetchError } = await supabase
      .from('posts')
      .select('author_id')
      .eq('id', postId)
      .single();

    if (fetchError || post.author_id !== request.user.id) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const { error } = await supabase
      .from('posts')
      .delete()
      .eq('id', postId);

    if (error) throw error;

    return new Response(null, {
      status: 204,
      headers: corsHeaders
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

// Comments endpoints
router.get('/posts/:postId/comments', async (request) => {
  try {
    const { postId } = request.params;
    const url = new URL(request.url);
    const limit = parseInt(url.searchParams.get('limit')) || 20;
    const offset = parseInt(url.searchParams.get('offset')) || 0;

    const { data, error } = await supabase
      .from('comments')
      .select(`
        *,
        user_profiles!comments_author_id_fkey (username, avatar_url)
      `)
      .eq('post_id', postId)
      .range(offset, offset + limit - 1)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.post('/posts/:postId/comments', authenticate, async (request) => {
  try {
    const { postId } = request.params;
    const body = await request.json();
    const { content } = body;

    const schema = z.object({
      content: z.string().min(1)
    });

    schema.parse({ content });

    const { data, error } = await supabase
      .from('comments')
      .insert({
        content,
        author_id: request.user.id,
        post_id: postId
      })
      .select()
      .single();

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      status: 201,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.put('/comments/:commentId', authenticate, async (request) => {
  try {
    const { commentId } = request.params;
    const body = await request.json();
    const { content } = body;

    const schema = z.object({
      content: z.string().min(1)
    });

    schema.parse({ content });

    // Check ownership
    const { data: comment, error: fetchError } = await supabase
      .from('comments')
      .select('author_id')
      .eq('id', commentId)
      .single();

    if (fetchError || comment.author_id !== request.user.id) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const { data, error } = await supabase
      .from('comments')
      .update({ content })
      .eq('id', commentId)
      .select()
      .single();

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.delete('/comments/:commentId', authenticate, async (request) => {
  try {
    const { commentId } = request.params;

    // Check ownership
    const { data: comment, error: fetchError } = await supabase
      .from('comments')
      .select('author_id')
      .eq('id', commentId)
      .single();

    if (fetchError || comment.author_id !== request.user.id) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const { error } = await supabase
      .from('comments')
      .delete()
      .eq('id', commentId);

    if (error) throw error;

    return new Response(null, {
      status: 204,
      headers: corsHeaders
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

// Upvotes endpoints
router.post('/upvotes', authenticate, async (request) => {
  try {
    const body = await request.json();
    const { targetId, targetType } = body;

    const schema = z.object({
      targetId: z.string().uuid(),
      targetType: z.enum(['post', 'comment'])
    });

    schema.parse({ targetId, targetType });

    const { data, error } = await supabase
      .from('upvotes')
      .insert({
        user_id: request.user.id,
        target_id: targetId,
        target_type: targetType
      })
      .select()
      .single();

    if (error) throw error;

    // Update upvote count
    const table = targetType === 'post' ? 'posts' : 'comments';
    await supabase
      .from(table)
      .update({ upvote_count: supabase.raw('upvote_count + 1') })
      .eq('id', targetId);

    return new Response(JSON.stringify(data), {
      status: 201,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.delete('/upvotes', authenticate, async (request) => {
  try {
    const url = new URL(request.url);
    const targetId = url.searchParams.get('targetId');
    const targetType = url.searchParams.get('targetType');

    const schema = z.object({
      targetId: z.string().uuid(),
      targetType: z.enum(['post', 'comment'])
    });

    schema.parse({ targetId, targetType });

    const { error } = await supabase
      .from('upvotes')
      .delete()
      .eq('user_id', request.user.id)
      .eq('target_id', targetId)
      .eq('target_type', targetType);

    if (error) throw error;

    // Update upvote count
    const table = targetType === 'post' ? 'posts' : 'comments';
    await supabase
      .from(table)
      .update({ upvote_count: supabase.raw('upvote_count - 1') })
      .eq('id', targetId);

    return new Response(null, {
      status: 204,
      headers: corsHeaders
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

// Search endpoint
router.get('/search', async (request) => {
  try {
    const url = new URL(request.url);
    const query = url.searchParams.get('query');
    const type = url.searchParams.get('type') || 'all';
    const limit = parseInt(url.searchParams.get('limit')) || 20;

    if (!query) {
      return new Response(JSON.stringify({ error: 'Query parameter is required' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const results = { artists: [], tracks: [] };

    // Use MeiliSearch for full-text search
    try {
      if (type === 'all' || type === 'artists') {
        const artistsResponse = await fetch(`${MEILISEARCH_HOST}/indexes/artists/search`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${MEILISEARCH_API_KEY}`
          },
          body: JSON.stringify({
            q: query,
            limit
          })
        });
        const artistsData = await artistsResponse.json();
        results.artists = artistsData.hits || [];
      }

      if (type === 'all' || type === 'tracks') {
        const tracksResponse = await fetch(`${MEILISEARCH_HOST}/indexes/tracks/search`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${MEILISEARCH_API_KEY}`
          },
          body: JSON.stringify({
            q: query,
            limit
          })
        });
        const tracksData = await tracksResponse.json();
        results.tracks = tracksData.hits || [];
      }
    } catch (meiliError) {
      console.log('MeiliSearch failed, falling back to Supabase:', meiliError);
      // Fallback to Supabase
      if (type === 'all' || type === 'artists') {
        const { data: artists } = await supabase
          .from('artists')
          .select('*')
          .ilike('name', `%${query}%`)
          .limit(limit);

        results.artists = artists || [];
      }

      if (type === 'all' || type === 'tracks') {
        const { data: tracks } = await supabase
          .from('tracks')
          .select(`
            *,
            artists (name)
          `)
          .ilike('title', `%${query}%`)
          .limit(limit);

        results.tracks = tracks || [];
      }
    }

    return new Response(JSON.stringify(results), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

// Playlists endpoints
router.get('/playlists', authenticate, async (request) => {
  try {
    const url = new URL(request.url);
    const limit = parseInt(url.searchParams.get('limit')) || 20;
    const offset = parseInt(url.searchParams.get('offset')) || 0;

    const { data, error } = await supabase
      .from('playlists')
      .select('*')
      .eq('user_id', request.user.id)
      .range(offset, offset + limit - 1);

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.post('/playlists', authenticate, async (request) => {
  try {
    const body = await request.json();
    const { name, description } = body;

    const schema = z.object({
      name: z.string().min(1).max(255),
      description: z.string().optional()
    });

    schema.parse({ name, description });

    const { data, error } = await supabase
      .from('playlists')
      .insert({
        name,
        description,
        user_id: request.user.id
      })
      .select()
      .single();

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      status: 201,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.get('/playlists/:playlistId', authenticate, async (request) => {
  try {
    const { playlistId } = request.params;

    const { data, error } = await supabase
      .from('playlists')
      .select(`
        *,
        playlist_tracks!playlists_id_fkey (
          *,
          tracks (
            *,
            artists (name)
          )
        )
      `)
      .eq('id', playlistId)
      .eq('user_id', request.user.id)
      .single();

    if (error) throw error;

    // Sort tracks by position
    if (data && data.playlist_tracks) {
      data.playlist_tracks.sort((a, b) => a.position - b.position);
    }

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.put('/playlists/:playlistId', authenticate, async (request) => {
  try {
    const { playlistId } = request.params;
    const body = await request.json();
    const { name, description } = body;

    const schema = z.object({
      name: z.string().min(1).max(255).optional(),
      description: z.string().optional()
    });

    const validated = schema.parse({ name, description });

    // Check ownership
    const { data: playlist, error: fetchError } = await supabase
      .from('playlists')
      .select('user_id')
      .eq('id', playlistId)
      .single();

    if (fetchError || playlist.user_id !== request.user.id) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const { data, error } = await supabase
      .from('playlists')
      .update(validated)
      .eq('id', playlistId)
      .select()
      .single();

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.delete('/playlists/:playlistId', authenticate, async (request) => {
  try {
    const { playlistId } = request.params;

    // Check ownership
    const { data: playlist, error: fetchError } = await supabase
      .from('playlists')
      .select('user_id')
      .eq('id', playlistId)
      .single();

    if (fetchError || playlist.user_id !== request.user.id) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const { error } = await supabase
      .from('playlists')
      .delete()
      .eq('id', playlistId);

    if (error) throw error;

    return new Response(null, {
      status: 204,
      headers: corsHeaders
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

// Events endpoints
router.get('/events', async (request) => {
  try {
    const url = new URL(request.url);
    const type = url.searchParams.get('type') || 'all';
    const limit = parseInt(url.searchParams.get('limit')) || 20;
    const offset = parseInt(url.searchParams.get('offset')) || 0;

    let query = supabase
      .from('events')
      .select('*')
      .range(offset, offset + limit - 1);

    if (type !== 'all') {
      query = query.eq('type', type);
    }

    const { data, error } = await query;

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.post('/events', authenticate, async (request) => {
  try {
    const body = await request.json();
    const { title, description, type, start_time, end_time } = body;

    const schema = z.object({
      title: z.string().min(1).max(255),
      description: z.string().optional(),
      type: z.enum(['freestyle', 'beef']),
      start_time: z.string().datetime().optional(),
      end_time: z.string().datetime().optional()
    });

    schema.parse({ title, description, type, start_time, end_time });

    const { data, error } = await supabase
      .from('events')
      .insert({
        title,
        description,
        type,
        creator_id: request.user.id,
        start_time,
        end_time
      })
      .select()
      .single();

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      status: 201,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.get('/events/:eventId', async (request) => {
  try {
    const { eventId } = request.params;

    const { data, error } = await supabase
      .from('events')
      .select(`
        *,
        user_profiles!events_creator_id_fkey (username),
        event_participants (
          user_profiles (username)
        ),
        event_votes (
          voter: user_profiles!event_votes_voter_id_fkey (username),
          participant: user_profiles!event_votes_participant_id_fkey (username)
        )
      `)
      .eq('id', eventId)
      .single();

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.post('/events/:eventId/join', authenticate, async (request) => {
  try {
    const { eventId } = request.params;

    const { data, error } = await supabase
      .from('event_participants')
      .insert({
        event_id: eventId,
        user_id: request.user.id
      })
      .select()
      .single();

    if (error) throw error;

    return new Response(JSON.stringify({ message: 'Joined event' }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.post('/events/:eventId/vote', authenticate, async (request) => {
  try {
    const { eventId } = request.params;
    const body = await request.json();
    const { participantId } = body;

    const schema = z.object({
      participantId: z.string().uuid()
    });

    schema.parse({ participantId });

    const { data, error } = await supabase
      .from('event_votes')
      .insert({
        event_id: eventId,
        voter_id: request.user.id,
        participant_id: participantId
      })
      .select()
      .single();

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      status: 201,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

// Lyrics endpoints
router.get('/lyrics', authenticate, async (request) => {
  try {
    const url = new URL(request.url);
    const limit = parseInt(url.searchParams.get('limit')) || 20;
    const offset = parseInt(url.searchParams.get('offset')) || 0;

    const { data, error } = await supabase
      .from('lyrics_notepad')
      .select('*')
      .eq('user_id', request.user.id)
      .range(offset, offset + limit - 1)
      .order('updated_at', { ascending: false });

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.post('/lyrics', authenticate, async (request) => {
  try {
    const body = await request.json();
    const { title, content } = body;

    const schema = z.object({
      title: z.string().min(1).max(255),
      content: z.string().min(1)
    });

    schema.parse({ title, content });

    const { data, error } = await supabase
      .from('lyrics_notepad')
      .insert({
        title,
        content,
        user_id: request.user.id
      })
      .select()
      .single();

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      status: 201,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.put('/lyrics/:lyricId', authenticate, async (request) => {
  try {
    const { lyricId } = request.params;
    const body = await request.json();
    const { title, content } = body;

    const schema = z.object({
      title: z.string().min(1).max(255).optional(),
      content: z.string().min(1).optional()
    });

    const validated = schema.parse({ title, content });

    // Check ownership
    const { data: lyric, error: fetchError } = await supabase
      .from('lyrics_notepad')
      .select('user_id')
      .eq('id', lyricId)
      .single();

    if (fetchError || lyric.user_id !== request.user.id) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const { data, error } = await supabase
      .from('lyrics_notepad')
      .update({ ...validated, updated_at: new Date().toISOString() })
      .eq('id', lyricId)
      .select()
      .single();

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.delete('/lyrics/:lyricId', authenticate, async (request) => {
  try {
    const { lyricId } = request.params;

    // Check ownership
    const { data: lyric, error: fetchError } = await supabase
      .from('lyrics_notepad')
      .select('user_id')
      .eq('id', lyricId)
      .single();

    if (fetchError || lyric.user_id !== request.user.id) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const { error } = await supabase
      .from('lyrics_notepad')
      .delete()
      .eq('id', lyricId);

    if (error) throw error;

    return new Response(null, {
      status: 204,
      headers: corsHeaders
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

// Vocals endpoints
router.post('/vocals', authenticate, async (request) => {
  try {
    const body = await request.json();
    const { title, file_url, event_id } = body;

    const schema = z.object({
      title: z.string().min(1).max(255),
      file_url: z.string().url(),
      event_id: z.string().uuid()
    });

    schema.parse({ title, file_url, event_id });

    const { data, error } = await supabase
      .from('vocals')
      .insert({
        title,
        file_url,
        uploader_id: request.user.id,
        event_id
      })
      .select()
      .single();

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      status: 201,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.get('/vocals/:vocalId', async (request) => {
  try {
    const { vocalId } = request.params;

    const { data, error } = await supabase
      .from('vocals')
      .select(`
        *,
        user_profiles!vocals_uploader_id_fkey (username),
        events (title)
      `)
      .eq('id', vocalId)
      .single();

    if (error) throw error;

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

router.delete('/vocals/:vocalId', authenticate, async (request) => {
  try {
    const { vocalId } = request.params;

    // Check ownership
    const { data: vocal, error: fetchError } = await supabase
      .from('vocals')
      .select('uploader_id')
      .eq('id', vocalId)
      .single();

    if (fetchError || vocal.uploader_id !== request.user.id) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const { error } = await supabase
      .from('vocals')
      .delete()
      .eq('id', vocalId);

    if (error) throw error;

    return new Response(null, {
      status: 204,
      headers: corsHeaders
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

// Handle 404
router.all('*', () => {
  return new Response(JSON.stringify({ error: 'Not Found' }), {
    status: 404,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' }
  });
});

// Main handler
export default {
  async fetch(request, env) {
    // Set environment variables
    globalThis.SUPABASE_URL = env.SUPABASE_URL;
    globalThis.SUPABASE_SERVICE_ROLE_KEY = env.SUPABASE_SERVICE_ROLE_KEY;

    // Initialize Supabase client
    supabase = createClient(
      SUPABASE_URL,
      SUPABASE_SERVICE_ROLE_KEY
    );

    return router.handle(request);
  }
};
