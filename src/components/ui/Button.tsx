import { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}

export default function Button({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={clsx(
        "cursor-pointer rounded-xl px-6 py-3 font-semibold transition-all duration-300",
        "focus:outline-none focus:ring-2 focus:ring-blue-500",
        "active:scale-95",

        variant === "primary" &&
          [
            "bg-blue-600 text-white",
            "hover:bg-blue-500",
            "hover:shadow-lg",
            "hover:shadow-blue-500/30",
          ],

        variant === "secondary" &&
          [
            "border border-slate-600",
            "bg-slate-900",
            "text-white",
            "hover:border-blue-400",
            "hover:bg-slate-800",
          ],

        className
      )}
    >
      {children}
    </button>
  );
}