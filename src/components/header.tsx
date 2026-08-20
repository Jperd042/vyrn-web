"use client";

import { Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks } from "@/lib/navigation";

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/95 backdrop-blur">
      <div className="vyrn-container flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="focus-ring metal-text text-xl font-black"
          onClick={() => setIsOpen(false)}
        >
          VYRN
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`focus-ring text-xs font-bold uppercase transition ${
                  isActive ? "text-bone" : "text-ash hover:text-bone"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Open account"
            className="focus-ring flex h-10 w-10 items-center justify-center border border-white/10 text-ash transition hover:border-steel hover:text-bone"
          >
            <UserRound aria-hidden="true" size={18} strokeWidth={1.8} />
          </button>
          <button
            type="button"
            aria-label="Open search"
            className="focus-ring flex h-10 w-10 items-center justify-center border border-white/10 text-ash transition hover:border-steel hover:text-bone"
          >
            <Search aria-hidden="true" size={18} strokeWidth={1.8} />
          </button>
          <button
            type="button"
            aria-label="Open cart"
            className="focus-ring flex h-10 w-10 items-center justify-center border border-white/10 text-ash transition hover:border-steel hover:text-bone"
          >
            <ShoppingBag aria-hidden="true" size={18} strokeWidth={1.8} />
          </button>
          <button
            type="button"
            aria-label={isOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isOpen}
            className="focus-ring flex h-10 w-10 items-center justify-center border border-white/10 text-bone transition hover:border-steel md:hidden"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
      </div>

      {isOpen ? (
        <nav aria-label="Mobile navigation" className="border-t border-white/10 bg-ink md:hidden">
          <div className="vyrn-container grid py-4">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`focus-ring border-b border-white/10 py-4 text-sm font-bold uppercase transition last:border-b-0 ${
                    isActive ? "text-bone" : "text-ash hover:text-bone"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
