"use client";
import { clsx } from "clsx";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={clsx(
          "inline-flex items-center justify-center font-semibold rounded-full transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#FF3D7F] focus:ring-offset-2",
          {
            "bg-[#FF3D7F] text-white hover:bg-[#e6005c] shadow-lg shadow-pink-200 active:scale-95":
              variant === "primary",
            "bg-[#FFE4EC] text-[#FF3D7F] hover:bg-pink-200 active:scale-95":
              variant === "secondary",
            "border-2 border-[#FF3D7F] text-[#FF3D7F] hover:bg-[#FFE4EC] active:scale-95":
              variant === "outline",
            "text-[#FF3D7F] hover:bg-[#FFE4EC] active:scale-95": variant === "ghost",
          },
          {
            "text-sm px-4 py-2": size === "sm",
            "text-base px-6 py-3": size === "md",
            "text-lg px-8 py-4": size === "lg",
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export { Button };
