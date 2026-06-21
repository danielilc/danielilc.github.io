import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = ComponentPropsWithoutRef<"a"> & {
  variant?: "primary" | "secondary" | "quiet";
};

const variants = {
  primary:
    "border-accent bg-accent text-[#061017] hover:border-[#8be6ff] hover:bg-[#8be6ff]",
  secondary:
    "border-line bg-white/[0.025] text-foreground hover:border-accent/50 hover:bg-accent/[0.07]",
  quiet:
    "border-transparent bg-transparent text-muted hover:border-line hover:bg-white/[0.025] hover:text-foreground",
};

export function ButtonLink({
  className,
  variant = "secondary",
  target,
  rel,
  ...props
}: ButtonLinkProps) {
  const external = target === "_blank";

  return (
    <a
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-[background-color,border-color,color,transform] duration-200 hover:-translate-y-0.5",
        variants[variant],
        className,
      )}
      target={target}
      rel={external ? rel ?? "noreferrer" : rel}
      {...props}
    />
  );
}
