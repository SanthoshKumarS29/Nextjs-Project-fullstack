"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const emptyForm = {
    title: "",
    slug: "",
    category: "",
    readTime: "",
    excerpt: "",
    content: "",
    publishedAt: "",
};

const inputClassName =
    "mt-2 w-full rounded-lg border border-[#d9d9d9] bg-white px-4 py-3 text-sm text-[#09090b] outline-none transition placeholder:text-[#9f9f9f] focus:border-[#575757] focus:ring-2 focus:ring-[#eaeaea]";

const labelClassName = "block text-sm font-medium text-[#2c2c2c]";

export default function BlogForm({ mode = "create", initialData = null }) {
    const router = useRouter();

    const [formData, setFormData] = useState(emptyForm);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const isEditMode = mode === "edit";

    useEffect(() => {
        if (isEditMode && initialData) {
            setFormData({
                title: initialData.title || "",
                slug: initialData.slug || "",
                category: initialData.category || "",
                readTime: initialData.readTime || "",
                excerpt: initialData.excerpt || "",
                content: initialData.content || "",
                publishedAt: initialData.publishedAt
                    ? new Date(initialData.publishedAt).toISOString().slice(0, 10)
                    : "",
            });
        } else {
            setFormData(emptyForm);
        }
    }, [initialData, isEditMode]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");
        setIsSubmitting(true);

        try {
            const url = isEditMode ? "/api/admin/blogs" : "/api/admin/blogs";
            const payload = isEditMode ? { ...formData, _id: initialData._id } : formData

            const response = await fetch(url, {
                method: isEditMode ? "PUT" : "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            })

            const result = await response.json();
            if (!response.ok) {
                throw new Error(result.message || "Failed to save blog.");
            }

            if (isEditMode) {
                setSuccess("Blog updated successfully");
                router.push("/admin/blog/list");
                router.refresh();
            } else {
                setSuccess(result.message || "Blog create successfully");
                setFormData({ ...emptyForm })
            }
        } catch (error) {
            console.error("Error saving blog:", error);
            setError(error.message || "Unable to save blog.");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div className="mx-auto max-w-280 space-y-7">
            <div>
                <button
                    type="button"
                    onClick={() => router.push("/admin/blog/list")}
                    className="mb-5 text-sm text-[#6c6c6c] hover:text-black"
                >
                    ← All posts
                </button>

                <p className="mb-2 text-[11px] font-semibold tracking-[0.16em] text-[#6c6c6c]">
                    YOUR JOURNAL
                </p>

                <h1 className="text-3xl font-semibold tracking-[-0.04em] text-[#09090b]">
                    {isEditMode ? "Update your post" : "Create a post"}
                </h1>

                <p className="mt-2 text-sm leading-6 text-[#6c6c6c]">
                    {isEditMode
                        ? "Edit your blog details and save your changes."
                        : "Put a new idea into words."}
                </p>
            </div>

            {error && (
                <p role="alert" className="rounded-lg bg-[#f5f5f5] p-4 text-sm">
                    {error}
                </p>
            )}

            {success && (
                <p role="status" className="rounded-lg bg-white p-4 text-sm">
                    {success}
                </p>
            )}

            <form onSubmit={handleSubmit} className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
                <section className="space-y-6 rounded-lg border border-[#e4e4e7] bg-white p-5 sm:p-7">
                    <div>
                        <label htmlFor="title" className={labelClassName}>
                            Post title *
                        </label>
                        <input
                            id="title"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            className={inputClassName}
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="slug" className={labelClassName}>URL slug <span className="text-[#828282]">*</span></label>
                        <div className="mt-2 flex min-w-0 items-center rounded-lg border border-[#d9d9d9] bg-white focus-within:border-[#575757] focus-within:ring-2 focus-within:ring-[#eaeaea]">
                            <span className="shrink-0 pl-4 text-xs text-[#828282]">/blogs/</span>
                            <input
                                id="slug"
                                type="text"
                                name="slug"
                                value={formData.slug}
                                onChange={handleChange}
                                placeholder="your-post-slug"
                                className="min-w-0 flex-1 bg-transparent py-3 pr-4 text-sm text-[#09090b] outline-none placeholder:text-[#9f9f9f]"
                                required
                            />
                        </div>
                        <p className="mt-2 text-xs leading-5 text-[#828282]">Use lowercase letters and hyphens for a clean link.</p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                            <label htmlFor="category" className={labelClassName}>
                                Category *
                            </label>
                            <input
                                id="category"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className={inputClassName}
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="readTime" className={labelClassName}>
                                Reading time *
                            </label>
                            <input
                                id="readTime"
                                name="readTime"
                                value={formData.readTime}
                                onChange={handleChange}
                                className={inputClassName}
                                required
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <label htmlFor="publishedAt" className={labelClassName}>
                                Publish date *
                            </label>
                            <input
                                id="publishedAt"
                                type="date"
                                name="publishedAt"
                                value={formData.publishedAt}
                                onChange={handleChange}
                                className={inputClassName}
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="excerpt" className={labelClassName}>
                            Short description *
                        </label>
                        <textarea
                            id="excerpt"
                            name="excerpt"
                            value={formData.excerpt}
                            onChange={handleChange}
                            maxLength={240}
                            rows={3}
                            className={inputClassName}
                            required
                        />
                        <p className="mt-1 text-xs text-[#828282]">
                            {formData.excerpt.length}/240
                        </p>
                    </div>

                    <div>
                        <label htmlFor="content" className={labelClassName}>
                            Post content *
                        </label>
                        <textarea
                            id="content"
                            name="content"
                            value={formData.content}
                            onChange={handleChange}
                            rows={14}
                            className={inputClassName}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="rounded-lg bg-[#09090b] px-5 py-3 text-sm font-medium text-white disabled:opacity-60"
                    >
                        {isSubmitting
                            ? "Saving..."
                            : isEditMode
                                ? "Update Blog"
                                : "Publish post"}
                    </button>
                </section>
                <aside className="space-y-4">
                    <section className="rounded-lg border border-[#e4e4e7] bg-white p-5 sm:p-6">
                        <h2 className="text-sm font-semibold text-[#09090b]">Before you publish</h2>
                        <p className="mt-2 text-sm leading-6 text-[#6c6c6c]">A few details help readers find and enjoy your post.</p>
                        <ul className="mt-5 space-y-4 text-sm leading-5 text-[#575757]">
                            <li className="flex gap-3"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#828282]" aria-hidden="true" />Choose a clear, descriptive title.</li>
                            <li className="flex gap-3"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#828282]" aria-hidden="true" />Keep the slug short and easy to share.</li>
                            <li className="flex gap-3"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#828282]" aria-hidden="true" />Use the excerpt to set expectations.</li>
                        </ul>
                    </section>
                    <section className="rounded-lg border border-[#e4e4e7] bg-[#f5f5f5] p-5 sm:p-6">
                        <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#6c6c6c]">Your post URL</p>
                        <p className="mt-3 break-all text-sm leading-6 text-[#2c2c2c]">
                            /blogs/{formData.slug || "your-post-slug"}
                        </p>
                    </section>
                </aside>
            </form>
        </div>
    )

}