import Link from "next/link";
import { MessageCircle } from "lucide-react";

export default function CheckoutPage() {
  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-[var(--color-background)] px-4 text-[var(--color-foreground)]">
      <section className="max-w-lg text-center">
        <h1 className="font-serif text-3xl">Checkout is paused</h1>
        <p className="mt-4 text-sm leading-7 text-[var(--color-cream-dark)]">
          Checkout and online payment are temporarily unavailable. Please contact us on WhatsApp to arrange your order.
        </p>
        <a href="https://api.whatsapp.com/send?phone=919871482162&text=Hello%2C%20I%20would%20like%20help%20placing%20an%20order." target="_blank" rel="noreferrer" className="mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-[#25D366] px-6 text-sm font-medium text-white transition hover:bg-[#20bd5a]">
          <MessageCircle className="h-4 w-4" /> Contact us on WhatsApp
        </a>
        <p className="mt-4 text-sm"><Link href="/product" className="text-[var(--color-gold)] hover:underline">Continue browsing</Link></p>
      </section>
    </main>
  );
}
