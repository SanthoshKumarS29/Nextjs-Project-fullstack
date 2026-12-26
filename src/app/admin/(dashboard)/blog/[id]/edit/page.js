"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import BlogForm from "../../component/BlogForm";

export default function EditBlogPage(){
    const { id } = useParams();

    const [ blog, setBlog] = useState(null);
    const [ error, setError] = useState("");

    useEffect(() => {
        async function fetchBlog() {
            try{
                const response = await fetch(`/api/admin/blogs/${id}`);
                const data = await response.json();

                if(!response.ok){
                    throw new Error(data.message || "Failed to load blogs")
                }

                setBlog(data.blog);

            }catch(error){
                setError(error.message || "something went wrong")
            }
        }
        if(id) fetchBlog()
    }, [id]);

    if(error) return <p>{error}</p>
    if(!blog) return <p>Loading blog details...</p>

    return <BlogForm mode = "edit" initialData = {blog} />
}