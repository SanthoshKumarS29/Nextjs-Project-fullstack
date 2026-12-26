'use client'

import { useEffect, useState } from "react";
import Container from "../../homePageComponent/components/Container";
import Link from "next/link";


export default function BlogsArticles() {

    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchBlogs = async() => {
            try{
                const response = await fetch('/api/admin/blogs');
                const result = await response.json();
                if(!response.ok){
                    throw new Error(result.message || "Failed to fetch blogs");
                }
                setBlogs(result.blogs || []);
            } catch(error){
                console.error("Error fetching blogs:", error);
                setError("Unable to load blogs.");
            } finally {
                setLoading(false);
            }
        }
        fetchBlogs()
    }, [])

    return (
        <section className="py-14 sm:py-20">
            <Container>
                <div className="mb-8 flex items-end justify-between border-b border-[#e4e4e7] pb-4">
                    <h2 className="text-[22px] font-medium">Latest articles</h2>
                    <span className="text-[13px] text-[#575757]">01 — 03</span>
                </div>
                <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
                    {blogs.map((article, index) => (
                        <article key={article.title}>
                            <div className="relative mb-5 flex aspect-4/3 items-end overflow-hidden rounded-lg p-6 bg-[#EAEAEA]">
                                <span className="absolute right-6 top-5 text-[72px] font-medium leading-none opacity-20" aria-hidden="true">
                                    0{index + 1}
                                </span>
                                <span className="relative text-xl font-medium leading-tight" aria-hidden="true"
                                >
                                    {article.category}
                                </span>
                            </div>
                            <div className="mb-3 flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.08em] text-[#575757]">
                                <span>{article.category}</span>
                                <span aria-hidden="true">·</span>
                                <span>{article.readTime}</span>
                            </div>
                            <h3 className="mb-3 text-[21px] font-medium leading-tight hover:underline">
                                <Link href={`/blogs/${article.slug}`}>
                                    {article.title}
                                </Link>
                            </h3>
                            <p className="text-[14px] leading-[1.7] text-[#575757]">
                                {article.excerpt}
                            </p>
                            <p className="mt-5 text-[12px] text-[#828282]">{article.date}</p>
                        </article>
                    ))}
                </div>
            </Container>
        </section>
    )
}