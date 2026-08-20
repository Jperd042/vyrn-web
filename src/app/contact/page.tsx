import { Camera, Mail } from "lucide-react";
import { NewsletterForm } from "@/components/newsletter-form";

export default function ContactPage() {
  return (
    <section className="bg-ink py-16 sm:py-20">
      <div className="vyrn-container grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="grid content-start gap-5">
          <p className="text-xs font-black uppercase text-steel">Support and drops</p>
          <h1 className="text-4xl font-black uppercase text-bone sm:text-6xl">Contact VYRN</h1>
          <p className="max-w-xl text-sm leading-6 text-ash">
            For drop questions, sizing checks, order-readiness, or collaboration notes, send the signal straight to VYRN.
          </p>
        </div>

        <div className="grid gap-4">
          <a
            href="mailto:hello@vyrn.local"
            className="focus-ring grid gap-3 border border-white/10 bg-smoke p-5 transition hover:border-steel sm:grid-cols-[auto_1fr]"
          >
            <Mail aria-hidden="true" className="text-steel" size={22} />
            <span>
              <span className="block text-sm font-black uppercase text-bone">Email</span>
              <span className="mt-1 block text-sm text-ash">hello@vyrn.local</span>
            </span>
          </a>

          <a
            href="https://www.instagram.com/vyrn"
            className="focus-ring grid gap-3 border border-white/10 bg-smoke p-5 transition hover:border-steel sm:grid-cols-[auto_1fr]"
          >
            <Camera aria-hidden="true" className="text-steel" size={22} />
            <span>
              <span className="block text-sm font-black uppercase text-bone">Instagram</span>
              <span className="mt-1 block text-sm text-ash">@vyrn</span>
            </span>
          </a>

          <section className="border border-white/10 bg-smoke p-5 sm:p-6" aria-label="Newsletter signup">
            <h2 className="text-sm font-black uppercase text-bone">Drop list</h2>
            <p className="mt-3 mb-5 text-sm leading-6 text-ash">Join for launch timing, fit notes, and restock signals.</p>
            <NewsletterForm />
          </section>
        </div>
      </div>
    </section>
  );
}
