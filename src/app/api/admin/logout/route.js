import { NextResponse } from "next/server";
import { clearAdminSession } from "../../../lib/loginAuth/auth";

export async function POST() {
    try{
        await clearAdminSession(); // Replace with actual session deletion logic
        return NextResponse.json({ success: true, message: "Logged out successfully" }, { status: 200 });
    } catch(error) {
        console.error("Error during logout:", error);
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}