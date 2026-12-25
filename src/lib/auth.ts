import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import type { IJWTPayload } from "@/types";


// Generate JWT Token
export function generateToken(payload: IJWTPayload): string {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not defined");
  }

  return jwt.sign(payload, secret, {
    expiresIn: "7d",
  });
}

//Verify JWT Token


export function verifyToken(token: string): IJWTPayload | null {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not defined");
  }

  try {
    const decoded = jwt.verify(token, secret);

    if (
      typeof decoded === "string" ||
      typeof decoded.userId !== "string" ||
      !["student", "warden", "staff"].includes(decoded.role as string)
    ) {
      return null;
    }

    return {
      userId: decoded.userId,
      role: decoded.role as IJWTPayload["role"],
    };
  } catch {
    return null;
  }
}

//Hash Password

export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(12);

  return await bcrypt.hash(password, salt);
}

//Compare Password
export async function comparePassword(
  password: string,
  hashedPassword: string
): Promise<boolean> {
  return await bcrypt.compare(password, hashedPassword);
}


//Check User Role

export function hasRole(
  user: IJWTPayload,
  allowedRoles: IJWTPayload["role"][]
): boolean {
  return allowedRoles.includes(user.role);
}


//Check Student

export function isStudent(user: IJWTPayload): boolean {
  return user.role === "student";
}

// ==========================================
// 7. Check Warden
// ==========================================

export function isWarden(user: IJWTPayload): boolean {
  return user.role === "warden";
}

// ==========================================
// 8. Check Staff
// ==========================================

export function isStaff(user: IJWTPayload): boolean {
  return user.role === "staff";
}