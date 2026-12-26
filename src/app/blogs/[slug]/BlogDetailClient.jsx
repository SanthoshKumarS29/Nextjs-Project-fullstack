"use client";

import Header from "../../reusableComponents/Header";
import Footer from "../../reusableComponents/Footer";
import Link from "next/link";

function formatDate(value) {
    if (!value) return "";

    return new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
    }).format(new Date(value));
}

export default function BlogDetailClient({ blog }){
    const publishedDate = blog.publishedAt ? new Date(blog.publishedAt) : null;

    const hasPublishedDate =
        publishedDate && !Number.isNaN(publishedDate.getTime());

    return(
        <main className="min-h-screen bg-white text-[#000000]">
            <Header />
            <div className="px-5 pb-20 pt-28 sm:px-8 sm:pt-32 lg:pb-28">
                <div className="mx-auto max-w-280">
                    <Link href="/blogs" className="inline-flex items-center gap-2 text-sm text-[#6c6c6c] transition hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black">
                        <span aria-hidden="true">←</span> Back to journal
                    </Link>

                    <article className="mx-auto max-w-240">
                        <header className="mx-auto max-w-190 pb-10 pt-14 text-center sm:pb-14 sm:pt-20">
                            <p className="mb-5 inline-flex rounded-full border border-[#e4e4e7] bg-[#f5f5f5] px-3 py-1.5 text-xs font-medium text-[#575757]">
                                {blog.category}
                            </p>
                            <h1 className="wrap-break-word text-[clamp(2.25rem,7vw,4.75rem)] font-medium leading-[1.04] tracking-[-0.055em] text-[#09090b]">
                                {blog.title}
                            </h1>
                            {blog.excerpt && (
                                <p className="mx-auto mt-6 max-w-155 text-base leading-7 text-[#6c6c6c] sm:mt-7 sm:text-lg sm:leading-8">
                                    {blog.excerpt}
                                </p>
                            )}
                            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs text-[#828282] sm:text-sm">
                                {blog.readTime && <span>{blog.readTime}</span>}
                                {blog.readTime && blog.publishedAt && <span aria-hidden="true">·</span>}
                                {hasPublishedDate && <time dateTime={publishedDate.toISOString()}>{formatDate(blog.publishedAt)}</time>}
                            </div>
                        </header>

                        <div className="border-y border-[#e4e4e7] py-8 sm:py-12">
                            <div className="mx-auto max-w-170">
                                <div className="mb-8 flex items-center gap-3 sm:mb-10">
                                    <span className="h-px flex-1 bg-[#e4e4e7]" aria-hidden="true" />
                                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#828282]">The article</span>
                                    <span className="h-px flex-1 bg-[#e4e4e7]" aria-hidden="true" />
                                </div>
                                <div className="whitespace-pre-wrap wrap-break-word text-[15px] leading-8 text-[#2c2c2c] sm:text-base sm:leading-loose">
                                    {blog.content}
                                </div>
                            </div>
                        </div>

                        <footer className="mx-auto flex max-w-170 flex-col gap-4 pt-8 sm:flex-row sm:items-center sm:justify-between sm:pt-10">
                            <p className="text-sm text-[#6c6c6c]">Thanks for reading.</p>
                            <Link href="/blogs" className="inline-flex w-fit items-center gap-2 text-sm font-medium text-[#09090b] underline decoration-[#c0c0c0] underline-offset-4 transition hover:decoration-black">
                                Explore more stories <span aria-hidden="true">→</span>
                            </Link>
                        </footer>
                    </article>
                </div>
            </div>
            <Footer />
        </main>
    )
}