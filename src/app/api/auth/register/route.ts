import { NextRequest, NextResponse } from "next/server";

import {
  UserModel,
  StudentModel,
  WardenModel,
  HostelStaffModel,
} from "@/models/user.model";

import { connectToDatabase } from "@/lib/db";
import {
  hashPassword,
  generateAccessToken,
  generateRefreshToken,
  hashRefreshToken,
} from "@/lib/auth";

// ---------------- CONSTANTS ---------------- //

const HOSTELS = ["D", "E", "F", "G", "H", "I", "J", "K"];

const BRANCH_CODES: Record<string, string> = {
  ECM: "cm",
  CS: "cs",
  ECE: "ec",
  EE: "ee",
  ME: "me",
  MME: "mme",
  CE: "ce",
  PIE: "pi",
};

const STAFF_CATEGORIES = [
  "electrician",
  "housekeeping",
  "plumber",
  "carpenter",
  "cleaner",
  "mess",
  "security guard",
  "gardener",
];

// ---------------- HELPERS ---------------- //

function isValidMobile(mobileNumber: string) {
  return /^[6-9]\d{9}$/.test(mobileNumber);
}

function isValidPassword(password: string) {
  return password.length >= 8;
}

function isValidInstituteEmail(email: string) {
  return /^[a-zA-Z0-9._%+-]+@nitjsr\.ac\.in$/.test(email);
}

// ---------------- POST ---------------- //

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();

    const body = await request.json();

    const {
      role,
      name,
      mobileNumber,
      password,
      confirmPassword,
    } = body;

    // 1. Common Validation

    if (!role || !name || !mobileNumber || !password || !confirmPassword) {
      return NextResponse.json(
        { success: false, message: "All required fields must be provided." },
        { status: 400 }
      );
    }

    if (!["student", "warden", "staff"].includes(role)) {
      return NextResponse.json(
        { success: false, message: "Invalid user role." },
        { status: 400 }
      );
    }

    if (typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid name." },
        { status: 400 }
      );
    }

    if (
      typeof mobileNumber !== "string" ||
      !isValidMobile(mobileNumber)
    ) {
      return NextResponse.json(
        { success: false, message: "Mobile number must be a valid 10-digit Indian mobile number." },
        { status: 400 }
      );
    }

    if (!isValidPassword(password)) {
      return NextResponse.json(
        { success: false, message: "Password must contain at least 8 characters." },
        { status: 400 }
      );
    }

    if (password !== confirmPassword) {
      return NextResponse.json(
        { success: false, message: "Passwords do not match." },
        { status: 400 }
      );
    }

    // 2. Check Existing Mobile Number

    const existingMobile = await UserModel.findOne({ mobileNumber });

    if (existingMobile) {
      return NextResponse.json(
        { success: false, message: "This mobile number is already registered." },
        { status: 409 }
      );
    }

    // 3. Hash Password

    const hashedPassword = await hashPassword(password);

    let user;

    // ---------------- STUDENT REGISTRATION ---------------- //

    if (role === "student") {
      const {
        email,
        registrationNumber,
        branch,
        hostelBlock,
        roomNumber,
      } = body;

      if (
        !email ||
        !registrationNumber ||
        !branch ||
        !hostelBlock ||
        !roomNumber
      ) {
        return NextResponse.json(
          { success: false, message: "Please provide all student details." },
          { status: 400 }
        );
      }

      const normalizedEmail = email.toLowerCase().trim();
      const normalizedBranch = branch.toUpperCase().trim();
      const normalizedRegistration = registrationNumber.trim().toUpperCase();
      const normalizedHostel = hostelBlock.toUpperCase().trim();

      // Validate institute email

      if (!isValidInstituteEmail(normalizedEmail)) {
        return NextResponse.json(
          { success: false, message: "Only NIT Jamshedpur institute emails are allowed." },
          { status: 400 }
        );
      }

      // Validate branch

      const branchCode = BRANCH_CODES[normalizedBranch];

      if (!branchCode) {
        return NextResponse.json(
          { success: false, message: "Invalid branch selected." },
          { status: 400 }
        );
      }

      // Validate exact student email format

      const studentEmailRegex =
        new RegExp(`^\\d{4}(ug|pg)${branchCode}\\d{3}@nitjsr\\.ac\\.in$`);

      if (!studentEmailRegex.test(normalizedEmail)) {
        return NextResponse.json(
          {
            success: false,
            message: "Invalid student email format. Please use your valid institute email.",
          },
          { status: 400 }
        );
      }

      // Registration number must match email username

      const emailUsername = normalizedEmail
        .split("@")[0]
        .toUpperCase();

      if (normalizedRegistration !== emailUsername) {
        return NextResponse.json(
          {
            success: false,
            message: "Registration number must match your institute email.",
          },
          { status: 400 }
        );
      }

      // Validate hostel

      if (!HOSTELS.includes(normalizedHostel)) {
        return NextResponse.json(
          { success: false, message: "Invalid hostel block. Select between D and K." },
          { status: 400 }
        );
      }

      // Validate room number

      const room = Number(roomNumber);

      if (!Number.isInteger(room) || room < 100 || room > 200) {
        return NextResponse.json(
          { success: false, message: "Room number must be between 100 and 200." },
          { status: 400 }
        );
      }

      // Check duplicate email and registration number

      const existingStudent = await StudentModel.findOne({
        $or: [
          { email: normalizedEmail },
          { registrationNumber: normalizedRegistration },
        ],
      });

      if (existingStudent) {
        return NextResponse.json(
          { success: false, message: "Student email or registration number already exists." },
          { status: 409 }
        );
      }

      // Create student

      user = await StudentModel.create({
        name: name.trim(),
        mobileNumber,
        password: hashedPassword,
        role: "student",
        email: normalizedEmail,
        registrationNumber: normalizedRegistration,
        branch: normalizedBranch,
        hostelBlock: normalizedHostel,
        roomNumber: String(room),
      });
    }

    // ---------------- WARDEN REGISTRATION ---------------- //

    else if (role === "warden") {
      const { email, assignedHostel } = body;

      if (!email || !assignedHostel) {
        return NextResponse.json(
          { success: false, message: "Please provide all warden details." },
          { status: 400 }
        );
      }

      const normalizedEmail = email.toLowerCase().trim();
      const normalizedHostel = assignedHostel.toUpperCase().trim();

      if (!isValidInstituteEmail(normalizedEmail)) {
        return NextResponse.json(
          { success: false, message: "Please use your official institute email." },
          { status: 400 }
        );
      }

      if (!HOSTELS.includes(normalizedHostel)) {
        return NextResponse.json(
          { success: false, message: "Invalid assigned hostel." },
          { status: 400 }
        );
      }

      const existingWarden = await WardenModel.findOne({
        email: normalizedEmail,
      });

      if (existingWarden) {
        return NextResponse.json(
          { success: false, message: "Warden email is already registered." },
          { status: 409 }
        );
      }

      user = await WardenModel.create({
        name: name.trim(),
        mobileNumber,
        password: hashedPassword,
        role: "warden",
        email: normalizedEmail,
        assignedHostel: normalizedHostel,
      });
    }

    // ---------------- STAFF REGISTRATION ---------------- //

    else if (role === "staff") {
      const { category } = body;

      if (!category) {
        return NextResponse.json(
          { success: false, message: "Please select your staff category." },
          { status: 400 }
        );
      }

      const normalizedCategory = category.toLowerCase().trim();

      if (!STAFF_CATEGORIES.includes(normalizedCategory)) {
        return NextResponse.json(
          { success: false, message: "Invalid staff category." },
          { status: 400 }
        );
      }

      user = await HostelStaffModel.create({
        name: name.trim(),
        mobileNumber,
        password: hashedPassword,
        role: "staff",
        category: normalizedCategory,
      });
    }

    // ---------------- GENERATE TOKENS ---------------- //

if (!user) {
  return NextResponse.json(
    { success: false, message: "Registration failed." },
    { status: 500 }
  );
}

const tokenPayload = {
  userId: user._id.toString(),
  role: role as "student" | "warden" | "staff",
};

// Generate Access Token
const accessToken = generateAccessToken(tokenPayload);

// Generate Refresh Token
const refreshToken = generateRefreshToken(tokenPayload);

// Hash Refresh Token
const refreshTokenHash = hashRefreshToken(refreshToken);

// Save Refresh Token Hash in Database
user.refreshTokenHash = refreshTokenHash;
await user.save();

// Remove sensitive fields
const {
  password: _password,
  otpHash: _otpHash,
  resetPasswordToken: _resetPasswordToken,
  resetPasswordExpires: _resetPasswordExpires,
  refreshTokenHash: _refreshTokenHash,
  ...safeUser
} = user.toObject();

// Create Response
const response = NextResponse.json(
  {
    success: true,
    message: "Registration successful.",
    user: safeUser,
  },
  { status: 201 }
);

// Access Token Cookie (15 minutes)
response.cookies.set("accessToken", accessToken, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
  maxAge: 15 * 60,
});

// Refresh Token Cookie (7 days)
response.cookies.set("refreshToken", refreshToken, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
  maxAge: 7 * 24 * 60 * 60,
});

return response;

  } catch (error: unknown) {
    console.error("Registration Error:", error);

    // MongoDB duplicate key error

    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      return NextResponse.json(
        { success: false, message: "This account detail is already registered." },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { success: false, message: "Internal server error." },
      { status: 500 }
    );
  }
}