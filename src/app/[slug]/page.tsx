import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageContent } from "@/lib/api";

export const dynamic = "force-dynamic";

interface DynamicPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: DynamicPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getPageContent(slug);
  if (!page) return { title: "Page Not Found" };
  return {
    title: `${page.title} | Ratna treasure`,
    description: page.content?.slice(0, 160) || page.title,
  };
}

export default async function DynamicPage({ params }: DynamicPageProps) {
  const { slug } = await params;

  // Skip reserved routes
  const reserved = ["admin", "login", "register", "orders", "jewelry", "collections", "stories", "blogs", "cart", "checkout", "order", "care", "contact", "privacy", "shipping", "size-guide", "terms", "about"];
  if (reserved.includes(slug)) {
    notFound();
  }

  const page = getPageContent(slug);

  if (!page) {
    notFound();
  }

  const pageContent = typeof page.content === "string" ? page.content : "";

  return (
    <main className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)]">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <p className="text-gold tracking-[0.2em]  text-xs font-medium mb-3">
          {page.title}
        </p>
        <h1 className="text-fluid-h3 md:text-fluid-display font-serif text-[var(--color-foreground)] mb-8">
          {page.title}
        </h1>
        <div className="prose prose-neutral max-w-none">
          {pageContent ? (
            <div className="text-[var(--color-cream-dark)]/70 leading-relaxed space-y-4">
              {pageContent.split("\n").map((paragraph: string, index: number) => {
                const trimmed = paragraph.trim();
                if (!trimmed) return null;
                if (trimmed.startsWith("## ")) {
                  return <h2 key={index} className="text-fluid-h3 font-serif text-[var(--color-foreground)] mt-8 mb-4">{trimmed.replace("## ", "")}</h2>;
                }
                if (trimmed.startsWith("### ")) {
                  return <h3 key={index} className="text-fluid-h4 font-serif text-[var(--color-foreground)] mt-6 mb-3">{trimmed.replace("### ", "")}</h3>;
                }
                return <p key={index}>{trimmed}</p>;
              })}
            </div>
          ) : (
            <p className="text-gold-muted">Content coming soon.</p>
          )}
        </div>
      </div>
    </main>
  );
}
