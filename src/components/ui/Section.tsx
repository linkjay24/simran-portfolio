import { ReactNode } from "react";
import { cn } from "@/utils/cn";

interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  containerClassName?: string;
  dark?: boolean;
}

export function Section({
  children,
  id,
  className,
  containerClassName,
  dark = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative w-full py-20 md:py-32 overflow-hidden flex flex-col items-center",
        dark ? "bg-black text-white" : "bg-transparent",
        className
      )}
    >
      <div 
        className={cn(
          "max-w-7xl w-full mx-auto px-6 md:px-12 object-contain",
          containerClassName
        )}
      >
        {children}
      </div>
    </section>
  );
}
