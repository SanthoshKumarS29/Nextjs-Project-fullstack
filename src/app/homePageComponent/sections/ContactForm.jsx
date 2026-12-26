"use client";

import React, { useState } from "react";
import Container from "../components/Container";
import Button from "../components/Button";
import { validateContact } from "../../lib/contactValidation";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateContact(formData);
    console.log("Validation Errors:", newErrors); // Log validation errors for debugging
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    alert("Form submitted successfully!"); // For demonstration purposes, you can remove this in production
    setIsSubmitting(true);
    // Simulate API call
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          formSource: "footer-page",
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Something went wrong");
      }
      setIsSubmitted(true);

      setFormData({
        name: "",
        email: "",
        message: "",
      })
    } catch (error) {
      console.error("Error submitting form:", error);
      // Optionally, you can set a general error message here
      setErrors({submit: "Unable to send your message. Please try again."} );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <section id="contact" className="py-20 lg:py-32 bg-white">
        <Container size="md">
          <div className="text-center p-8 lg:p-12 rounded-[8px] bg-[#f5f5f5]">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#000000] flex items-center justify-center">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h3 className="text-[24px] lg:text-[32px] font-normal text-[#000000] mb-4">
              Message Sent!
            </h3>
            <p className="text-[16px] text-[#575757] leading-[1.6]">
              Thank you for reaching out. We&apos;ll get back to you as soon as possible.
            </p>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section id="contact" className="py-20 lg:py-32 bg-white">
      <Container size="md">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-[32px] sm:text-[40px] lg:text-[48px] font-normal text-[#000000] leading-[1.15] tracking-tight mb-4">
              Let&apos;s Talk
            </h2>
            <p className="text-[16px] lg:text-[18px] text-[#575757] leading-[1.6]">
              Tell us about your project and we&apos;ll get back to you.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            {/* Name Field */}
            <div>
              <label
                htmlFor="name"
                className="block text-[14px] font-medium text-[#000000] mb-2"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                aria-invalid={errors.name ? "true" : "false"}
                aria-describedby={errors.name ? "name-error" : undefined}
                className={`w-full px-4 py-3 text-[14px] text-[#000000] bg-white border rounded-[8px] outline-none transition-all duration-200 placeholder:text-[#9f9f9f] focus:ring-2 focus:ring-offset-2 focus:ring-[#000000] ${
                  errors.name
                    ? "border-[#ef4444] focus:border-[#ef4444]"
                    : "border-[#e4e4e7] hover:border-[#c0c0c0] focus:border-[#000000]"
                }`}
                placeholder="Your name"
              />
              {errors.name && (
                <p
                  id="name-error"
                  className="mt-2 text-[13px] text-[#ef4444] flex items-center gap-1"
                  role="alert"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-[14px] font-medium text-[#000000] mb-2"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                aria-invalid={errors.email ? "true" : "false"}
                aria-describedby={errors.email ? "email-error" : undefined}
                className={`w-full px-4 py-3 text-[14px] text-[#000000] bg-white border rounded-[8px] outline-none transition-all duration-200 placeholder:text-[#9f9f9f] focus:ring-2 focus:ring-offset-2 focus:ring-[#000000] ${
                  errors.email
                    ? "border-[#ef4444] focus:border-[#ef4444]"
                    : "border-[#e4e4e7] hover:border-[#c0c0c0] focus:border-[#000000]"
                }`}
                placeholder="your@email.com"
              />
              {errors.email && (
                <p
                  id="email-error"
                  className="mt-2 text-[13px] text-[#ef4444] flex items-center gap-1"
                  role="alert"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  {errors.email}
                </p>
              )}
            </div>

            {/* Message Field */}
            <div>
              <label
                htmlFor="message"
                className="block text-[14px] font-medium text-[#000000] mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                aria-invalid={errors.message ? "true" : "false"}
                aria-describedby={errors.message ? "message-error" : undefined}
                className={`w-full px-4 py-3 text-[14px] text-[#000000] bg-white border rounded-[8px] outline-none transition-all duration-200 placeholder:text-[#9f9f9f] focus:ring-2 focus:ring-offset-2 focus:ring-[#000000] resize-none min-h-[160px] ${
                  errors.message
                    ? "border-[#ef4444] focus:border-[#ef4444]"
                    : "border-[#e4e4e7] hover:border-[#c0c0c0] focus:border-[#000000]"
                }`}
                placeholder="Tell us about your project..."
                rows={5}
              />
              {errors.message && (
                <p
                  id="message-error"
                  className="mt-2 text-[13px] text-[#ef4444] flex items-center gap-1"
                  role="alert"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  {errors.message}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                size="md"
                disabled={isSubmitting}
                className="w-full sm:w-auto min-w-[160px]"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <svg
                      className="w-4 h-4 animate-spin"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Sending...
                  </span>
                ) : (
                  "Send Message"
                )}
              </Button>
            </div>
          </form>
        </div>
      </Container>
    </section>
  );
}
