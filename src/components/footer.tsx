import Link from "next/link";
import { Camera, Mail } from "lucide-react";
import { navLinks } from "@/lib/navigation";
import { NewsletterForm } from "@/components/newsletter-form";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-smoke">
      <div className="vyrn-container grid gap-10 py-12 md:grid-cols-[1.2fr_0.8fr_1fr]">
        <section aria-label="VYRN brand">
          <Link href="/" className="focus-ring metal-text text-2xl font-black">
            VYRN
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-6 text-ash">
            Vision Youth Rebellion New. Clothing for those building their next signal in black, bone, and steel.
          </p>
          <div className="mt-6 grid gap-3 text-sm">
            <a
              href="mailto:hello@vyrn.local"
              className="focus-ring inline-flex w-fit items-center gap-2 font-bold text-ash transition hover:text-bone"
            >
              <Mail aria-hidden="true" size={16} strokeWidth={1.8} />
              hello@vyrn.local
            </a>
            <a
              href="https://www.instagram.com/vyrn"
              className="focus-ring inline-flex w-fit items-center gap-2 font-bold text-ash transition hover:text-bone"
            >
              <Camera aria-hidden="true" size={16} strokeWidth={1.8} />
              @vyrn
            </a>
          </div>
          <p className="mt-6 text-xs uppercase text-ash">All rights reserved. Policies coming soon.</p>
        </section>

        <nav aria-label="Footer navigation" className="grid content-start gap-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="focus-ring w-fit text-sm font-bold uppercase text-ash transition hover:text-bone"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <section aria-label="Newsletter">
          <h2 className="text-sm font-black uppercase text-bone">Drop notes</h2>
          <p className="mt-3 mb-5 text-sm leading-6 text-ash">Join for release timing, restock notes, and VYRN updates.</p>
          <NewsletterForm />
        </section>
      </div>
    </footer>
  );
}
