from rest_framework.decorators import api_view
from rest_framework.response import Response
from .mongodb import users_collection
from .jwt_utils import generate_token
import bcrypt

@api_view(['POST'])
def signup(request):

    data = request.data

    name = data.get("name")
    email = data.get("email")
    password = data.get("password")

    existing_user = users_collection.find_one({"email": email})

    if existing_user:
        return Response({
            "error": "User already exists"
        }, status=400)

    hashed_password = bcrypt.hashpw(
        password.encode('utf-8'),
        bcrypt.gensalt()
    )

    users_collection.insert_one({
        "name": name,
        "email": email,
        "password": hashed_password
    })

    token = generate_token(email)

    return Response({
        "message": "Signup successful",
        "token": token
    })


@api_view(['POST'])
def login(request):

    data = request.data

    email = data.get("email")
    password = data.get("password")

    user = users_collection.find_one({
        "email": email
    })

    if not user:
        return Response({
            "error": "Invalid email"
        }, status=400)

    if not bcrypt.checkpw(
        password.encode('utf-8'),
        user["password"]
    ):
        return Response({
            "error": "Invalid password"
        }, status=400)

    token = generate_token(email)

    return Response({
        "message": "Login successful",
        "token": token,
        "user": {
            "name": user["name"],
            "email": user["email"]
        }
    })