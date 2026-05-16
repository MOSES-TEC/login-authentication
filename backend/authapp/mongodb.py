from pymongo import MongoClient

MONGO_URI = "mongodb+srv://loginUser:moses07meena@login-cluster.lict26x.mongodb.net/?appName=login-cluster"

client = MongoClient(MONGO_URI)

db = client["authdb"]

users_collection = db["users"]

