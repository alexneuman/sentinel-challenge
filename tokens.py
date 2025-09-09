
_auth_tokens = None

def get_x_auth_token(challenge_value):
    global _auth_tokens
    if _auth_tokens is None:
        with open('prefetched_auth_tokens.txt', 'r') as f:
            _auth_tokens = f.read().splitlines()

    return _auth_tokens[challenge_value]