"use client"

import Link from "next/link"
import { Button } from "../ui/button"
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useGSAP } from "@gsap/react";
import { useRef, useState } from "react";
import { hasScrambleText } from "@/app/animations/hasScrambleText";
import { Menu, X } from "lucide-react";

const Header = () => {
  const pathname = usePathname();
  const containerRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useGSAP(() => {
    hasScrambleText();
  }, { scope: containerRef });

  const navItems = [
    { href: "/", label: "Services" },
    { href: "/projects", label: "Projects" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header
      ref={containerRef}
      className={cn(
        "w-full flex items-center justify-between container px-4 md:px-6 lg:px-8 h-[80px] md:h-[100px] lg:h-[120px] relative",
        pathname === "/projects" && "bg-black"
      )}
    >
      {/* Logo */}
      <Link
        className={cn(
          "text-2xl md:text-3xl font-sofia uppercase font-bold",
          pathname === "/projects" && "text-white"
        )}
        href={"/"}
      >
        AniVio
      </Link>

      {/* Desktop Nav */}
      <nav className="hidden lg:flex gap-6 font-medium font-poppin text-[14px]">
        {navItems.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "nav-menu-item",
              pathname === href && "text-white before:!opacity-100"
            )}
          >
            <span
              className="has-scramble-text relative z-[2]"
              data-text={label}
            >
              {label}
            </span>
          </Link>
        ))}
      </nav>

      {/* Desktop Button */}
      <div className="hidden lg:block">
        <Button>
          Let's Talk
        </Button>
      </div>

      {/* Mobile Menu Button */}
      <button
        className={cn(
          "lg:hidden",
          pathname === "/projects" ? "text-white" : "text-black"
        )}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg z-50 lg:hidden">
          <nav className="flex flex-col items-center py-6 gap-4 font-medium font-poppin text-[16px]">
            {navItems.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="nav-menu-item"
                onClick={() => setMenuOpen(false)}
              >
                <span
                  className="has-scramble-text relative z-[2]"
                  data-text={label}
                >
                  {label}
                </span>
              </Link>
            ))}
            <Button className="mt-2">
              Let's Talk
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Header