import { NextRequest, NextResponse } from "next/server";

import { connectToDatabase } from "@/lib/db";

import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
  hashRefreshToken,
} from "@/lib/auth";

import { UserModel } from "@/models/user.model";

// POST: Refresh Access Token
export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();

    // Get refresh token from cookie
    const refreshToken = request.cookies.get("refreshToken")?.value;

    if (!refreshToken) {
      return NextResponse.json(
        {
          success: false,
          message: "Refresh token not found. Please login again.",
        },
        { status: 401 }
      );
    }

    // Verify Refresh Token
    const payload = verifyRefreshToken(refreshToken);

    if (!payload) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid or expired refresh token. Please login again.",
        },
        { status: 401 }
      );
    }

    // Find User and explicitly select refreshTokenHash
    const user = await UserModel.findById(payload.userId).select(
      "+refreshTokenHash"
    );

    if (!user || !user.isActive) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found or account is inactive.",
        },
        { status: 401 }
      );
    }

    // Compare Refresh Token Hash
    const incomingTokenHash = hashRefreshToken(refreshToken);

    if (
      !user.refreshTokenHash ||
      user.refreshTokenHash !== incomingTokenHash
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Refresh token mismatch. Please login again.",
        },
        { status: 401 }
      );
    }

    // Generate New Tokens
    const tokenPayload = {
      userId: user._id.toString(),
      role: user.role,
    };

    const newAccessToken = generateAccessToken(tokenPayload);

    const newRefreshToken = generateRefreshToken(tokenPayload);

    // Hash New Refresh Token
    const newRefreshTokenHash = hashRefreshToken(newRefreshToken);

    // Update Database
    user.refreshTokenHash = newRefreshTokenHash;

    await user.save();

    // Create Response
    const response = NextResponse.json({
      success: true,
      message: "Tokens refreshed successfully.",
    });

    // Set New Access Token Cookie
    response.cookies.set("accessToken", newAccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 15 * 60,
    });

    // Set New Refresh Token Cookie
    response.cookies.set("refreshToken", newRefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });

    return response;
  } catch (error) {
    console.error("Refresh Token Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal server error.",
      },
      { status: 500 }
    );
  }
}