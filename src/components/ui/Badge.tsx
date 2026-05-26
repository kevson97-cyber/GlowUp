import { clsx } from "clsx";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "pink" | "coral" | "gold" | "green" | "muted";
  className?: string;
}

export function Badge({
  children,
  variant = "pink",
  className,
}: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold",
        {
          "bg-[#FFE4EC] text-[#FF3D7F]": variant === "pink",
          "bg-orange-100 text-[#FF7043]": variant === "coral",
          "bg-amber-100 text-amber-700": variant === "gold",
          "bg-green-100 text-green-700": variant === "green",
          "bg-gray-100 text-gray-600": variant === "muted",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
