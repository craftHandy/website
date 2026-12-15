"use client";

import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { API_BASE_URL } from "@/lib/api";

interface AddToCartBtnProps {
  productId: string;
  slug: string;
  title: string;
  price?: number;
  image?: string;
  quantity?: number;
  stockQuantity?: number | null;
  variant?: "default" | "outline" | "gold-foil";
  size?: "default" | "sm" | "lg";
  className?: string;
  children?: React.ReactNode;
  label?: string;
  disabled?: boolean;
}

/*
 * Previous add-to-cart behavior, kept here for when cart ordering is restored:
 *
 * export function AddToCartBtn({
 *   productId, slug, title, price, image, quantity = 1, stockQuantity = null,
 *   variant = "default", size = "default", className, children, disabled = false,
 * }: AddToCartBtnProps) {
 *   const [isAdding, setIsAdding] = useState(false);
 *   const [isAdded, setIsAdded] = useState(false);
 *   const addItem = useCartStore((state) => state.addItem);
 *   const items = useCartStore((state) => state.items);
 *   const outOfStock = stockQuantity != null && stockQuantity <= 0;
 *
 *   const handleAddToCart = () => {
 *     if (outOfStock) {
 *       toast("Out of stock", { description: `${title} is currently unavailable.`, variant: "error" });
 *       return;
 *     }
 *     const inCart = items.filter((item) => item.productId === productId)
 *       .reduce((sum, item) => sum + item.quantity, 0);
 *     const max = stockQuantity ?? null;
 *     if (max != null && inCart + quantity > max) {
 *       if (inCart >= max) {
 *         toast("Stock limit reached", { description: `Only ${max} available for ${title}.`, variant: "error" });
 *         return;
 *       }
 *       addItem({ id: `${productId}-${Date.now()}`, productId, slug, title, price,
 *         quantity: max - inCart, image, stockQuantity: max });
 *       toast("Stock limit reached", { description: `Only ${max} available — cart updated to max.`, variant: "error" });
 *       return;
 *     }
 *     addItem({ id: `${productId}-${Date.now()}`, productId, slug, title, price,
 *       quantity, image, stockQuantity: max });
 *     setIsAdded(true);
 *     setTimeout(() => setIsAdded(false), 2000);
 *   };
 *
 *   return (
 *     <motion.div whileTap={outOfStock || disabled ? undefined : { scale: 0.97 }} className="inline-block">
 *       <Button variant={variant} size={size} className={className}
 *         onClick={handleAddToCart} disabled={disabled && !outOfStock}
 *         aria-disabled={outOfStock || disabled}>
 *         {isAdded ? "Added to Cart ✓" : children || "Add to Cart"}
 *       </Button>
 *     </motion.div>
 *   );
 * }
 */

export function AddToCartBtn({
  title,
  image,
  label = "Inquire on WhatsApp",
  variant = "default",
  size = "default",
  className,
}: AddToCartBtnProps) {
  const imageUrl = image
    ? /^https?:\/\//i.test(image)
      ? image
      : `${API_BASE_URL}${image.startsWith("/") ? "" : "/"}${image}`
    : "";
  const message = `Hello, I would like to inquire about ${title}.\nImage: ${imageUrl || "Image not available"}`;
  const whatsappUrl = `https://api.whatsapp.com/send?phone=919871482162&text=${encodeURIComponent(message)}`;

  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`Inquire about ${title} on WhatsApp`}
      >
        <MessageCircle className="mr-2 h-4 w-4" />
        {label}
      </a>
    </Button>
  );
}

