import { connectToDB } from "../../../lib/mongoDb";
import Blog from "../../../models/Blog";
import { NextResponse } from "next/server";

export async function GET(request, {params}){
    try{
        const { slug } = await params;

        await connectToDB();

        const blog = await Blog.findOne({
            slug: slug.toLowerCase(),
        }).lean();

        if(!blog){
            return NextResponse.json({success: false, message: "Blog not found"},{status: 404})
        }

        return NextResponse.json({success: true, blog},{status: 200})
    } catch(error){
        console.error("Fetching blog error:", error);
        return NextResponse.json({success: false, message:"Failed to fetch"},{status: 500})
    }
}