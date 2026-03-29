"use client";

import Image from "next/image";
import { X, Plus, Minus, ShoppingBag, Trash2 } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useCartStore } from "@/lib/cart-store";
import { formatPrice } from "@/lib/data";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getTotal, getPixTotal, openPixModal } = useCartStore();

  if (!isOpen) return null;

  const total = getTotal();
  const pixTotal = getPixTotal();

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 z-50 bg-black/40" onClick={closeCart} />

      {/* Drawer */}
      <div className="fixed right-0 top-0 z-50 flex h-full w-full max-w-[380px] flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#e8e8e8] px-4 py-3">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[#EE4D2D]" />
            <h2 className="text-sm font-semibold text-[#212121]">Meu Carrinho</h2>
            <span className="rounded-full px-2 py-0.5 text-[10px] text-white" style={{ backgroundColor: "#EE4D2D" }}>
              {items.length}
            </span>
          </div>
          <button onClick={closeCart} className="text-[#757575] hover:text-[#212121]">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Items */}
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <ShoppingBag className="h-16 w-16 text-[#e8e8e8]" />
            <div>
              <p className="text-sm font-semibold text-[#212121]">Carrinho vazio</p>
              <p className="mt-1 text-xs text-[#757575]">Adicione produtos para continuar</p>
            </div>
            <button
              onClick={closeCart}
              className="mt-4 rounded px-6 py-2 text-sm font-semibold text-white"
              style={{ backgroundColor: "#EE4D2D" }}
            >
              Ver Produtos
            </button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 p-3">
              <div className="flex flex-col gap-2">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-3 rounded border border-[#e8e8e8] p-2.5">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden bg-[#f5f5f5]">
                      <Image src={item.product.image} alt={item.product.name} fill className="object-cover" />
                    </div>
                    <div className="flex flex-1 flex-col min-w-0">
                      <h3 className="line-clamp-2 text-xs text-[#212121] leading-tight">
                        {item.product.name}
                      </h3>
                      <div className="mt-1 flex items-baseline gap-1">
                        <span className="text-[10px] text-[#EE4D2D]">R$</span>
                        <span className="text-sm font-semibold text-[#EE4D2D]">
                          {item.product.price.toFixed(2).replace(".", ",")}
                        </span>
                      </div>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center border border-[#e8e8e8]">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="flex h-6 w-6 items-center justify-center hover:bg-[#f5f5f5] text-[#757575]"
                          >
                            <Minus className="h-2.5 w-2.5" />
                          </button>
                          <span className="flex h-6 w-8 items-center justify-center border-x border-[#e8e8e8] text-xs">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="flex h-6 w-6 items-center justify-center hover:bg-[#f5f5f5] text-[#757575]"
                          >
                            <Plus className="h-2.5 w-2.5" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="text-[#bdbdbd] hover:text-[#EE4D2D] transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Footer */}
            <div className="border-t border-[#e8e8e8] p-4">
              <div className="flex flex-col gap-1.5 mb-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#757575]">Subtotal</span>
                  <span className="text-[#212121]">R$ {total.toFixed(2).replace(".", ",")}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium" style={{ color: "#26AA99" }}>No PIX (5% OFF)</span>
                  <span className="text-base font-bold" style={{ color: "#26AA99" }}>
                    R$ {pixTotal.toFixed(2).replace(".", ",")}
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <button
                  onClick={openPixModal}
                  className="h-11 w-full rounded text-sm font-semibold text-white transition hover:opacity-90"
                  style={{ backgroundColor: "#26AA99" }}
                >
                  Pagar com PIX — R$ {pixTotal.toFixed(2).replace(".", ",")}
                </button>
                <button
                  className="h-11 w-full rounded border text-sm font-semibold transition hover:bg-[#fff4f2]"
                  style={{ borderColor: "#EE4D2D", color: "#EE4D2D" }}
                >
                  Outras Formas de Pagamento
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}
