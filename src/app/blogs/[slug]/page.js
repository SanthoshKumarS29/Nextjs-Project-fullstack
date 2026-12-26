
import { cache } from "react";
import BlogDetailClient from "./BlogDetailClient";
import { connectToDB } from "../..//lib/mongoDb";
import Blog from "../../models/Blog";
import { notFound } from "next/navigation";

const getBlog = cache(async (slug) => {
    await connectToDB();

    const blog = await Blog.findOne({
        slug: slug.toLowerCase(),
    }).lean();

    if(!blog) return null;

    return {
        ...blog,
        _id: String(blog._id),
        publishedAt: blog.publishedAt ? new Date(blog.publishedAt).toISOString() : null
    }
})

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const blog = await getBlog(slug);

    if(!blog){
        return{
            title: "Blog Not Found",
            description:"The requested blog could not be found",
        }
    }

    return {
        title : `${blog.title} | Studio`,
        description: blog.excerpt || blog.title,
    }
}

export default async function BlogDetailPage({ params }) {
    const { slug } = await params;
    const blog = await getBlog(slug);

    if (!blog) {
        notFound();
    }

    return (
        <BlogDetailClient blog={blog} />
    );
}

