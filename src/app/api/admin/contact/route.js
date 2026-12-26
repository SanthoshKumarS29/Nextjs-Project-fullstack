import { NextResponse } from "next/server";
import { connectToDB } from "../../../lib/mongoDb";
import Contact from "../../../models/Contact";
import { verifyAdminSession } from "../../../lib/loginAuth/auth";

export async function GET() {
    try{
        const session = await verifyAdminSession(); // Replace with actual session logic

        if (!session) {
            return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
        }
        await connectToDB();

        const contacts = await Contact.find({}).sort({ createdAt: -1 }).lean();
        return NextResponse.json({ success: true, contacts }, { status: 200 });

    } catch(error) {
        console.error("Error fetching contacts:", error);
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}