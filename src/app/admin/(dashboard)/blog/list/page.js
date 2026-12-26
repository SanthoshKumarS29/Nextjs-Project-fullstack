"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

function formatDate(value) {
    const date = new Date(value);
    if (!value || Number.isNaN(date.getTime())) return "Date unavailable";
    return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(date);
}

export default function ManageBlogsList() {
    const router = useRouter();

    const [blogs, setBlogs] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchBlogs() {
            try {
                const response = await fetch("/api/admin/blogs");
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Failed to load blog posts.");
                }
                setBlogs(Array.isArray(data.blogs) ? data.blogs : []);
            } catch (loadError) {
                setError(loadError.message || "Something went wrong while loading posts.");
            } finally {
                setLoading(false);
            }
        }

        fetchBlogs();
    }, []);

    const filteredBlogs = useMemo(() => {
        const query = search.trim().toLocaleLowerCase();
        if (!query) return blogs;

        return blogs.filter((blog) =>
            [blog.title, blog.category, blog.slug].some((value) =>
                value?.toLocaleLowerCase().includes(query)
            )
        );
    }, [blogs, search]);


    const handleDelete = async(id, title) => {
        const confirmed = window.confirm(`Are you sure you want to delete "${title}" ?`)
        if (!confirmed) return;

        try{
            const response = await fetch(`/api/admin/blogs/${id}`,{
                method: "DELETE",
            });

            const result = await response.json();

            if(!response.ok){
                throw new Error(result.message || "Failed to delete blog");
            }

            setBlogs((prevBlogs) => prevBlogs.filter((blog) => blog._id !== id))
        } catch(error){
            window.alert(error.message || "Unable to delete blog");
        }
    }

    return (
        <div className="mx-auto max-w-280 space-y-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="mb-2 text-[11px] font-semibold tracking-[0.16em] text-[#6c6c6c]">YOUR JOURNAL</p>
                    <h1 className="text-3xl font-semibold tracking-[-0.04em] text-[#09090b] sm:text-[36px]">Blog posts</h1>
                    <p className="mt-2 text-sm leading-6 text-[#6c6c6c]">Manage your stories and keep your journal up to date.</p>
                </div>
                <Link
                    href="/admin/blog/create"
                    className="inline-flex w-fit items-center justify-center gap-2 rounded-lg bg-[#09090b] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#2c2c2c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                >
                    <span aria-hidden="true" className="text-base leading-none">+</span>
                    Create post
                </Link>
            </div>

            <section aria-label="Blog post summary" className="grid gap-px overflow-hidden rounded-lg border border-[#e4e4e7] bg-[#e4e4e7] sm:grid-cols-2">
                <article className="bg-white p-5 sm:p-6">
                    <p className="text-xs text-[#6c6c6c]">Total posts</p>
                    <p className="mt-3 text-3xl font-semibold tabular-nums tracking-[-0.04em] text-[#09090b]">{loading || error ? "—" : blogs.length}</p>
                </article>
                <article className="bg-white p-5 sm:p-6">
                    <p className="text-xs text-[#6c6c6c]">Categories</p>
                    <p className="mt-3 text-3xl font-semibold tabular-nums tracking-[-0.04em] text-[#09090b]">
                        {loading || error ? "—" : new Set(blogs.map((blog) => blog.category).filter(Boolean)).size}
                    </p>
                </article>
            </section>

            <section className="overflow-hidden rounded-lg border border-[#e4e4e7] bg-white">
                <div className="flex flex-col gap-4 border-b border-[#eaeaea] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                    <div>
                        <h2 className="text-sm font-semibold text-[#09090b]">All posts</h2>
                        <p className="mt-1 text-xs text-[#828282]">
                            {loading ? "Loading your journal..." : error ? "Posts unavailable" : `${filteredBlogs.length} ${filteredBlogs.length === 1 ? "post" : "posts"}`}
                        </p>
                    </div>
                    <label className="relative block w-full sm:max-w-70">
                        <span className="sr-only">Search posts</span>
                        <svg className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#828282]" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                            <circle cx="8.8" cy="8.8" r="5.8" stroke="currentColor" strokeWidth="1.5" />
                            <path d="m13.2 13.2 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                        <input
                            type="search"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search posts"
                            className="w-full rounded-lg border border-[#d9d9d9] bg-white py-2.5 pl-9 pr-3 text-sm text-[#09090b] outline-none placeholder:text-[#9f9f9f] focus:border-[#575757] focus:ring-2 focus:ring-[#eaeaea]"
                        />
                    </label>
                </div>

                {loading ? (
                    <div role="status" className="px-5 py-12 text-center text-sm text-[#6c6c6c] sm:px-6">Loading blog posts...</div>
                ) : error ? (
                    <div role="alert" className="px-5 py-10 text-center sm:px-6">
                        <p className="text-sm font-medium text-[#2c2c2c]">Your posts couldn’t be loaded.</p>
                        <p className="mt-2 text-sm text-[#6c6c6c]">{error}</p>
                    </div>
                ) : filteredBlogs.length === 0 ? (
                    <div className="px-5 py-12 text-center sm:px-6">
                        <p className="text-sm font-medium text-[#2c2c2c]">{blogs.length === 0 ? "Your journal is ready for its first post." : "No posts match your search."}</p>
                        <p className="mt-2 text-sm text-[#828282]">{blogs.length === 0 ? "Create a post to share your first story." : "Try another title, category, or slug."}</p>
                        {blogs.length === 0 && (
                            <Link href="/admin/blog/create" className="mt-5 inline-flex rounded-lg bg-[#09090b] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#2c2c2c]">
                                Create your first post
                            </Link>
                        )}
                    </div>
                ) : (
                    <>
                        <div className="hidden overflow-x-auto md:block">
                            <table className="w-full min-w-170 border-collapse text-left">
                                <thead className="bg-[#f5f5f5] text-[11px] font-semibold uppercase tracking-widest text-[#6c6c6c]">
                                    <tr>
                                        <th scope="col" className="px-6 py-3.5">Post</th>
                                        <th scope="col" className="px-5 py-3.5">Category</th>
                                        <th scope="col" className="px-5 py-3.5">Published</th>
                                        <th scope="col" className="px-6 py-3.5 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#eaeaea]">
                                    {filteredBlogs.map((blog) => (
                                        <tr key={blog._id} className="transition hover:bg-[#fafafa]">
                                            <td className="max-w-105 px-6 py-4">
                                                <p className="truncate text-sm font-medium text-[#09090b]">{blog.title}</p>
                                                <p className="mt-1 truncate text-xs text-[#828282]">/blogs/{blog.slug}</p>
                                            </td>
                                            <td className="px-5 py-4">
                                                <span className="inline-flex rounded-full border border-[#e4e4e7] bg-[#f5f5f5] px-2.5 py-1 text-xs text-[#575757]">{blog.category}</span>
                                            </td>
                                            <td className="whitespace-nowrap px-5 py-4 text-sm text-[#6c6c6c]">{formatDate(blog.publishedAt)}</td>
                                            <td className="px-6 py-4 flex items-center justify-end gap-2.5">
                                                <button type="button" onClick={() => router.push(`/admin/blog/${blog._id}/edit`)}>Update</button>
                                                <button type="button" onClick={() => handleDelete(blog._id, blog.title)}>Delete</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <ul className="divide-y divide-[#eaeaea] md:hidden">
                            {filteredBlogs.map((blog) => (
                                <li key={blog._id} className="space-y-4 p-5">
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="min-w-0">
                                            <h3 className="wrap-break-word text-sm font-medium leading-5 text-[#09090b]">{blog.title}</h3>
                                            <p className="mt-1 break-all text-xs text-[#828282]">/blogs/{blog.slug}</p>
                                        </div>
                                        <span className="shrink-0 rounded-full border border-[#e4e4e7] bg-[#f5f5f5] px-2.5 py-1 text-[11px] text-[#575757]">{blog.category}</span>
                                    </div>
                                    <div className="flex items-center justify-between gap-3">
                                        <p className="text-xs text-[#828282]">{formatDate(blog.publishedAt)}</p>
                                        
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </>
                )}
            </section>
        </div>
    );
}