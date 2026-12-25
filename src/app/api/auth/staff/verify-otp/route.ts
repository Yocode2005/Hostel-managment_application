import { NextRequest, NextResponse } from "next/server";

import { connectToDatabase } from "@/lib/db";

import {
  generateAccessToken,
  generateRefreshToken,
  hashRefreshToken,
} from "@/lib/auth";

import { HostelStaffModel } from "@/models/user.model";

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();

    const { mobileNumber, otp, reqId } = await request.json();

    // 1. Validate Input

    if (
      typeof mobileNumber !== "string" ||
      !/^[6-9]\d{9}$/.test(mobileNumber)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid mobile number.",
        },
        { status: 400 }
      );
    }

    if (
      typeof otp !== "string" ||
      !/^\d{4,8}$/.test(otp) ||
      typeof reqId !== "string" ||
      !reqId.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid OTP or request ID.",
        },
        { status: 400 }
      );
    }

    // 2. Get MSG91 Credentials

    const authKey = process.env.MSG91_AUTH_KEY;
    const widgetId = process.env.MSG91_WIDGET_ID;

    if (!authKey || !widgetId) {
      throw new Error("MSG91 credentials are missing.");
    }

    // 3. Verify OTP with MSG91

    const verifyResponse = await fetch(
      "https://api.msg91.com/api/v5/widget/verifyOtp",
      {
        method: "POST",
        headers: {
          authkey: authKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          widgetId,
          reqId,
          otp,
        }),
      }
    );

    const verifyResult = await verifyResponse.json();

    if (
      !verifyResponse.ok ||
      verifyResult.type !== "success" ||
      typeof verifyResult.message !== "string"
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid or expired OTP.",
        },
        { status: 401 }
      );
    }

    // 4. Verify MSG91 Access Token

    const msg91AccessToken = verifyResult.message;

    const tokenResponse = await fetch(
      "https://api.msg91.com/api/v5/widget/verifyAccessToken",
      {
        method: "POST",
        headers: {
          authkey: authKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          "access-token": msg91AccessToken,
        }),
      }
    );

    const tokenResult = await tokenResponse.json();

    if (
      !tokenResponse.ok ||
      tokenResult.type !== "success" ||
      typeof tokenResult.message !== "string"
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Mobile verification failed.",
        },
        { status: 401 }
      );
    }

    // 5. Match Verified Mobile Number

    const verifiedMobile = tokenResult.message.replace(/\D/g, "");

    const expectedMobile = `91${mobileNumber}`;

    if (verifiedMobile !== expectedMobile) {
      return NextResponse.json(
        {
          success: false,
          message: "Verified mobile number does not match.",
        },
        { status: 401 }
      );
    }

    // 6. Find Staff in MongoDB

    const staff = await HostelStaffModel.findOne({
      mobileNumber,
    });

    if (!staff) {
      return NextResponse.json(
        {
          success: false,
          message: "Staff account not found.",
        },
        { status: 404 }
      );
    }

    // 7. Check Account Status

    if (!staff.isActive) {
      return NextResponse.json(
        {
          success: false,
          message: "Your account is inactive.",
        },
        { status: 403 }
      );
    }

    // 8. Generate Our Application Tokens

    const tokenPayload = {
      userId: staff._id.toString(),
      role: "staff" as const,
    };

    const accessToken = generateAccessToken(tokenPayload);

    const refreshToken = generateRefreshToken(tokenPayload);

    // 9. Save Refresh Token Hash

    staff.refreshTokenHash = hashRefreshToken(refreshToken);

    staff.lastLogin = new Date();

    await staff.save();

    // 10. Remove Sensitive Fields

    const {
      password: _password,
      otpHash: _otpHash,
      resetPasswordToken: _resetPasswordToken,
      resetPasswordExpires: _resetPasswordExpires,
      refreshTokenHash: _refreshTokenHash,
      ...safeUser
    } = staff.toObject();

    // 11. Create Response

    const response = NextResponse.json(
      {
        success: true,
        message: "Staff login successful.",
        user: safeUser,
      },
      { status: 200 }
    );

    // 12. Access Token Cookie

    response.cookies.set("accessToken", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 15 * 60,
    });

    // 13. Refresh Token Cookie

    response.cookies.set("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });

    return response;

  } catch (error) {
    console.error("Staff OTP Verification Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal server error.",
      },
      { status: 500 }
    );
  }
}