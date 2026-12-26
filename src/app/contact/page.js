"use client";

import { useState } from "react";
import Header from "../reusableComponents/Header";
import Footer from "../reusableComponents/Footer";
import { validateContact } from "../lib/contactValidation";

const initialForm = { name: "", email: "", message: "" };

export default function Contact() {
    const [formData, setFormData] = useState(initialForm);
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((current) => ({ ...current, [name]: value }));
        setErrors((current) => ({ ...current, [name]: "" }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        const validationErrors = validateContact(formData);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) return;

        setIsSubmitting(true);
        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...formData,
                    formSource: "contact-page",
                }),
            });
            const result = await response.json();

            if (!response.ok) {
                setErrors(result.errors || { submit: result.message || "Unable to send your message. Please try again." });
                return;
            }

            setIsSubmitted(true);
            setFormData(initialForm);
        } catch {
            setErrors({ submit: "Unable to send your message. Please try again." });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="min-h-screen bg-white">
            <Header />
            <section className="bg-white pb-20 pt-28 sm:pb-24 sm:pt-36 lg:pb-32">
                <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
                        <div>
                            <p className="mb-5 text-[13px] font-medium uppercase tracking-[0.16em] text-[#6c6c6c]">
                                Contact the studio
                            </p>
                            <h1 className="max-w-xl text-[42px] font-normal leading-[1.06] text-black sm:text-[56px] lg:text-[64px]">
                                Let&apos;s make something meaningful.
                            </h1>
                            <p className="mt-6 max-w-lg text-[16px] leading-[1.75] text-[#575757]">
                                Tell us what you&apos;re working on, what&apos;s not working yet, or just
                                where you&apos;d like to begin. We&apos;ll get back to you within two
                                business days.
                            </p>
                            <div className="mt-10 border-t border-[#e4e4e7] pt-6">
                                <p className="text-[13px] uppercase tracking-[0.12em] text-[#6c6c6c]">
                                    Prefer email?
                                </p>
                                <a
                                    className="mt-2 inline-block text-[16px] text-black underline decoration-[#c0c0c0] underline-offset-4 transition-colors hover:decoration-black"
                                    href="mailto:hello@studio.com"
                                >
                                    hello@studio.com
                                </a>
                            </div>
                        </div>

                        <div className="border-t border-[#d9d9d9] pt-7 lg:pt-8">
                            {isSubmitted ? (
                                <div className="max-w-lg py-8" role="status">
                                    <p className="mb-4 text-[13px] font-medium uppercase tracking-[0.16em] text-[#6c6c6c]">
                                        Message received
                                    </p>
                                    <h2 className="text-[30px] font-normal leading-tight text-black sm:text-[36px]">
                                        Thanks for reaching out.
                                    </h2>
                                    <p className="mt-4 text-[15px] leading-[1.7] text-[#575757]">
                                        Your note is with our team. We&apos;ll be in touch soon.
                                    </p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                                    <div>
                                        <label htmlFor="name" className="mb-2 block text-[14px] font-medium text-black">
                                            Name
                                        </label>
                                        <input
                                            id="name"
                                            name="name"
                                            type="text"
                                            autoComplete="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            aria-invalid={Boolean(errors.name)}
                                            aria-describedby={errors.name ? "name-error" : undefined}
                                              className="w-full rounded-lg border border-[#d9d9d9] bg-white px-4 py-3 text-[14px] text-black outline-none transition-colors placeholder:text-[#828282] hover:border-[#9f9f9f] focus:border-black focus:ring-2 focus:ring-black/10"
                                            placeholder="Your name"
                                        />
                                        {errors.name && <p id="name-error" role="alert" className="mt-2 text-[13px] text-red-700">{errors.name}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="mb-2 block text-[14px] font-medium text-black">
                                            Email
                                        </label>
                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            autoComplete="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            aria-invalid={Boolean(errors.email)}
                                            aria-describedby={errors.email ? "email-error" : undefined}
                                              className="w-full rounded-lg border border-[#d9d9d9] bg-white px-4 py-3 text-[14px] text-black outline-none transition-colors placeholder:text-[#828282] hover:border-[#9f9f9f] focus:border-black focus:ring-2 focus:ring-black/10"
                                            placeholder="you@example.com"
                                        />
                                        {errors.email && <p id="email-error" role="alert" className="mt-2 text-[13px] text-red-700">{errors.email}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="mb-2 block text-[14px] font-medium text-black">
                                            Message
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            rows={6}
                                            value={formData.message}
                                            onChange={handleChange}
                                            aria-invalid={Boolean(errors.message)}
                                            aria-describedby={errors.message ? "message-error" : undefined}
                                              className="w-full resize-y rounded-lg border border-[#d9d9d9] bg-white px-4 py-3 text-[14px] leading-[1.6] text-black outline-none transition-colors placeholder:text-[#828282] hover:border-[#9f9f9f] focus:border-black focus:ring-2 focus:ring-black/10"
                                            placeholder="A little about what you have in mind..."
                                        />
                                        {errors.message && <p id="message-error" role="alert" className="mt-2 text-[13px] text-red-700">{errors.message}</p>}
                                    </div>

                                    {errors.submit && <p role="alert" className="text-[14px] text-red-700">{errors.submit}</p>}

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="inline-flex min-h-11 items-center justify-center gap-3 rounded-lg bg-black px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#2c2c2c] disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {isSubmitting ? "Sending..." : "Send message"}
                                        <span aria-hidden="true">&rarr;</span>
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </main>
    );
}