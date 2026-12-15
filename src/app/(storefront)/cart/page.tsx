import Link from "next/link";
import { MessageCircle } from "lucide-react";

export default function CartPage() {
  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-[var(--color-background)] px-4 text-[var(--color-foreground)]">
      <section className="max-w-lg text-center">
        <h1 className="font-serif text-3xl">Ordering by inquiry</h1>
        <p className="mt-4 text-sm leading-7 text-[var(--color-cream-dark)]">
          Cart and checkout are temporarily unavailable. Please inquire about any piece on WhatsApp and we’ll help you place your order.
        </p>
        <Link href="/product" className="mt-7 inline-flex h-11 items-center justify-center rounded-sm bg-[var(--color-gold)] px-6 text-sm font-medium text-[#17130a] transition hover:bg-[var(--color-gold-dark)]">
          Browse products
        </Link>
        <a href="https://api.whatsapp.com/send?phone=919871482162&text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20placing%20an%20order." target="_blank" rel="noreferrer" className="mt-3 flex items-center justify-center gap-2 text-sm text-[#25D366] hover:underline">
          <MessageCircle className="h-4 w-4" /> Contact us on WhatsApp
        </a>
      </section>
    </main>
  );
}
