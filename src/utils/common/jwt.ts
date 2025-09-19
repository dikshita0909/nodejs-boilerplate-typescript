import jwt from "jsonwebtoken";
import { JWT_SECRET, JWT_TOKEN_EXPIRE_TIME } from "../../config";

export function getToken(user: any) {
  return jwt.sign(user, JWT_SECRET, {
    expiresIn: JWT_TOKEN_EXPIRE_TIME,
  });
}

export async function verify(token: string): Promise<any> {
  return jwt.verify(token, JWT_SECRET);
}

