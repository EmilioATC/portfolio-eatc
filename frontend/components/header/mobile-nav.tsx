"use client";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button, buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";
import Logo from "@/components/logo";
import { useState } from "react";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";

type SanityLink = NonNullable<NAVIGATION_QUERY_RESULT[0]["links"]>[number];

export default function MobileNav({
  navigation,
  settings,
}: {
  navigation: NAVIGATION_QUERY_RESULT;
  settings: SETTINGS_QUERY_RESULT;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          aria-label="Open Menu"
          variant="ghost"
          size="icon"
          className="focus-visible:ring-1 transition-all hover:bg-primary/10"
        >
          <Menu className="size-6 text-foreground" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[300px] sm:w-[400px] border-l border-primary/20 bg-background/95 backdrop-blur-xl">
        <SheetHeader className="text-left">
          <div className="flex items-center gap-2">
            <Logo settings={settings} />
          </div>
          <div className="sr-only">
            <SheetTitle>Menú de Navegación</SheetTitle>
            <SheetDescription>Accede a las diferentes secciones del portafolio</SheetDescription>
          </div>
        </SheetHeader>
        <div className="flex flex-col gap-3 mt-12">
          {navigation[0]?.links?.map((navItem: SanityLink) => {
            const isActive = pathname === navItem.href;

            return (
              <Button
                key={navItem._key}
                variant={isActive ? "default" : "ghost"}
                onClick={() => setOpen(false)}
                className={cn(
                  "justify-start text-lg font-bold px-6 py-6 rounded-2xl transition-all",
                  isActive 
                    ? "bg-primary text-primary-foreground shadow-lg" 
                    : "text-foreground hover:bg-primary/10 hover:text-primary"
                )}
                asChild
              >
                <Link
                  href={navItem.href || "#"}
                  target={navItem.target ? "_blank" : undefined}
                  rel={navItem.target ? "noopener noreferrer" : undefined}
                >
                  {navItem.title}
                </Link>
              </Button>
            );
          })}
        </div>
      </SheetContent>
    </Sheet>
  );
}
