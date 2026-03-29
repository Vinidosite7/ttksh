"use client";

import Link from "next/link";
import Image from "next/image";
import { type Product, formatPrice, calculateDiscount } from "@/lib/data";
import { useCartStore } from "@/lib/cart-store";

interface ProductCardProps {
  product: Product;
  topRank?: number; // 1, 2 ou 3 para badge TOP
}

export function ProductCard({ product, topRank }: ProductCardProps) {
  const { addItem } = useCartStore();
  const discount = product.originalPrice
    ? calculateDiscount(product.originalPrice, product.price)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
  };

  const topColors: Record<number, string> = {
    1: "#F05B40",
    2: "#8B8B8B",
    3: "#7C5C3E",
  };

  return (
    <Link href={`/produto/${product.slug}`} className="block">
      <div className="group bg-white hover:shadow-md transition-shadow duration-200 cursor-pointer">
        {/* Image container */}
        <div className="relative overflow-hidden bg-[#f5f5f5]" style={{ aspectRatio: "1/1" }}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          />

          {/* TOP badge */}
          {topRank && (
            <div
              className="absolute left-0 top-0 flex items-center gap-1 px-2 py-1"
              style={{ backgroundColor: topColors[topRank] || "#F05B40" }}
            >
              <span className="text-[10px] font-bold text-white uppercase tracking-wide">
                TOP
              </span>
              <span className="text-xs font-black text-white">{topRank}</span>
            </div>
          )}

          {/* Scissors discount badge */}
          {discount > 0 && !topRank && (
            <div className="absolute bottom-0 left-0 right-0 bg-[#EE4D2D] py-0.5 text-center">
              <span className="text-[10px] font-bold text-white">{discount}% OFF</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-2">
          {/* Product name */}
          <h3 className="line-clamp-2 text-xs text-[#212121] leading-[1.4] min-h-[2.4rem]">
            {product.name}
          </h3>

          {/* Price section */}
          <div className="mt-1.5">
            {/* Current price - big and red */}
            <div className="flex items-baseline gap-1">
              <span className="text-[11px] text-[#EE4D2D] font-normal">R$</span>
              <span className="text-lg font-medium text-[#EE4D2D] leading-none">
                {product.price.toFixed(2).replace(".", ",")}
              </span>
            </div>

            {/* Original price + discount */}
            {product.originalPrice && (
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-[11px] text-[#bdbdbd] line-through">
                  R$ {product.originalPrice.toFixed(2).replace(".", ",")}
                </span>
                {discount > 0 && (
                  <span className="text-[10px] font-bold text-[#EE4D2D]">
                    ✂ {discount}% OFF
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Frete grátis */}
          {product.freeShipping && (
            <div className="mt-1">
              <span className="text-[11px] font-medium" style={{ color: "#26AA99" }}>
                Frete grátis
              </span>
            </div>
          )}

          {/* Sold count */}
          <div className="mt-1 text-[11px] text-[#bdbdbd]">
            {product.sold > 1000
              ? `${(product.sold / 1000).toFixed(0)}mil vendido(s)`
              : `${product.sold} vendido(s)`}
          </div>
        </div>
      </div>
    </Link>
  );
}
