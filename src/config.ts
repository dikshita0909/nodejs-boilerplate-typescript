require("dotenv").config()
export const PORT = process.env.PORT || 8080;
export const MONGO_URL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/ts-one";
export const JWT_SECRET = "0k8wpAXPfyfLakQwvTRxigEug0CpvODmDJgL08Br";
export const JWT_TOKEN_EXPIRE_TIME = "4d";
export const SALT_ROUNDS = 10;