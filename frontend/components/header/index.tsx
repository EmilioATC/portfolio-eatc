import Link from "next/link";
import Logo from "@/components/logo";
import MobileNav from "@/components/header/mobile-nav";
import DesktopNav from "@/components/header/desktop-nav";
import { ModeToggle } from "@/components/menu-toggle";
import { fetchSanitySettings, fetchSanityNavigation } from "@/sanity/lib/fetch";

export default async function Header() {
  const settings = await fetchSanitySettings();
  const navigation = await fetchSanityNavigation();
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border shadow-lg transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link href="/" aria-label="Home page" className="flex items-center gap-2 group transition-all hover:opacity-90">
          <Logo settings={settings} />
        </Link>
        <div className="hidden md:flex gap-4 items-center">
          <DesktopNav navigation={navigation} />
          <div className="ml-2 pl-4 border-l border-border h-6 flex items-center">
            <ModeToggle />
          </div>
        </div>
        <div className="flex items-center md:hidden gap-2">
          <ModeToggle />
          <MobileNav navigation={navigation} settings={settings} />
        </div>
      </div>
    </header>
  );
}
