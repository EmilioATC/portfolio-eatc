"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { NAVIGATION_QUERY_RESULT } from "@/sanity.types";
import { usePathname } from "next/navigation";

type SanityLink = NonNullable<NAVIGATION_QUERY_RESULT[0]["links"]>[number];

export default function DesktopNav({
  navigation,
}: {
  navigation: NAVIGATION_QUERY_RESULT;
}) {
  const pathname = usePathname();

  return (
    <div className="hidden md:flex items-center gap-2 text-primary">
      {navigation[0]?.links?.map((navItem: SanityLink) => {
        const isActive = pathname === navItem.href;
        
        return (
          <Link
            key={navItem._key}
            href={navItem.href || "#"}
            target={navItem.target ? "_blank" : undefined}
            rel={navItem.target ? "noopener noreferrer" : undefined}
            className={cn(
              buttonVariants({
                variant: isActive ? "default" : "ghost",
                size: "sm"
              }),
              "font-bold transition-all px-4 py-2 rounded-xl h-auto",
              isActive 
                ? "bg-primary text-primary-foreground shadow-md hover:bg-primary/90" 
                : "text-foreground hover:bg-primary/10 hover:text-primary"
            )}
          >
            {navItem.title}
          </Link>
        );
      })}
    </div>
  );
}
