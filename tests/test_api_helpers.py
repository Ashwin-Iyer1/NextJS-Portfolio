import os
import unittest
from unittest.mock import Mock, patch

import api_helpers
from api_helpers import get_spotify_top_tracks, get_spotify_user_token

CREDS = {'spotifyClient': 'id', 'spotifySecret': 'secret'}


def _response(status, payload):
    response = Mock(status_code=status)
    response.json.return_value = payload
    return response


class SpotifyTopTracksTests(unittest.TestCase):
    @patch('api_helpers.requests.get')
    def test_parses_top_tracks_with_covers(self, mock_get):
        mock_get.return_value = _response(200, {
            'items': [
                {
                    'name': 'Track One',
                    'artists': [{'name': 'A'}, {'name': 'B'}],
                    'album': {'images': [{'url': 'big'}, {'url': 'medium'}]},
                },
                {'name': 'Track Two', 'artists': [{'name': 'C'}], 'album': {'images': []}},
            ]
        })

        songs = get_spotify_top_tracks(2, bearer='tok')

        self.assertEqual(songs, [['Track One', 'A, B', 'medium'], ['Track Two', 'C', None]])
        _, kwargs = mock_get.call_args
        self.assertEqual(kwargs['params'], {'time_range': 'short_term', 'limit': 2})
        self.assertEqual(kwargs['headers']['Authorization'], 'Bearer tok')

    @patch('api_helpers.requests.get')
    def test_raises_on_api_error(self, mock_get):
        mock_get.return_value = _response(403, {'error': {'status': 403, 'message': 'Insufficient client scope'}})
        with self.assertRaisesRegex(RuntimeError, 'Spotify API error 403: Insufficient client scope'):
            get_spotify_top_tracks(bearer='tok')

    @patch('api_helpers.requests.get')
    def test_raises_on_empty_result(self, mock_get):
        mock_get.return_value = _response(200, {'items': []})
        with self.assertRaisesRegex(RuntimeError, 'no top tracks'):
            get_spotify_top_tracks(bearer='tok')


class SpotifyUserTokenTests(unittest.TestCase):
    @patch.dict(os.environ, {**CREDS, 'SPOTIFY_REFRESH_TOKEN': 'env-refresh'}, clear=True)
    @patch('api_helpers._spotify_token_manager', side_effect=Exception('no db'))
    @patch('api_helpers.requests.post')
    def test_falls_back_to_env_refresh_token(self, mock_post, _):
        mock_post.return_value = _response(200, {'access_token': 'fresh'})

        self.assertEqual(get_spotify_user_token(), 'fresh')
        data = mock_post.call_args.kwargs['data']
        self.assertEqual(data, {'grant_type': 'refresh_token', 'refresh_token': 'env-refresh'})

    @patch.dict(os.environ, CREDS, clear=True)
    @patch('api_helpers.requests.post')
    def test_persists_rotated_refresh_token(self, mock_post):
        manager = Mock()
        manager.load_tokens.return_value = {'refresh_token': 'old'}
        mock_post.return_value = _response(200, {'access_token': 'fresh', 'refresh_token': 'new'})

        with patch.object(api_helpers, '_spotify_token_manager', return_value=manager):
            self.assertEqual(get_spotify_user_token(), 'fresh')

        manager.save_tokens.assert_called_once_with({'refresh_token': 'new'})

    @patch.dict(os.environ, CREDS, clear=True)
    @patch('api_helpers.requests.post')
    def test_raises_when_refresh_rejected(self, mock_post):
        mock_post.return_value = _response(400, {'error': 'invalid_grant', 'error_description': 'Refresh token revoked'})
        manager = Mock()
        manager.load_tokens.return_value = {'refresh_token': 'old'}
        with patch.object(api_helpers, '_spotify_token_manager', return_value=manager):
            with self.assertRaisesRegex(RuntimeError, 'Refresh token revoked'):
                get_spotify_user_token()

    @patch.dict(os.environ, CREDS, clear=True)
    def test_raises_without_refresh_token(self):
        manager = Mock()
        manager.load_tokens.return_value = {}
        with patch.object(api_helpers, '_spotify_token_manager', return_value=manager):
            with self.assertRaisesRegex(RuntimeError, 'spotify_setup.py'):
                get_spotify_user_token()

    @patch.dict(os.environ, {}, clear=True)
    def test_raises_without_client_credentials(self):
        with self.assertRaisesRegex(RuntimeError, 'spotifyClient'):
            get_spotify_user_token()


if __name__ == '__main__':
    unittest.main()
