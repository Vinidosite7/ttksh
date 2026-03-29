"use client";

import Link from "next/link";
import { Search, ShoppingCart, User, ChevronLeft } from "lucide-react";
import { useState } from "react";
import { useCartStore } from "@/lib/cart-store";
import { CartDrawer } from "./cart-drawer";
import { PixModal } from "./pix-modal";

export function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const { openCart, getItemCount } = useCartStore();
  const itemCount = getItemCount();

  return (
    <>
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        {/* Main header */}
        <div className="mx-auto max-w-[980px] px-4 py-3">
          <div className="flex items-center gap-3">
            {/* Back arrow (mobile) */}
            <button className="text-[#EE4D2D] md:hidden">
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Search bar */}
            <div className="flex flex-1 items-center gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#757575]" />
                <input
                  type="text"
                  placeholder="Pesquisar"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-10 w-full rounded-sm border border-[#e8e8e8] bg-[#f5f5f5] pl-9 pr-3 text-sm text-[#212121] placeholder:text-[#bdbdbd] focus:border-[#EE4D2D] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* Icons */}
            <button className="text-[#757575] hover:text-[#EE4D2D] transition-colors">
              <User className="h-6 w-6" />
            </button>
            <button
              onClick={openCart}
              className="relative text-[#757575] hover:text-[#EE4D2D] transition-colors"
            >
              <ShoppingCart className="h-6 w-6" />
              {itemCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#EE4D2D] px-1 text-[10px] font-bold text-white">
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <CartDrawer />
      <PixModal />
    </>
  );
}
