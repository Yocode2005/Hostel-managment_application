// import jwt from "jsonwebtoken";
// import bcrypt from "bcryptjs";
// import type { IJWTPayload } from "@/types";


// // Generate JWT Token
// export function generateToken(payload: IJWTPayload): string {
//   const secret = process.env.JWT_SECRET;

//   if (!secret) {
//     throw new Error("JWT_SECRET is not defined in the environment variables.");
//   }

//   return jwt.sign(payload, secret, {
//     expiresIn: "7d",
//   });
// }

// //Verify JWT Token
// export function verifyToken(token: string): IJWTPayload | null {
//   const secret = process.env.JWT_SECRET;

//   if (!secret) {
//     throw new Error("JWT_SECRET is not defined in the environment variables.");
//   }
//   try {
//     const decoded = jwt.verify(token, secret);

//     if (
//       typeof decoded === "string" ||
//       typeof decoded.userId !== "string" ||
//       !["student", "warden", "staff"].includes(decoded.role as string)
//     ) {
//       return null;
//     }

//     return {
//       userId: decoded.userId,
//       role: decoded.role as IJWTPayload["role"],
//     };
//   } catch {
//     return null;
//   }
// }

// //Hash Password
// export async function hashPassword(password: string): Promise<string> {
//   const salt = await bcrypt.genSalt(12);

//   return await bcrypt.hash(password, salt);
// }

// //Compare Password
// export async function comparePassword(
//   password: string,
//   hashedPassword: string
// ): Promise<boolean> {
//   return await bcrypt.compare(password, hashedPassword);
// }

// //Check User Role
// export function hasRole(
//   user: IJWTPayload,
//   allowedRoles: IJWTPayload["role"][]
// ): boolean {
//   return allowedRoles.includes(user.role);
// }


// //Check Student
// export function isStudent(user: IJWTPayload): boolean {
//   return user.role === "student";
// }

// //Check Warden
// export function isWarden(user: IJWTPayload): boolean {
//   return user.role === "warden";
// }

// //Check Staff

// export function isStaff(user: IJWTPayload): boolean {
//   return user.role === "staff";
// }

import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import type { IJWTPayload } from "@/types";

// ======================================
// ACCESS TOKEN
// ======================================

export function generateAccessToken(payload: IJWTPayload): string {
  const secret = process.env.JWT_ACCESS_SECRET;

  if (!secret) {
    throw new Error("JWT_ACCESS_SECRET is not defined.");
  }

  return jwt.sign(payload, secret, {
    expiresIn: "15m",
  });
}

// ======================================
// REFRESH TOKEN
// ======================================

export function generateRefreshToken(payload: IJWTPayload): string {
  const secret = process.env.JWT_REFRESH_SECRET;

  if (!secret) {
    throw new Error("JWT_REFRESH_SECRET is not defined.");
  }

  return jwt.sign(payload, secret, {
    expiresIn: "7d",
  });
}

// ======================================
// VERIFY ACCESS TOKEN
// ======================================

export function verifyAccessToken(
  token: string
): IJWTPayload | null {
  const secret = process.env.JWT_ACCESS_SECRET;

  if (!secret) {
    throw new Error("JWT_ACCESS_SECRET is not defined.");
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

// ======================================
// VERIFY REFRESH TOKEN
// ======================================

export function verifyRefreshToken(
  token: string
): IJWTPayload | null {
  const secret = process.env.JWT_REFRESH_SECRET;

  if (!secret) {
    throw new Error("JWT_REFRESH_SECRET is not defined.");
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

// ======================================
// PASSWORD HASHING
// ======================================

export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(12);

  return await bcrypt.hash(password, salt);
}

// ======================================
// PASSWORD COMPARISON
// ======================================

export async function comparePassword(
  password: string,
  hashedPassword: string
): Promise<boolean> {
  return await bcrypt.compare(password, hashedPassword);
}


// ======================================
// ROLE CHECKING
// ======================================

export function hasRole(
  user: IJWTPayload,
  allowedRoles: IJWTPayload["role"][]
): boolean {
  return allowedRoles.includes(user.role);
}

export function isStudent(user: IJWTPayload): boolean {
  return user.role === "student";
}

export function isWarden(user: IJWTPayload): boolean {
  return user.role === "warden";
}

export function isStaff(user: IJWTPayload): boolean {
  return user.role === "staff";
}

// Hash Refresh Token
export function hashRefreshToken(token: string): string {
  return crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");
}