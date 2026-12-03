"""
One-time Spotify authorization for the top-tracks feed.

Prereqs: in the Spotify Developer Dashboard, add the redirect URI
http://127.0.0.1:8000/callback to the app, and have spotifyClient /
spotifySecret plus DATABASE_URL (Neon) in your environment or .env.

Run `python3 spotify_setup.py`, approve in the browser, and the refresh token
is saved to the api_tokens table (service "spotify"), where final.py reads it.
"""
import base64
import os
import secrets
import webbrowser
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import parse_qs, urlencode, urlparse

import requests
from dotenv import load_dotenv

load_dotenv(".env.local", override=False)
load_dotenv(".env", override=False)

CLIENT_ID = os.getenv("spotifyClient")
CLIENT_SECRET = os.getenv("spotifySecret")
# Spotify rejects "localhost"; it must be a loopback IP literal.
REDIRECT_URI = "http://127.0.0.1:8000/callback"
SCOPE = "user-top-read"
OAUTH_STATE = secrets.token_urlsafe(32)


def exchange_code_for_token(code):
    auth = base64.b64encode(f"{CLIENT_ID}:{CLIENT_SECRET}".encode()).decode()
    try:
        response = requests.post(
            "https://accounts.spotify.com/api/token",
            headers={"Authorization": f"Basic {auth}"},
            data={
                "grant_type": "authorization_code",
                "code": code,
                "redirect_uri": REDIRECT_URI,
            },
            timeout=20,
        )
        response.raise_for_status()
        tokens = response.json()
    except (requests.RequestException, ValueError) as exc:
        print(f"❌ Spotify token exchange failed: {exc}")
        return False

    refresh_token = tokens.get("refresh_token")
    if not refresh_token:
        print("❌ Spotify did not return a refresh token.")
        return False

    from token_manager import TokenManager
    if not TokenManager("spotify").save_tokens(
        {"refresh_token": refresh_token, "scope": tokens.get("scope")}
    ):
        print("❌ Could not save the token to the database.")
        print("   Store it as the SPOTIFY_REFRESH_TOKEN secret instead:")
        print(f"   {refresh_token}")
        return False

    print("✅ Spotify refresh token saved. final.py can now fetch top tracks.")
    return True


class OAuthHandler(BaseHTTPRequestHandler):
    def _respond(self, status, body):
        self.send_response(status)
        self.send_header("Content-type", "text/html")
        self.end_headers()
        self.wfile.write(body.encode("utf-8"))

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path != "/callback":
            self._respond(404, "Not Found")
            return
        params = parse_qs(parsed.query)
        if params.get("state", [None])[0] != OAUTH_STATE:
            self._respond(400, "<h1>Authorization Failed</h1><p>Invalid OAuth state.</p>")
        elif "code" in params and exchange_code_for_token(params["code"][0]):
            self.server.authorization_succeeded = True
            self._respond(200, "<h1>Authorization Successful!</h1><p>You can close this window.</p>")
        else:
            error = params.get("error", ["see terminal output"])[0]
            self._respond(400, f"<h1>Authorization Failed</h1><p>{error}</p>")


def main():
    print("--- Spotify OAuth Setup ---")
    if not CLIENT_ID or not CLIENT_SECRET:
        print("❌ spotifyClient and spotifySecret are required.")
        return 1

    auth_url = "https://accounts.spotify.com/authorize?" + urlencode({
        "response_type": "code",
        "client_id": CLIENT_ID,
        "redirect_uri": REDIRECT_URI,
        "scope": SCOPE,
        "state": OAUTH_STATE,
        "show_dialog": "true",
    })
    print(f"\n1. Opening browser to: {auth_url}")
    webbrowser.open(auth_url)

    print(f"\n2. Waiting for callback on {REDIRECT_URI} ...")
    httpd = HTTPServer(("127.0.0.1", 8000), OAuthHandler)
    httpd.authorization_succeeded = False
    httpd.handle_request()
    return 0 if httpd.authorization_succeeded else 1


if __name__ == "__main__":
    raise SystemExit(main())
