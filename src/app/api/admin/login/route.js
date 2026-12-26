import { connectToDB } from "../../../lib/mongoDb";
import { NextResponse } from "next/server";
import Admin from "../../../models/Admin";
import bcrypt from "bcryptjs";
import { createAdminSession } from "../../../lib/loginAuth/auth";

export async function POST(req) {
    try{
        const { email, password } = await req.json();

        if (!email || !password) {
            return NextResponse.json({ message: "Email and password are required", success: false }, { status: 400 });
        }

        await connectToDB();

        const admin = await Admin.findOne({ email: email.toLowerCase().trim() });

        if (!admin) {
            return NextResponse.json({ message: "Invalid email", success: false }, { status: 401 });
        }

        const isPasswordValid = await bcrypt.compare(password, admin.password);

        if (!isPasswordValid) {
            return NextResponse.json({ message: "Invalid password", success: false }, { status: 401 });
        }

        await createAdminSession(admin._id);

        return NextResponse.json({ message: "Login successful", success: true }, { status: 200 });

    } catch(error) {
        console.error("Error occurred while logging in admin:", error);
        return NextResponse.json({ message: "Internal server error", success: false }, { status: 500 });
    }
}