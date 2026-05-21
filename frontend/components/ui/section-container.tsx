import { cn } from "@/lib/utils";
import { SectionPadding, ColorVariant } from "@/sanity.types";
import { stegaClean } from "@sanity/client/stega";

interface SectionContainerProps {
  color?: ColorVariant | null;
  padding?: SectionPadding | null;
  children: React.ReactNode;
  className?: string;
}

export default function SectionContainer({
  color = "background",
  padding,
  children,
  className,
}: SectionContainerProps) {
  const bgColor = stegaClean(color);
  
  return (
    <div
      className={cn(
        bgColor === "slate" ? "bg-slate" : 
        bgColor === "deep-blue" ? "bg-deep-blue" : 
        bgColor === "teal" ? "bg-teal" : 
        `bg-${color}`,
        "relative",
        padding?.top ? "pt-24 lg:pt-32 xl:pt-40" : undefined,
        padding?.bottom ? "pb-24 lg:pb-32 xl:pb-40" : undefined,
        className
      )}
    >
      <div className="container">{children}</div>
    </div>
  );
}
