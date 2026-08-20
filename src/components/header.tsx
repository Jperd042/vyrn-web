"use client";

import { Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { navLinks } from "@/lib/navigation";
import { formatPrice, products } from "@/lib/products";

type HeaderDisclosure = "account" | "search" | "cart";

const mobileNavId = "mobile-navigation";
const disclosurePanelId = "header-disclosure-panel";
const searchInputId = "header-product-search";

const disclosureLabels: Record<HeaderDisclosure, string> = {
  account: "account",
  search: "search",
  cart: "cart"
};

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [activeDisclosure, setActiveDisclosure] = useState<HeaderDisclosure | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const matchingProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) {
      return products;
    }

    return products.filter((product) =>
      [product.name, product.category, product.description].some((field) => field.toLowerCase().includes(query))
    );
  }, [searchTerm]);

  function toggleDisclosure(disclosure: HeaderDisclosure) {
    setActiveDisclosure((current) => (current === disclosure ? null : disclosure));
    setIsOpen(false);
  }

  function toggleMobileNavigation() {
    setIsOpen((open) => !open);
    setActiveDisclosure(null);
  }

  function closeHeaderPanels() {
    setIsOpen(false);
    setActiveDisclosure(null);
  }

  function getDisclosureButtonLabel(disclosure: HeaderDisclosure) {
    const action = activeDisclosure === disclosure ? "Close" : "Open";

    return `${action} ${disclosureLabels[disclosure]}`;
  }

  return (
    <header className="sticky inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/95 backdrop-blur">
      <div className="vyrn-container flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="focus-ring metal-text text-xl font-black"
          onClick={closeHeaderPanels}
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
            aria-label={getDisclosureButtonLabel("account")}
            aria-controls={disclosurePanelId}
            aria-expanded={activeDisclosure === "account"}
            className={`focus-ring flex h-10 w-10 items-center justify-center border transition hover:border-steel hover:text-bone ${
              activeDisclosure === "account" ? "border-steel text-bone" : "border-white/10 text-ash"
            }`}
            onClick={() => toggleDisclosure("account")}
          >
            <UserRound aria-hidden="true" size={18} strokeWidth={1.8} />
          </button>
          <button
            type="button"
            aria-label={getDisclosureButtonLabel("search")}
            aria-controls={disclosurePanelId}
            aria-expanded={activeDisclosure === "search"}
            className={`focus-ring flex h-10 w-10 items-center justify-center border transition hover:border-steel hover:text-bone ${
              activeDisclosure === "search" ? "border-steel text-bone" : "border-white/10 text-ash"
            }`}
            onClick={() => toggleDisclosure("search")}
          >
            <Search aria-hidden="true" size={18} strokeWidth={1.8} />
          </button>
          <button
            type="button"
            aria-label={getDisclosureButtonLabel("cart")}
            aria-controls={disclosurePanelId}
            aria-expanded={activeDisclosure === "cart"}
            className={`focus-ring flex h-10 w-10 items-center justify-center border transition hover:border-steel hover:text-bone ${
              activeDisclosure === "cart" ? "border-steel text-bone" : "border-white/10 text-ash"
            }`}
            onClick={() => toggleDisclosure("cart")}
          >
            <ShoppingBag aria-hidden="true" size={18} strokeWidth={1.8} />
          </button>
          <button
            type="button"
            aria-label={isOpen ? "Close navigation" : "Open navigation"}
            aria-controls={mobileNavId}
            aria-expanded={isOpen}
            className="focus-ring flex h-10 w-10 items-center justify-center border border-white/10 text-bone transition hover:border-steel md:hidden"
            onClick={toggleMobileNavigation}
          >
            {isOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
      </div>

      {activeDisclosure ? (
        <div id={disclosurePanelId} className="border-t border-white/10 bg-ink">
          <div className="vyrn-container py-5">
            {activeDisclosure === "account" ? (
              <div className="grid gap-2 text-sm leading-6 text-ash sm:max-w-md">
                <h2 className="text-sm font-black uppercase text-bone">Member access preview</h2>
                <p>Account sign-in will unlock drop reminders, saved sizes, and order history when member access goes live.</p>
              </div>
            ) : null}

            {activeDisclosure === "search" ? (
              <div className="grid gap-4">
                <div className="grid gap-2 sm:max-w-md">
                  <label className="sr-only" htmlFor={searchInputId}>
                    Search products
                  </label>
                  <input
                    id={searchInputId}
                    type="search"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder="Search products"
                    className="focus-ring min-h-12 border border-white/15 bg-smoke px-4 text-sm text-bone placeholder:text-ash"
                  />
                </div>
                <div className="grid gap-2 sm:grid-cols-3">
                  {matchingProducts.map((product) => (
                    <Link
                      key={product.id}
                      href={`/shop/${product.slug}`}
                      className="focus-ring border border-white/10 bg-smoke p-4 text-sm transition hover:border-steel"
                      onClick={closeHeaderPanels}
                    >
                      <span className="block font-black uppercase text-bone">{product.name}</span>
                      <span className="mt-1 block text-ash">
                        {product.category} / {formatPrice(product)}
                      </span>
                    </Link>
                  ))}
                </div>
                {matchingProducts.length === 0 ? <p className="text-sm text-ash">No products match that search.</p> : null}
              </div>
            ) : null}

            {activeDisclosure === "cart" ? (
              <div className="grid gap-2 text-sm leading-6 text-ash sm:max-w-md">
                <h2 className="text-sm font-black uppercase text-bone">Preview cart</h2>
                <p>Your preview cart is empty. Product selections can be prepared now and connected to checkout later.</p>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      {isOpen ? (
        <nav id={mobileNavId} aria-label="Mobile navigation" className="border-t border-white/10 bg-ink md:hidden">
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
                  onClick={closeHeaderPanels}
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
