"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-primary shadow-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Logo + wordmark */}
        <Link
          href="/"
          className="flex items-center gap-2 text-white hover:opacity-90 transition-opacity"
        >
          <ShoppingBag size={24} aria-hidden="true" />
          <span className="font-bold text-lg leading-none">Campus Market</span>
        </Link>

        {/* Center: Browse link (desktop only) */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            href="/"
            className={cn(
              "text-sm font-medium text-white transition-all",
              pathname === "/"
                ? "underline underline-offset-4 decoration-2"
                : "hover:underline hover:underline-offset-4 hover:decoration-2 opacity-80 hover:opacity-100"
            )}
          >
            Browse
          </Link>
        </div>

        {/* Right: Sell an Item button (desktop) + hamburger (mobile) */}
        <div className="flex items-center gap-3">
          <Link href="/sell" className="hidden md:inline-flex">
            <Button variant="secondary" size="sm">
              Sell an Item
            </Button>
          </Link>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-white hover:bg-dark-blue focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary transition-colors"
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden w-full bg-primary border-t border-dark-blue px-4 pb-4 pt-2"
        >
          <ul className="flex flex-col gap-1">
            <li>
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "block w-full rounded-md px-3 py-2 text-sm font-medium text-white transition-colors",
                  pathname === "/"
                    ? "bg-dark-blue"
                    : "hover:bg-dark-blue"
                )}
              >
                Browse
              </Link>
            </li>
            <li>
              <Link
                href="/sell"
                onClick={() => setMenuOpen(false)}
                className="block w-full rounded-md px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-dark-blue"
              >
                Sell an Item
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

export default Navbar;
