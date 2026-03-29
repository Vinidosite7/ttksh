"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Star, Truck, Shield, ChevronRight, Minus, Plus,
  Heart, Share2, MessageCircle, ShoppingCart, MapPin, Store, Package,
} from "lucide-react";
import { Header } from "@/components/store/header";
import { Footer } from "@/components/store/footer";
import { ProductCard } from "@/components/store/product-card";
import {
  getProductBySlug, getRelatedProducts, formatPrice,
  calculateDiscount, calculatePixPrice,
} from "@/lib/data";
import { useCartStore } from "@/lib/cart-store";
import { notFound } from "next/navigation";

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const relatedProducts = getRelatedProducts(product, 5);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addItem, openCart } = useCartStore();

  const discount = product.originalPrice
    ? calculateDiscount(product.originalPrice, product.price)
    : 0;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) addItem(product);
    openCart();
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f5f5f5" }}>
      <Header />

      <main className="mx-auto max-w-[980px] px-0 pb-8">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-[#e8e8e8] px-4 py-2">
          <div className="flex items-center gap-1 text-xs text-[#757575] flex-wrap">
            <Link href="/" className="hover:text-[#EE4D2D]">Loja</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/produtos" className="hover:text-[#EE4D2D]">Produtos</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href={`/produtos?categoria=${product.categorySlug}`} className="hover:text-[#EE4D2D]">
              {product.category}
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="line-clamp-1 text-[#212121]">{product.name}</span>
          </div>
        </div>

        {/* Product Details */}
        <div className="mt-1 bg-white">
          <div className="grid gap-0 lg:grid-cols-12">
            {/* Images */}
            <div className="lg:col-span-5 p-4">
              <div className="sticky top-[70px]">
                <div className="relative aspect-square overflow-hidden bg-[#f5f5f5]">
                  <Image
                    src={product.images[selectedImage] || product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                    priority
                  />
                  {discount > 0 && (
                    <div className="absolute bottom-0 left-0 right-0 py-1 text-center" style={{ backgroundColor: "#EE4D2D" }}>
                      <span className="text-xs font-bold text-white">✂ {discount}% OFF</span>
                    </div>
                  )}
                </div>
                <div className="mt-2 flex gap-1.5">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className="relative h-14 w-14 shrink-0 overflow-hidden border-2 transition"
                      style={{ borderColor: selectedImage === i ? "#EE4D2D" : "#e8e8e8" }}
                    >
                      <Image src={img} alt={`${product.name} ${i + 1}`} fill className="object-cover" />
                    </button>
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-4 text-xs text-[#757575]">
                  <button className="flex items-center gap-1 hover:text-[#EE4D2D]">
                    <Share2 className="h-3.5 w-3.5" /> Compartilhar
                  </button>
                  <button className="flex items-center gap-1 hover:text-[#EE4D2D]">
                    <Heart className="h-3.5 w-3.5" /> Favoritar
                  </button>
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="lg:col-span-7 p-4 border-l border-[#e8e8e8]">
              {/* Title */}
              <h1 className="text-[15px] text-[#212121] leading-tight">
                {product.name}
              </h1>

              {/* Ratings */}
              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                <span className="text-[#EE4D2D] border-b border-[#EE4D2D]">{product.rating}</span>
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`h-3 w-3 ${i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-[#e8e8e8]"}`} />
                  ))}
                </div>
                <span className="text-[#757575]">|</span>
                <span className="text-[#757575] border-b border-[#757575]">{product.reviews.toLocaleString("pt-BR")}</span>
                <span className="text-[#757575]">Avaliações</span>
                <span className="text-[#757575]">|</span>
                <span className="text-[#757575]">{product.sold.toLocaleString("pt-BR")} Vendidos</span>
              </div>

              {/* Price Box */}
              <div className="mt-3 rounded p-3" style={{ backgroundColor: "#fff9f8" }}>
                <div className="flex flex-wrap items-end gap-2">
                  {product.originalPrice && (
                    <span className="text-sm text-[#bdbdbd] line-through">
                      R$ {product.originalPrice.toFixed(2).replace(".", ",")}
                    </span>
                  )}
                  <div className="flex items-baseline gap-1">
                    <span className="text-sm text-[#EE4D2D]">R$</span>
                    <span className="text-3xl font-medium text-[#EE4D2D]">
                      {product.price.toFixed(2).replace(".", ",")}
                    </span>
                  </div>
                  {discount > 0 && (
                    <span className="rounded px-1.5 py-0.5 text-xs font-bold text-white" style={{ backgroundColor: "#EE4D2D" }}>
                      {discount}% OFF
                    </span>
                  )}
                </div>
                {/* PIX price */}
                <div className="mt-2 flex items-center gap-2">
                  <span className="rounded px-2 py-0.5 text-[10px] font-bold text-white" style={{ backgroundColor: "#26AA99" }}>
                    PIX
                  </span>
                  <span className="text-sm font-medium" style={{ color: "#26AA99" }}>
                    R$ {calculatePixPrice(product.price).toFixed(2).replace(".", ",")} com 5% OFF
                  </span>
                </div>
              </div>

              {/* Shipping */}
              <div className="mt-3 border-t border-[#e8e8e8] pt-3">
                <div className="flex items-center gap-2 text-xs">
                  <Truck className="h-4 w-4 text-[#757575]" />
                  <span className="text-[#212121]">Frete</span>
                  {product.freeShipping && (
                    <span className="rounded px-1.5 py-0.5 text-[10px] font-medium" style={{ color: "#26AA99", border: "1px solid #26AA99" }}>
                      Frete Grátis
                    </span>
                  )}
                  <div className="flex items-center gap-1 text-[#757575]">
                    <MapPin className="h-3 w-3" />
                    <span>Todo o Brasil</span>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div className="mt-3 border-t border-[#e8e8e8] pt-3">
                <p className="mb-2 text-xs text-[#757575]">Destaques</p>
                <div className="flex flex-wrap gap-1.5">
                  {product.features.map((feature, i) => (
                    <span key={i} className="rounded border border-[#e8e8e8] px-2 py-0.5 text-xs text-[#757575]">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mt-3 border-t border-[#e8e8e8] pt-3">
                <div className="flex items-center gap-4">
                  <span className="text-xs text-[#757575]">Quantidade</span>
                  <div className="flex items-center border border-[#e8e8e8]">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="flex h-8 w-8 items-center justify-center hover:bg-[#f5f5f5] disabled:opacity-50"
                      disabled={quantity <= 1}
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="flex h-8 w-12 items-center justify-center border-x border-[#e8e8e8] text-sm">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="flex h-8 w-8 items-center justify-center hover:bg-[#f5f5f5]"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                  <span className="text-xs" style={{ color: "#26AA99" }}>
                    {product.inStock ? "Em estoque" : "Indisponível"}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-4 flex gap-2">
                <button
                  onClick={handleAddToCart}
                  className="flex flex-1 items-center justify-center gap-2 rounded border py-2.5 text-sm font-semibold transition hover:bg-[#fff4f2]"
                  style={{ borderColor: "#EE4D2D", color: "#EE4D2D" }}
                >
                  <ShoppingCart className="h-4 w-4" />
                  Adicionar ao Carrinho
                </button>
                <button
                  onClick={handleAddToCart}
                  className="flex flex-1 items-center justify-center rounded py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
                  style={{ backgroundColor: "#EE4D2D" }}
                >
                  Comprar Agora
                </button>
              </div>

              {/* Guarantees */}
              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#757575]">
                <div className="flex items-center gap-1">
                  <Shield className="h-3.5 w-3.5" style={{ color: "#26AA99" }} />
                  <span>Compra Garantida</span>
                </div>
                <div className="flex items-center gap-1">
                  <Package className="h-3.5 w-3.5 text-[#EE4D2D]" />
                  <span>7 dias para devolução</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Store card */}
        <div className="mt-1 bg-white px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border-2" style={{ borderColor: "#EE4D2D" }}>
              <Store className="h-6 w-6" style={{ color: "#EE4D2D" }} />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-[#212121]">MegaShop Oficial</h3>
              <p className="text-xs text-[#757575]">Online agora</p>
            </div>
            <div className="flex gap-2">
              <button className="flex items-center gap-1 rounded border border-[#e8e8e8] px-3 py-1.5 text-xs text-[#757575] hover:border-[#EE4D2D] hover:text-[#EE4D2D]">
                <MessageCircle className="h-3 w-3" /> Chat
              </button>
              <Link
                href="/"
                className="flex items-center rounded border border-[#e8e8e8] px-3 py-1.5 text-xs text-[#757575] hover:border-[#EE4D2D] hover:text-[#EE4D2D]"
              >
                Ver Loja
              </Link>
            </div>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-4 border-t border-[#e8e8e8] pt-2 text-center text-xs">
            <div><span className="block text-[#EE4D2D]">4.9</span><span className="text-[#757575]">Avaliações</span></div>
            <div><span className="block text-[#EE4D2D]">98%</span><span className="text-[#757575]">Resposta</span></div>
            <div><span className="block text-[#EE4D2D]">128</span><span className="text-[#757575]">Produtos</span></div>
          </div>
        </div>

        {/* Description */}
        <div className="mt-1 bg-white px-4 py-4">
          <h2 className="mb-3 border-b-2 pb-2 text-sm font-semibold text-[#EE4D2D] uppercase" style={{ borderColor: "#EE4D2D" }}>
            Descrição do Produto
          </h2>
          <p className="text-sm text-[#757575] leading-relaxed">{product.description}</p>
        </div>

        {/* Related */}
        {relatedProducts.length > 0 && (
          <div className="mt-1">
            <div className="bg-white px-4 py-3 mb-0.5">
              <h2 className="text-sm font-semibold text-[#212121]">Produtos Relacionados</h2>
            </div>
            <div className="grid grid-cols-2 gap-0.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
