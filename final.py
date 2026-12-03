from api_helpers import (
    get_github_repos,
    get_spotify_top_tracks,
    get_serapi_image,
)
from portfolio_operations import update_songs, update_repos

def main():
    print("--- Starting Portfolio Update ---")

    # 1. Update GitHub Repos
    print("\nUpdating GitHub Repos...")
    repos = get_github_repos()
    if repos:
        update_repos(repos)
    else:
        print("No repos found or error occurred.")

    # 2. Update Top Songs (Spotify returns album art with each track)
    print("\nUpdating Top Songs...")
    songs = get_spotify_top_tracks(10)

    for song in songs:
        # song is [name, artist, cover_url]
        if not song[2]:
            print(f"No Spotify cover for {song[0]}, trying Google...")
            song[2] = get_serapi_image(song)

    if not update_songs(songs):
        raise RuntimeError("Failed to update the Songs table.")

    print("\n--- Update Complete ---")

if __name__ == "__main__":
    main()
