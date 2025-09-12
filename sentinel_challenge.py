

from time import sleep

import requests
from requests.exceptions import HTTPError

from tokens import get_x_auth_token

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:135.0) Gecko/20100101 Firefox/135.0',
    'Accept': '*/*',
    'Accept-Language': 'en-US,en;q=0.5',
    'Referer': 'https://sentinel-challenge.com/',
    'Connection': 'keep-alive',
    'Sec-Fetch-Dest': 'empty',
    'Sec-Fetch-Mode': 'cors',
    'Sec-Fetch-Site': 'same-origin',
    'Priority': 'u=4',
}

def get_challenge_params():
    _headers = headers.copy()
    response = requests.get('https://sentinel-challenge.com/challenge', headers=_headers)
    response.raise_for_status()
    return response.json()

def get_secret_data(challenge_id, x_auth_token):
    _headers = headers.copy()
    _headers.update( {
    'X-Challenge-Id': challenge_id,
    'X-Auth-Token': x_auth_token,
})
    response = requests.get('https://sentinel-challenge.com/data', headers=_headers)
    response.raise_for_status()
    return response.json()

def run():
    for _ in range(10):
        try:
            challenge_params = get_challenge_params()
            x_auth_token = get_x_auth_token(int(challenge_params['challenge_value']))
            challenge_id = challenge_params['challenge_id']
            # prevent rate limiting
            sleep(5)
            challenge_data = get_secret_data(challenge_id, x_auth_token)
            return challenge_data
        except HTTPError as e:
            if e.response.status_code == 429 or e.response.status_code == 401:
                print('Rate limited. Retrying...')
                sleep(30)
                continue
            raise e 

    raise Exception('Failed to get secret data...')

if __name__ == '__main__':
    data = run()
    print(data)
