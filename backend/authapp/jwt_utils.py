import jwt
import datetime

SECRET_KEY = "chennaisuperkingsmumbaiindians0745"

def generate_token(user_email):
    payload = {
        "email": user_email,
        "exp": datetime.datetime.utcnow() + datetime.timedelta(days=1)
    }

    token = jwt.encode(payload, SECRET_KEY, algorithm="HS256")

    return token