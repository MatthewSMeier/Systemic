import { ReactNode } from "react";
import clsx from "clsx";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({
  children,
  className,
}: CardProps) {
  return (
    <div
      className={clsx(
        "rounded-2xl border border-slate-800",
        "bg-slate-900/50 backdrop-blur",
        "p-6",
        "transition-all duration-300",
        "hover:border-blue-500",
        "hover:-translate-y-1",
        className
      )}
    >
      {children}
    </div>
  );
}