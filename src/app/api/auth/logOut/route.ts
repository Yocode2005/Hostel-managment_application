import { NextRequest, NextResponse } from "next/server";

import { connectToDatabase } from "@/lib/db";
import { UserModel } from "@/models/user.model";
import { hashRefreshToken } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();

    // Get refresh token from cookie
    const refreshToken = request.cookies.get("refreshToken")?.value;

    // Invalidate refresh token in database
    if (refreshToken) {
      const hashedToken = hashRefreshToken(refreshToken);

      await UserModel.findOneAndUpdate(
        { refreshTokenHash: hashedToken },
        { $unset: { refreshTokenHash: 1 } }
      );
    }

    // Create response
    const response = NextResponse.json({
      success: true,
      message: "Logged out successfully.",
    });

    // Clear Access Token
    response.cookies.set("accessToken", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    });

    // Clear Refresh Token
    response.cookies.set("refreshToken", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    });

    return response;
  } catch (error) {
    console.error("Logout Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Logout failed.",
      },
      { status: 500 }
    );
  }
}