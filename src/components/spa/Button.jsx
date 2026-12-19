import React from "react";
import { cn } from "@/lib/utils";

const Button = ({ children, className, variant = "primary", onClick, type = "button", ...props }) => {
  const base = "inline-flex items-center justify-center px-6 py-3 font-semibold transition-all duration-300 rounded";
  const variants = {
    primary: "bg-yellow-500 text-black hover:bg-yellow-400",
    secondary: "bg-transparent border border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black",
    outline: "bg-transparent border border-white text-white hover:bg-white hover:text-black",
    dark: "bg-gray-900 text-white hover:bg-gray-800",
  };
  return (
    <button type={type} onClick={onClick} className={cn(base, variants[variant] || variants.primary, className)} {...props}>
      {children}
    </button>
  );
};

export default Button;