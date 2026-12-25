import { NextRequest, NextResponse } from "next/server";

import { connectToDatabase } from "@/lib/db";
import { HostelStaffModel } from "@/models/user.model";

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();

    const { mobileNumber } = await request.json();

    // 1. Validate Mobile Number
    if (
      typeof mobileNumber !== "string" ||
      !/^[6-9]\d{9}$/.test(mobileNumber)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid 10-digit mobile number.",
        },
        { status: 400 }
      );
    }

    // 2. Check Staff Exists
    const staff = await HostelStaffModel.findOne({
      mobileNumber,
    });

    if (!staff) {
      return NextResponse.json(
        {
          success: false,
          message: "No staff account found with this mobile number.",
        },
        { status: 404 }
      );
    }

    // 3. Check Account Status
    if (!staff.isActive) {
      return NextResponse.json(
        {
          success: false,
          message: "Your account is inactive.",
        },
        { status: 403 }
      );
    }

    // 4. Get MSG91 Credentials
    const authKey = process.env.MSG91_AUTH_KEY;
    const widgetId = process.env.MSG91_WIDGET_ID;

    if (!authKey || !widgetId) {
      throw new Error("MSG91 credentials are missing.");
    }

    // 5. Send OTP through MSG91
    const msg91Response = await fetch(
      "https://api.msg91.com/api/v5/widget/sendOtp",
      {
        method: "POST",
        headers: {
          authkey: authKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          widgetId,
          identifier: `91${mobileNumber}`,
        }),
      }
    );

    const result = await msg91Response.json();

    if (
      !msg91Response.ok ||
      result.type !== "success"
    ) {
      console.error("MSG91 Error:", result);

      return NextResponse.json(
        {
          success: false,
          message: "Unable to send OTP. Please try again.",
        },
        { status: 400 }
      );
    }

    // 6. Return Request ID
    return NextResponse.json(
      {
        success: true,
        message: "OTP sent successfully.",
        reqId: result.message,
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("Send OTP Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal server error.",
      },
      { status: 500 }
    );
  }
}