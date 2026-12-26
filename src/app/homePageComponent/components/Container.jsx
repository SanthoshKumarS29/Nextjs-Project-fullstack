import React from "react";

/**
 * Container component - Provides consistent max-width and padding
 * @param {React.ReactNode} children - Container content
 * @param {string} className - Additional CSS classes
 * @param {string} size - Container size: "sm" | "md" | "lg" | "xl" | "full"
 */
export default function Container({
  children,
  className = "",
  size = "xl",
}) {
  const sizeClasses = {
    sm: "max-w-[24rem]",
    md: "max-w-[28rem]",
    lg: "max-w-[32rem]",
    xl: "max-w-[80rem]",
    full: "max-w-none",
  };

  return (
    <div
      className={`mx-auto w-full px-4 sm:px-6 lg:px-8 ${sizeClasses[size]} ${className}`}
    >
      {children}
    </div>
  );
}
