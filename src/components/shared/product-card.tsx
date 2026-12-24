"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { AddToCartBtn } from "@/components/shared/add-to-cart-btn";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  index?: number;
  section?: string;
}

export function ProductCard({ product, index = 0, section }: ProductCardProps) {
  const isArrivalSection = section === "new-arrivals";
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
    >
      <div className="group">
        <div className="group/image relative mb-2 sm:mb-4 aspect-[4/5] overflow-hidden rounded-sm border border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] transition-all duration-500 luxe-card group-hover:border-[rgba(201,168,76,0.35)]">
          <Link
            href={`/product/${product.id}`}
            className="absolute inset-0"
            aria-label={`View ${product.title}`}
          >
            {product.images?.[0]?.url ? (
              <Image
                src={product.images[0].url}
                alt={product.images[0].alt || product.title}
                fill
                className="object-cover transition-transform duration-700 group-hover/image:scale-105"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-gold-muted">
                No Image
              </div>
            )}
          </Link>
          {product.discountPercentage ? (
            <Badge variant="default" className="pointer-events-none absolute left-3 top-3">
              {product.discountPercentage}% OFF
            </Badge>
          ) : null}
          {product.stockStatus === "Limited Stock" && (
            <Badge variant="limited" className="pointer-events-none absolute right-3 top-3">
              Limited
            </Badge>
          )}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0a0a0a]/90 to-transparent opacity-60 transition-opacity duration-300 group-hover/image:opacity-80" />
          <AddToCartBtn
            productId={product.id}
            slug={product.slug}
            title={product.title}
            price={product.discountedPrice ?? product.price}
            image={product.images?.[0]?.url}
            label="Inquire"
            className="absolute inset-x-4 bottom-4 z-10 flex translate-y-[calc(100%+1rem)] scale-[0.97] items-center justify-center rounded-sm bg-[var(--color-gold)] px-4 py-3 text-sm font-medium text-[#17130a] opacity-0 shadow-lg shadow-black/20 transition-[transform,opacity,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-100 hover:bg-[var(--color-gold-dark)] hover:shadow-[0_8px_28px_rgba(201,168,76,0.35)] focus-visible:translate-y-0 focus-visible:scale-100 focus-visible:opacity-100 group-hover/image:translate-y-0 group-hover/image:scale-100 group-hover/image:opacity-100 group-hover/image:shadow-[0_8px_28px_rgba(201,168,76,0.35)] group-focus-within:translate-y-0 group-focus-within:scale-100 group-focus-within:opacity-100 motion-reduce:transition-none [@media(hover:none)]:translate-y-0 [@media(hover:none)]:scale-100 [@media(hover:none)]:opacity-100"
          >
            Inquire
          </AddToCartBtn>
        </div>

        <Link href={`/product/${product.id}`} className="group/copy block space-y-1.5 text-center">
          {product.category && (
            <p className="text-center font-poppins text-[10px] font-medium tracking-widest text-gold">
              {product.category.title}
            </p>
          )}
          <h3
            className={`line-clamp-2 text-center font-poppins text-xs sm:text-sm font-medium text-[var(--color-foreground)] transition-colors group-hover/copy:text-gold text-fluid-small ${isArrivalSection ? "text-white" : ""}`}
          >
            {product.title}
          </h3>
          {product.craftType && (
            <p className="text-center font-poppins text-[11px] text-gold-muted text-fluid-xs">
              {product.craftType}
            </p>
          )}
          {/* Price is intentionally hidden across product cards. */}
        </Link>
      </div>
    </motion.div>
  );
}
