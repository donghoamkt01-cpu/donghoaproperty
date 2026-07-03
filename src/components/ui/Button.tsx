import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "solid" | "outline";
  text?: string;
  children?: ReactNode;
}

export default function Button({ variant = "solid", text, children, className = "", ...props }: ButtonProps) {
  const baseClasses = "font-medium px-4 py-2 lg:py-3 lg:px-8 rounded-sm transition-colors text-[16px] text-center shrink-0 cursor-pointer";
  const variantClasses = variant === "solid" ? "bg-primary-500 text-white hover:bg-primary/90 border border-primary" : "bg-transparent border border-white text-white hover:bg-white/10";

  return (
    <button className={`${baseClasses} ${variantClasses} ${className}`} {...props}>
      {text || children}
    </button>
  );
}
