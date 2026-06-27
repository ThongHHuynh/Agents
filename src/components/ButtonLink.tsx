import { Link } from "react-router-dom";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  to: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light";
};

const variants = {
  primary: "bg-sidebar text-white hover:bg-slate-700",
  secondary: "border border-border-line bg-white text-text-primary hover:border-slate-400",
  light: "bg-white text-sidebar hover:bg-slate-100"
};

export default function ButtonLink({ to, children, variant = "primary" }: ButtonLinkProps) {
  return (
    <Link
      to={to}
      className={`inline-flex h-11 items-center justify-center rounded-md px-4 text-sm font-semibold transition duration-200 ${variants[variant]}`}
    >
      {children}
    </Link>
  );
}
