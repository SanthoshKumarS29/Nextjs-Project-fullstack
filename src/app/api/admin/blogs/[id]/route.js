import { NextResponse } from "next/server";
import { verifyAdminSession } from "../../../../lib/loginAuth/auth";
import mongoose from "mongoose";
import { connectToDB } from "../../../../lib/mongoDb";
import Blog from "../../../../models/Blog";

export async function GET(request, { params }) {
    try{
        const session = await verifyAdminSession();

        if(!session){
            return NextResponse.json({ success: false, message:"Unauthorized" },{status: 401})
        }

        const { id } = await params;

        if(!mongoose.Types.ObjectId.isValid(id)){
            return NextResponse.json({ success: false, message: "Blog id is invalid" }, {status: 400})
        }

        await connectToDB();

        const blog = await Blog.findById(id).lean();
        if(!blog){
            return NextResponse.json({ success: false, message: "blog not found"},{status: 404})
        }

        return NextResponse.json({ success: true, blog},{ status: 200})

    } catch(error){
        console.error("Fetch blog error:", error);

        return NextResponse.json({ success: false, message: "Failed to fetch blog" },{ status: 500 });
    }
}


export async function DELETE(request, { params }){
    try{
        const session = await verifyAdminSession();

        if(!session){
            return NextResponse.json({ success: false, message:"Unauthorized" },{status: 401})
        }

        const { id } = await params;

        if(!mongoose.Types.ObjectId.isValid(id)){
            return NextResponse.json({ success: false, message: "Blog id is invalid" }, {status: 400})
        }

        await connectToDB();

        const deleteBlog = await Blog.findByIdAndDelete(id)
        if(!deleteBlog){
            return NextResponse.json({ success: false, message: "blog not found"},{status: 404})
        }

        return NextResponse.json({ success: true, message: "Blog deleted successfully"},{ status: 200})
    } catch(error){
        console.error("delete blog error:", error);

        return NextResponse.json({ success: false, message: "Failed to delete blog" },{ status: 500 });
    }
}