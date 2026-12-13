import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, getRelatedProducts } from "@/lib/api";
import { formatPrice, calculateDiscount, getPublicSiteUrl, resolvePublicAssetUrl } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ProductCard } from "@/components/shared/product-card";
import { AddToCartBtn } from "@/components/shared/add-to-cart-btn";
import { ImageGallery } from "@/components/shared/image-gallery";
import type { Product } from "@/types";

export const dynamic = "force-dynamic";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) return { title: "Product Not Found" };

  const seo = product.seo as { title?: string; description?: string; ogImage?: string } | null;
  const images = product.images as { url: string; alt?: string }[];
  const title = seo?.title || product.title;
  const description = seo?.description || `Discover the ${product.title} — handcrafted Indian jewelry by Ratna Treasure.`;
  const pageUrl = `${getPublicSiteUrl()}/jewelry/${encodeURIComponent(slug)}`;
  const imageUrl = resolvePublicAssetUrl(seo?.ogImage || images?.[0]?.url);

  return {
    title,
    description,
    alternates: { canonical: pageUrl },
    openGraph: {
      title,
      description,
      url: pageUrl,
      type: "website",
      siteName: "Ratna Treasure Handicraft",
      images: imageUrl
        ? [{ url: imageUrl, alt: images?.[0]?.alt || product.title }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: imageUrl ? [imageUrl] : undefined,
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const images = product.images as { url: string; alt?: string }[];
  const hasDiscount = product.discountedPrice && product.discountedPrice < product.price;
  const discountPercent = hasDiscount ? calculateDiscount(product.price, product.discountedPrice!) : 0;
  const currentPrice = hasDiscount ? product.discountedPrice! : product.price;

  const relatedProducts = getRelatedProducts(product, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: `Handcrafted ${product.title} by Ratnagiri`,
    image: images.map((img) => img.url),
    offers: {
      "@type": "Offer",
      price: currentPrice,
      priceCurrency: "INR",
      availability: product.stockStatus === "In Stock"
        ? "https://schema.org/InStock"
        : product.stockStatus === "Limited Stock"
        ? "https://schema.org/LimitedAvailability"
        : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: "Ratnagiri",
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)]">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <nav className="text-sm text-gold-muted mb-8 flex items-center gap-2">
            <Link href="/" className="hover:text-gold transition-colors">Home</Link>
            <span className="text-gold/30">/</span>
            <Link href="/product" className="hover:text-gold transition-colors">Jewelry</Link>
            {product.category && (
              <>
                <span className="text-gold/30">/</span>
                <Link
                  href={`/product?category=${product.category.slug}`}
                  className="hover:text-gold transition-colors"
                >
                  {product.category.title}
                </Link>
              </>
            )}
            <span className="text-gold/30">/</span>
            <span className="text-[var(--color-foreground)]">{product.title}</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
            <ImageGallery images={images} />

            <div className="flex flex-col">
              <div className="mb-6">
                {product.category && (
                  <p className="text-gold tracking-[0.25em]  text-xs font-medium mb-2">
                    {product.category.title}
                  </p>
                )}
                <h1 className="text-fluid-h3 md:text-fluid-h2 lg:text-fluid-display font-serif text-[var(--color-foreground)] mb-4">
                  {product.title}
                </h1>
                {product.craftType && (
                  <p className="text-sm text-gold-muted mb-4">{product.craftType}</p>
                )}
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl md:text-3xl font-semibold text-[var(--color-foreground)]">
                    {formatPrice(currentPrice)}
                  </span>
                  {hasDiscount && (
                    <>
                      <span className="text-lg text-gold-muted line-through">
                        {formatPrice(product.price)}
                      </span>
                      <Badge variant="sale">{discountPercent}% OFF</Badge>
                    </>
                  )}
                </div>
                <div className="flex items-center gap-2 mb-6">
                  {product.stockStatus === "In Stock" && (
                    <Badge variant="instock">In Stock</Badge>
                  )}
                  {product.stockStatus === "Limited Stock" && (
                    <Badge variant="limited">Limited Stock</Badge>
                  )}
                  {product.stockStatus === "Pre-order" && (
                    <Badge variant="preorder">Pre-order</Badge>
                  )}
                </div>
              </div>

              <div className="mb-8">
                <AddToCartBtn
                  productId={product.id}
                  slug={product.slug}
                  title={product.title}
                  price={currentPrice}
                  image={images?.[0]?.url}
                />
              </div>

              {product.occasion && product.occasion.length > 0 && (
                <div className="mb-6">
                  <p className="text-xs tracking-[0.2em]  font-medium text-[var(--color-foreground)] mb-2">
                    Perfect For
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.occasion.map((occ: string) => (
                      <span key={occ} className="text-xs bg-[var(--color-surface-elevated)] border border-[var(--color-border-subtle)] text-[var(--color-cream-dark)] px-3 py-1 rounded-sm">
                        {occ}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <Tabs defaultValue="description" className="mt-2">
                <TabsList className="bg-[var(--color-surface-elevated)] border border-[var(--color-border-subtle)]">
                  <TabsTrigger value="description">Description</TabsTrigger>
                  <TabsTrigger value="craft">Craft Story</TabsTrigger>
                  <TabsTrigger value="materials">Materials & Origin</TabsTrigger>
                  <TabsTrigger value="shipping">Shipping</TabsTrigger>
                  <TabsTrigger value="reviews">Reviews</TabsTrigger>
                </TabsList>
                <TabsContent value="description">
                  <div className="prose prose-invert max-w-none text-sm leading-relaxed text-cream-dark/80">
                    {product.description ? (
                      <p>{product.description}</p>
                    ) : (
                      <p>A handcrafted piece from the Ratnagiri collection, made with devotion by master artisans using traditional Indian jewelry techniques.</p>
                    )}
                  </div>
                </TabsContent>
                <TabsContent value="craft">
                  <div className="text-sm leading-relaxed text-cream-dark/80 space-y-4">
                    {product.craftType ? (
                      <>
                        <p>
                          This piece is crafted using the <strong className="text-cream">{product.craftType}</strong> technique — one of the Himalaya&apos;s great artisan traditions.
                          Passed down through generations of artisans, this craft transforms precious metals and sacred forms into devotional art.
                        </p>
                        <p>
                          At Ratnagiri, we work directly with master craftspeople who have dedicated their lives to preserving these techniques.
                          Each piece undergoes meticulous hand-finishing, ensuring that the legacy of Himalayan craftsmanship lives on in every detail.
                        </p>
                      </>
                    ) : (
                      <p>
                        At Ratnagiri, every piece is handcrafted by master artisans who carry forward centuries of Himalayan tradition.
                        From the initial sketch to the final polish, each step is performed with the care and precision that our heritage demands.
                      </p>
                    )}
                  </div>
                </TabsContent>
                <TabsContent value="materials">
                  <div className="text-sm leading-relaxed text-cream-dark/80 space-y-4">
                    {product.materials && product.materials.length > 0 && (
                      <div>
                        <p className="font-medium text-cream mb-2">Materials</p>
                        <ul className="list-disc list-inside space-y-1">
                          {product.materials.map((material: string) => (
                            <li key={material}>{material}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {product.origin && (
                      <div>
                        <p className="font-medium text-cream mb-2">Origin</p>
                        <p>{product.origin}</p>
                      </div>
                    )}
                    {!product.materials && !product.origin && (
                      <p>Contact us for detailed materials and origin information for this piece.</p>
                    )}
                  </div>
                </TabsContent>
                <TabsContent value="shipping">
                  <div className="text-sm leading-relaxed text-cream-dark/80 space-y-3">
                    <p className="font-medium text-cream">Shipping & Delivery</p>
                    <ul className="space-y-2">
                      <li className="flex justify-between">
                        <span>Standard Delivery</span>
                        <span className="text-gold-muted">5–7 business days</span>
                      </li>
                      <li className="flex justify-between">
                        <span>Express Delivery</span>
                        <span className="text-gold-muted">2–3 business days</span>
                      </li>
                    </ul>
                    <p className="text-xs text-gold-muted mt-4">
                      All jewelry is carefully packaged in our signature Ratnagiri box.
                      Free insured shipping on orders above ₹25,000.
                    </p>
                  </div>
                </TabsContent>
                <TabsContent value="reviews">
                  <div className="text-sm leading-relaxed text-cream-dark/80">
                    <p className="text-gold-muted">Customer reviews coming soon.</p>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>

          {relatedProducts.length > 0 && (
            <section className="mt-20 pt-16 border-t border-[rgba(201,168,76,0.1)]">
              <p className="text-gold tracking-[0.25em]  text-xs font-medium mb-3">
                You May Also Love
              </p>
              <h2 className="text-2xl md:text-3xl font-serif text-[var(--color-foreground)] mb-8">
                Related Pieces
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {relatedProducts.map((related: any, index: number) => (
                  <ProductCard key={related.id} product={related} index={index} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </>
  );
}
