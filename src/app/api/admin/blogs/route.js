import { NextResponse } from "next/server";
import { connectToDB } from "../../../lib/mongoDb";
import { verifyAdminSession } from "../../../lib/loginAuth/auth";
import Blog from "../../../models/Blog";

export async function POST(req) {
    try{
        const session = await verifyAdminSession();

        if(!session){
            return NextResponse.json({ success: false, message: "Unauthorised access" }, {status: 401});
        }

        const { 
            title,
            slug,
            category,
            readTime,
            excerpt,
            content,
            publishedAt,
          } = await req.json();

        // Basic Validation
        if ( !title || !slug || !category || !readTime || !excerpt || !content || !publishedAt) {
            return NextResponse.json({ success: false, message: "All fields are required",},{ status: 400 });
        }

        await connectToDB();

        const existingBlog = await Blog.findOne({ slug });
        if(existingBlog){
            return NextResponse.json({ success: false, message: 'A blog is already Exists' }, {status: 409});
        }

        const blog = await Blog.create({
            title,
            slug: slug.toLowerCase().trim(),
            category,
            readTime,
            excerpt,
            content,
            publishedAt,
        })
        return NextResponse.json({ success: true, message: "Blog created successfully",blog},{ status: 201 });

    } catch(error){
        console.error("Error creating blog:", error);
        return NextResponse.json({ success: false, message: "Failed to create a blog",blog},{ status: 500 });
    }
}

export async function GET(){
    try{
        await connectToDB();

        const blogs = await Blog.find({}) 
            .sort({ publishedAt: -1 })
            .lean();

        return NextResponse.json({ success: true, blogs}, {status: 200})
    } catch(error) {
        console.error("Error fetching blogs:", error);
        return NextResponse.json({ success: false, message: "Failed to fetch Blogs"}, {status: 500})
    }
}

export async function PUT(req){
    try{
        const session = await verifyAdminSession();

        if(!session){
            return NextResponse.json({ success: false, message: "Unauthorised access" }, {status: 401});
        }

        const body = await req.json();

        const { _id, title, slug, category, readTime, excerpt, content, publishedAt} = body;

        if(!_id || !title?.trim() || !slug?.trim() || !category?.trim() || !readTime?.trim() || !excerpt?.trim() || !content?.trim() || !publishedAt){
            return NextResponse.json({ success: false, message: "All fields are required"}, {status: 400});
        }

        const publishedDate = new Date(publishedAt);

        if(Number.isNaN(publishedDate.getTime())){
            return NextResponse.json({ success: false, message: "Invalid publication date"}, {status: 400})
        }

        await connectToDB();

        const existingBlog = await Blog.findOne({
            slug: slug.trim().toLowerCase(),
            _id: { $ne: _id},
        })

        if(existingBlog){
            return NextResponse.json({ success: false, message: "This slug is already in use"}, {status: 400})
        }

        const updatedBlog = await Blog.findByIdAndUpdate(_id,
            {
                title: title.trim(),
                slug: slug.trim().toLowerCase(),
                category: category.trim(),
                readTime: readTime.trim(),
                excerpt: excerpt.trim(),
                content: content.trim(),
                publishedAt: publishedDate,
            },
            {
                new: true,
                runValidators: true
            }
        ).lean();

        if(!updatedBlog){
            return NextResponse.json({ success: false, message: "Blog is not found" }, {status: 404 })
        }

        // blog update success
        return NextResponse.json({ success: true, message: "Blog Updated Successfully", blog: updatedBlog}, {status: 200})
    } catch(error){
        console.error("Update blog error:", error);

        return NextResponse.json({ success: false, message: "Failed to update blog" },{ status: 500 });
    }
}