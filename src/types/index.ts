import { Document } from "mongoose";

// Common User Interface
export interface IUser extends Document {
  name: string;
  mobileNumber: string;
  password: string;
  role: "student" | "warden" | "staff";

  // Account Management
  isVerified: boolean;
  isActive: boolean;
  lastLogin?: Date;

  // Password Reset
  resetPasswordToken?: string;
  resetPasswordExpires?: Date;

  // OTP Authentication
  otpHash?: string;
  otpExpiresAt?: Date;

  // Refresh Token
refreshTokenHash?: string;
}

// Student Interface
export interface IStudent extends IUser {
  email: string;
  registrationNumber: string;
  branch: string;
  hostelBlock: string;
  roomNumber: string;
}

// Warden Interface
export interface IWarden extends IUser {
  email: string;
  assignedHostel: string;
}

// Staff Interface
export interface IStaff extends IUser {
  category: string;
}

// JWT Payload Interface
export interface IJWTPayload {
  userId: string;
  role: "student" | "warden" | "staff";
}

// Authentication Token Interface
export interface IAuthToken {
  accessToken: string;
  refreshToken: string;
}

// Token Verification Response
export interface ITokenVerification {
  valid: boolean;
  payload?: IJWTPayload;
  error?: string;
}