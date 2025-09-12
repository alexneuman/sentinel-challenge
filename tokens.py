
import execjs

with open("solverModified.js", "r") as f:
    js_code = f.read()
ctx = execjs.compile(js_code)

def get_x_auth_token(challenge_value):
    return ctx.call("solve", challenge_value)