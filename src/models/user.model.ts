import mongoose, { Schema } from "mongoose";

import { IUser, IStudent, IWarden, IStaff } from "@/types";

// Base User Schema
const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    mobileNumber: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false,
    },

    role: {
      type: String,
      enum: ["student", "warden", "staff"],
      required: true,
    },
    // Account Management
    isVerified: {
      type: Boolean,
      default: false,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    lastLogin: {
      type: Date,
      default: null,
    },

    // Password Reset
    resetPasswordToken: {
      type: String,
      select: false,
    },

    resetPasswordExpires: {
      type: Date,
      select: false,
    },

    // OTP Authentication
    otpHash: {
      type: String,
      select: false,
    },

    otpExpiresAt: {
      type: Date,
      select: false,
    },
    // Refresh Token
refreshTokenHash: {
  type: String,
  select: false,
},
  },
  {
    timestamps: true,
    discriminatorKey: "role",
  },
);

// Base User Model
export const UserModel =
  mongoose.models.User || mongoose.model<IUser>("User", UserSchema);

// Student Schema
const StudentSchema = new Schema<IStudent>({
  email: {
    type: String,
    required: true,
    lowercase: true,
    unique: true,
  },

  registrationNumber: {
    type: String,
    required: true,
    unique: true,
  },

  branch: {
    type: String,
    required: true,
  },

  hostelBlock: {
    type: String,
    required: true,
  },

  roomNumber: {
    type: String,
    required: true,
    unique: true,
  },
});

// Student Model
export const StudentModel = UserModel.discriminator<IStudent>(
  "Student",
  StudentSchema,
  "student",
);

// Warden Schema
const WardenSchema = new Schema<IWarden>({
  email: {
    type: String,
    required: true,
    lowercase: true,
    unique: true,
  },

  assignedHostel: {
    type: String,
    required: true,
    unique: true,
  },
});

// Warden Model
export const WardenModel = UserModel.discriminator<IWarden>(
  "Warden",
  WardenSchema,
  "warden",
);

// Staff Schema
const StaffSchema = new Schema<IStaff>({
  category: {
    type: String,
    required: true,
  },
});

// Staff Model
export const HostelStaffModel = UserModel.discriminator<IStaff>(
  "Staff",
  StaffSchema,
  "staff",
);
