import { NextRequest, NextResponse } from "next/server";

import { connectToDatabase } from "@/lib/db";

import {
  comparePassword,
  generateAccessToken,
  generateRefreshToken,
  hashRefreshToken,
} from "@/lib/auth";

import {
  StudentModel,
  WardenModel,
} from "@/models/user.model";

// POST: Login
export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();

    const body = await request.json();

    const { role, email, password } = body;

    // 1. Validate Input

    if (!role || !email || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Email and password are required.",
        },
        { status: 400 }
      );
    }

    if (!["student", "warden"].includes(role)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid login role. Staff login uses OTP.",
        },
        { status: 400 }
      );
    }

    if (
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email or password.",
        },
        { status: 400 }
      );
    }

    const normalizedEmail = email.toLowerCase().trim();

    // 2. Find User

    let user;

    if (role === "student") {
      user = await StudentModel.findOne({
        email: normalizedEmail,
      }).select("+password");
    } else {
      user = await WardenModel.findOne({
        email: normalizedEmail,
      }).select("+password");
    }

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email or password.",
        },
        { status: 401 }
      );
    }

    // 3. Check Account Status

    if (!user.isActive) {
      return NextResponse.json(
        {
          success: false,
          message: "Your account is inactive.",
        },
        { status: 403 }
      );
    }

    // 4. Verify Password

    const isPasswordValid = await comparePassword(
      password,
      user.password
    );

    if (!isPasswordValid) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email or password.",
        },
        { status: 401 }
      );
    }

    // 5. Update Last Login

    user.lastLogin = new Date();

    // 6. Generate Tokens

    const tokenPayload = {
      userId: user._id.toString(),
      role: user.role,
    };

    const accessToken = generateAccessToken(tokenPayload);

    const refreshToken = generateRefreshToken(tokenPayload);

    // 7. Hash and Save Refresh Token

    user.refreshTokenHash = hashRefreshToken(refreshToken);

    await user.save();

    // 8. Remove Sensitive Fields

    const {
      password: _password,
      otpHash: _otpHash,
      resetPasswordToken: _resetPasswordToken,
      resetPasswordExpires: _resetPasswordExpires,
      refreshTokenHash: _refreshTokenHash,
      ...safeUser
    } = user.toObject();

    // 9. Create Response

    const response = NextResponse.json(
      {
        success: true,
        message: "Login successful.",
        user: safeUser,
      },
      { status: 200 }
    );

    // 10. Set Access Token Cookie

    response.cookies.set("accessToken", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 15 * 60,
    });

    // 11. Set Refresh Token Cookie

    response.cookies.set("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });

    return response;

  } catch (error) {
    console.error("Login Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal server error.",
      },
      { status: 500 }
    );
  }
}