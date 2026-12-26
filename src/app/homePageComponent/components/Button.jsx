"use client";

import React from "react";

/**
 * Button component - A reusable button following the design system
 * @param {React.ReactNode} children - Button content
 * @param {function} onClick - Click handler
 * @param {string} variant - Button variant: "primary" | "secondary" | "outline"
 * @param {string} size - Button size: "sm" | "md"
 * @param {string} className - Additional CSS classes
 * @param {boolean} disabled - Whether the button is disabled
 */
export default function Button({
  children,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  disabled = false,
  ...props
}) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium transition-all duration-200 ease-out rounded-[8px] focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

  const variantStyles = {
    primary:
      "bg-[#000000] text-white hover:bg-[#2c2c2c] focus:ring-[#000000]",
    secondary:
      "bg-[#f4f4f5] text-[#18181b] hover:bg-[#e4e4e7] focus:ring-[#18181b]",
    outline:
      "bg-transparent border border-[#e4e4e7] text-[#000000] hover:bg-[#f5f5f5] focus:ring-[#000000]",
    ctaPrimary:
      "bg-white text-[#000000] hover:bg-[#f5f5f5]",
  };

  const sizeStyles = {
    sm: "px-3 py-1.5 text-[14px] leading-[20px]",
    md: "px-4 py-2 text-[14px] leading-[20px]",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
