import { ReactNode, ButtonHTMLAttributes } from "react";
import { cn } from "@/utils/cn";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  href?: string;
  download?: boolean | string;
  target?: string;
  rel?: string;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  href,
  download,
  ...props
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-[#d92027] text-white hover:bg-black hover:shadow-lg hover:-translate-y-1 focus:ring-[#d92027]",
    secondary: "bg-[#1c1c1c] text-white hover:bg-[#d92027] hover:shadow-lg hover:-translate-y-1 focus:ring-[#1c1c1c]",
    outline: "border-2 border-[#1c1c1c] text-[#1c1c1c] hover:bg-[#1c1c1c] hover:text-white hover:-translate-y-1 focus:ring-[#1c1c1c]",
    ghost: "bg-transparent text-[#1c1c1c] hover:bg-gray-100 focus:ring-gray-200",
  };
  
  const sizes = {
    sm: "text-sm px-4 py-2",
    md: "text-base px-6 py-3",
    lg: "text-lg px-8 py-4",
  };

  const classes = cn(baseStyles, variants[variant], sizes[size], className);

  if (href) {
    return (
      <a 
        href={href} 
        className={classes} 
        download={download}
        target={props.target}
        rel={props.rel}
      >
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
