import os
import requests
import base64
from typing import List, Dict, Optional, Tuple

# from dotenv import load_dotenv
# load_dotenv()

# --- Spotify & Google Images (Cover Art) ---

def get_spotify_bearer() -> Optional[str]:
    """
    Obtain a Spotify API Bearer token.
    """
    client_id = os.getenv('spotifyClient')
    client_secret = os.getenv('spotifySecret')
    
    if not client_id or not client_secret:
        print("Error: Spotify credentials not found in environment variables.")
        return None

    auth_string = f"{client_id}:{client_secret}"
    auth_base64 = base64.b64encode(auth_string.encode()).decode()
    auth_url = 'https://accounts.spotify.com/api/token'
    headers = {
        'Authorization': f'Basic {auth_base64}'
    }
    data = {
        'grant_type': 'client_credentials'
    }
    
    try:
        response = requests.post(auth_url, headers=headers, data=data)
        if response.status_code == 200:
            token_info = response.json()
            return token_info['access_token']
        else:
            print(f"Failed to get Spotify token: {response.status_code}, {response.text}")
            return None
    except Exception as e:
        print(f"Error getting Spotify token: {e}")
        return None


def get_spotify_cover(song: List[str], bearer: str) -> Optional[str]:
    """
    Search for a song cover on Spotify.
    Args:
        song: List containing [song_name, artist_name]
        bearer: Spotify access token
    """
    if not bearer:
        return None
        
    url = f"https://api.spotify.com/v1/search?q=track:{song[0]}%20artist:{song[1]}&type=track"
    headers = {
        'Authorization': f'Bearer {bearer}'
    }
    
    try:
        response = requests.get(url, headers=headers)
        if response.status_code == 200:
            data = response.json()
            if data['tracks']['items']:
                images = data['tracks']['items'][0]['album']['images']
                # Try to get the second image (medium size), fall back to first
                if len(images) > 1:
                    return images[1]['url']
                elif len(images) > 0:
                    return images[0]['url']
            print(f"No Spotify results found for: {song[0]} by {song[1]}")
            return None
        else:
            print(f"Failed to get Spotify cover: {response.status_code}, {response.text}")
            return None
    except Exception as e:
        print(f"Error searching Spotify: {e}")
        return None


def get_serapi_image(song: List[str]) -> Optional[str]:
    """
    Fallback to Google Images via SerpApi if Spotify fails.
    """
    api_key = os.getenv('google_key')
    if not api_key:
        print("Error: Google/SerpApi key not found.")
        return None

    params = {
        "engine": "google_images",
        "ijn": "0",
        "api_key": api_key,
        "q": f"{song[0]} {song[1]} Album Cover"
    }
    
    try:
        req = requests.get('https://serpapi.com/search.json', params=params)
        data = req.json()
        
        if 'images_results' not in data:
            return None
            
        image_results = data['images_results']

        # Prefer Spotify source
        for image in image_results:
            if image.get('source') == 'Spotify':
                return image['original']
        
        # Fallback to first result
        if image_results:
            return image_results[0]['original']
        
        return None
    except Exception as e:
        print(f"Error searching SerpApi: {e}")
        return None


def get_cover_image(song: List[str], bearer: Optional[str]) -> Optional[str]:
    """
    Get cover image for a song, trying Spotify first then Google Images.
    """
    image = get_spotify_cover(song, bearer) if bearer else None
    
    if image:
        print(f"Found Spotify cover for {song[0]}")
    else:
        print(f"No Spotify image found for {song[0]} by {song[1]}, trying Google...")
        image = get_serapi_image(song)
        
    return image


# --- GitHub ---

def get_github_repos() -> List[Tuple[str, str, str]]:
    """
    Fetch GitHub repositories for user 'Ashwin-Iyer1' and add manual entries.
    Returns a list of tuples: (name, description, html_url)
    """
    url = 'https://api.github.com/users/Ashwin-Iyer1/repos?per_page=100'
    
    # Manual entries
    manual_repos = [
        {"name": "Cookle", "description": "Food guessing game similar to Wordle", "html_url": "https://s-pat6.github.io/cookle/"},
        {"name": "HerImpact", "description": "The HerImpact project website", "html_url": "https://herimpactproject.org/"},
        {"name": "Stridez", "description": "A Strava clone made with NextJS and MySQL for CS3200", "html_url": "https://github.com/RoboticReaper/CS3200-Strava-Project"},
        {"name": "Tactus", "description": "The website for Tactus Music", "html_url": "https://tactusmusic.com/"},
        {
            "name": "Fridge Flow",
            "description": "App that allows fridge sharing among roommates, cost-splitting, receipt parsing, and grocery list management",
            "html_url": "https://github.com/nickym11111/forge_fall_25_project"
        }
    ]
    
    repo_list = []
    
    try:
        response = requests.get(url)
        if response.status_code == 200:
            data = response.json()
            # Add manual repos to the list
            data.extend(manual_repos)
            
            for repo in data:
                name = repo.get('name')
                description = repo.get('description')
                html_url = repo.get('html_url')
                repo_list.append((name, description, html_url))
        else:
            print(f"Failed to fetch GitHub repos: {response.status_code}")
            
    except Exception as e:
        print(f"Error fetching GitHub repos: {e}")
        
    return repo_list


# --- Spotify top tracks ---

SPOTIFY_TOKEN_URL = 'https://accounts.spotify.com/api/token'
SPOTIFY_TOP_TRACKS_URL = 'https://api.spotify.com/v1/me/top/tracks'
SPOTIFY_TOKEN_SERVICE = 'spotify'


def _spotify_token_manager():
    # Imported lazily so this module stays importable without a database driver.
    from token_manager import TokenManager
    return TokenManager(SPOTIFY_TOKEN_SERVICE)


def get_spotify_user_token() -> str:
    """
    Exchange the stored Spotify refresh token (scope user-top-read) for a
    fresh access token. The refresh token comes from the api_tokens table
    (written by spotify_setup.py), falling back to SPOTIFY_REFRESH_TOKEN.
    If Spotify rotates the refresh token, the new one is saved to the DB.

    Raises RuntimeError when credentials are missing or the refresh fails.
    """
    client_id = os.getenv('spotifyClient')
    client_secret = os.getenv('spotifySecret')
    if not client_id or not client_secret:
        raise RuntimeError("Spotify credentials not found (expected spotifyClient/spotifySecret).")

    manager = None
    stored = {}
    try:
        manager = _spotify_token_manager()
        stored = manager.load_tokens() or {}
    except Exception as e:
        print(f"Could not load Spotify tokens from the database: {e}")

    refresh_token = stored.get('refresh_token') or os.getenv('SPOTIFY_REFRESH_TOKEN')
    if not refresh_token:
        raise RuntimeError(
            "No Spotify refresh token. Run `python3 spotify_setup.py` once "
            "or set SPOTIFY_REFRESH_TOKEN."
        )

    auth = base64.b64encode(f"{client_id}:{client_secret}".encode()).decode()
    try:
        response = requests.post(
            SPOTIFY_TOKEN_URL,
            headers={'Authorization': f'Basic {auth}'},
            data={'grant_type': 'refresh_token', 'refresh_token': refresh_token},
            timeout=20,
        )
        token_data = response.json()
    except (requests.RequestException, ValueError) as e:
        raise RuntimeError(f"Unable to refresh Spotify token: {e}") from e

    if response.status_code != 200 or 'access_token' not in token_data:
        raise RuntimeError(
            f"Spotify token refresh failed ({response.status_code}): "
            f"{token_data.get('error_description') or token_data.get('error')}"
        )

    new_refresh = token_data.get('refresh_token')
    if new_refresh and new_refresh != refresh_token and manager is not None:
        manager.save_tokens({**stored, 'refresh_token': new_refresh})

    return token_data['access_token']


def get_spotify_top_tracks(num_songs: int = 10, time_range: str = 'short_term',
                           bearer: Optional[str] = None) -> List[List[Optional[str]]]:
    """
    Fetch the authorized user's top tracks from Spotify.
    time_range: short_term (~4 weeks), medium_term (~6 months), long_term (~1 year).
    Returns a list of [song_name, artist_names, cover_url_or_None].

    Raises RuntimeError on API errors or an empty result, so the scheduled
    workflow fails loudly instead of silently leaving stale songs.
    """
    bearer = bearer or get_spotify_user_token()
    try:
        response = requests.get(
            SPOTIFY_TOP_TRACKS_URL,
            headers={'Authorization': f'Bearer {bearer}'},
            params={'time_range': time_range, 'limit': num_songs},
            timeout=20,
        )
        data = response.json()
    except (requests.RequestException, ValueError) as e:
        raise RuntimeError(f"Unable to fetch Spotify top tracks: {e}") from e

    if response.status_code != 200:
        message = (data.get('error') or {}).get('message') if isinstance(data, dict) else None
        raise RuntimeError(f"Spotify API error {response.status_code}: {message or 'Unknown error'}")

    songs_list = []
    for track in data.get('items', [])[:num_songs]:
        name = track.get('name')
        artists = ', '.join(a['name'] for a in track.get('artists', []) if a.get('name'))
        if not name or not artists:
            continue
        images = (track.get('album') or {}).get('images') or []
        # Prefer the medium (~300px) image, fall back to the first.
        cover = images[1]['url'] if len(images) > 1 else (images[0]['url'] if images else None)
        print(f"{name} by {artists}")
        songs_list.append([name, artists, cover])

    if not songs_list:
        raise RuntimeError(f"Spotify returned no top tracks for time_range={time_range}.")

    return songs_list


# --- WakaTime ---

def get_wakatime_stats() -> Optional[Dict]:
    """
    Fetch WakaTime stats for the current user.
    """
    bearer = os.getenv("wakaBearer")
    if not bearer:
        print("Error: WakaTime bearer token not found.")
        return None
        
    url = "https://wakatime.com/api/v1/users/current/all_time_since_today"
    headers = {
        "Authorization": f"Bearer {bearer}"
    }
    
    try:
        response = requests.get(url, headers=headers)
        if response.status_code == 200:
            return response.json()
        else:
            print(f"Failed to fetch WakaTime stats: {response.status_code}")
            return None
    except Exception as e:
        print(f"Error fetching WakaTime stats: {e}")
        return None
