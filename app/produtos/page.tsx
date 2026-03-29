"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ChevronRight, SlidersHorizontal, X, Star, ChevronDown } from "lucide-react";
import { Header } from "@/components/store/header";
import { Footer } from "@/components/store/footer";
import { ProductCard } from "@/components/store/product-card";
import { products, categories } from "@/lib/data";

type SortOption = "relevant" | "newest" | "bestseller" | "price_asc" | "price_desc";

function ProductsContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("categoria");

  const [selectedCategory, setSelectedCategory] = useState<string | null>(categoryParam);
  const [sortBy, setSortBy] = useState<SortOption>("relevant");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
  const [showFilters, setShowFilters] = useState(false);
  const [ratingFilter, setRatingFilter] = useState<number | null>(null);

  const filteredProducts = useMemo(() => {
    let result = [...products];
    if (selectedCategory) result = result.filter((p) => p.categorySlug === selectedCategory);
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (ratingFilter) result = result.filter((p) => p.rating >= ratingFilter);
    switch (sortBy) {
      case "newest": result.sort((a, b) => parseInt(b.id) - parseInt(a.id)); break;
      case "bestseller": result.sort((a, b) => b.sold - a.sold); break;
      case "price_asc": result.sort((a, b) => a.price - b.price); break;
      case "price_desc": result.sort((a, b) => b.price - a.price); break;
      default: result.sort((a, b) => b.rating * b.sold - a.rating * a.sold);
    }
    return result;
  }, [selectedCategory, sortBy, priceRange, ratingFilter]);

  const currentCategory = categories.find((c) => c.slug === selectedCategory);

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f5f5f5" }}>
      <Header />

      <main className="mx-auto max-w-[980px] px-0 pb-8">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-[#e8e8e8] px-4 py-2">
          <div className="flex items-center gap-1 text-xs text-[#757575]">
            <Link href="/" className="hover:text-[#EE4D2D]">Loja</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-[#212121]">
              {currentCategory ? currentCategory.name : "Todos os Produtos"}
            </span>
          </div>
        </div>

        <div className="flex gap-2 mt-2 px-2">
          {/* Sidebar - Desktop */}
          <aside className="hidden w-[160px] shrink-0 lg:block">
            <div className="bg-white p-3">
              <h3 className="mb-2 text-xs font-semibold text-[#212121] uppercase">Categoria</h3>
              <div className="flex flex-col gap-0.5">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`rounded px-2 py-1.5 text-left text-xs transition ${
                    !selectedCategory
                      ? "bg-[#fff4f2] text-[#EE4D2D] font-semibold"
                      : "text-[#757575] hover:text-[#EE4D2D]"
                  }`}
                >
                  Todos
                </button>
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.slug)}
                    className={`rounded px-2 py-1.5 text-left text-xs transition ${
                      selectedCategory === category.slug
                        ? "bg-[#fff4f2] text-[#EE4D2D] font-semibold"
                        : "text-[#757575] hover:text-[#EE4D2D]"
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>

              <div className="mt-4 border-t border-[#e8e8e8] pt-3">
                <h3 className="mb-2 text-xs font-semibold text-[#212121] uppercase">Preço</h3>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      placeholder="Min"
                      value={priceRange[0] || ""}
                      onChange={(e) => setPriceRange([Number(e.target.value) || 0, priceRange[1]])}
                      className="h-7 w-full rounded border border-[#e8e8e8] bg-[#f5f5f5] px-2 text-xs focus:border-[#EE4D2D] focus:outline-none"
                    />
                    <span className="text-[#bdbdbd] text-xs">-</span>
                    <input
                      type="number"
                      placeholder="Max"
                      value={priceRange[1] || ""}
                      onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value) || 2000])}
                      className="h-7 w-full rounded border border-[#e8e8e8] bg-[#f5f5f5] px-2 text-xs focus:border-[#EE4D2D] focus:outline-none"
                    />
                  </div>
                  <button
                    className="h-7 w-full rounded text-xs font-semibold text-white"
                    style={{ backgroundColor: "#EE4D2D" }}
                  >
                    Aplicar
                  </button>
                </div>
              </div>

              <div className="mt-4 border-t border-[#e8e8e8] pt-3">
                <h3 className="mb-2 text-xs font-semibold text-[#212121] uppercase">Avaliação</h3>
                <div className="flex flex-col gap-0.5">
                  {[5, 4, 3].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => setRatingFilter(ratingFilter === rating ? null : rating)}
                      className={`flex items-center gap-1 rounded px-2 py-1.5 text-xs transition ${
                        ratingFilter === rating ? "bg-[#fff4f2] text-[#EE4D2D]" : "text-[#757575] hover:text-[#EE4D2D]"
                      }`}
                    >
                      <div className="flex">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`h-3 w-3 ${i < rating ? "fill-yellow-400 text-yellow-400" : "text-[#e8e8e8]"}`} />
                        ))}
                      </div>
                      <span>ou mais</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Sort bar */}
            <div className="bg-white px-3 py-2 mb-0.5 flex flex-wrap items-center gap-2">
              <span className="text-xs text-[#757575]">Ordenar por</span>
              {(["relevant", "newest", "bestseller"] as SortOption[]).map((opt) => {
                const labels: Record<SortOption, string> = {
                  relevant: "Relevantes",
                  newest: "Mais Recentes",
                  bestseller: "Mais Vendidos",
                  price_asc: "Preço",
                  price_desc: "Preço",
                };
                return (
                  <button
                    key={opt}
                    onClick={() => setSortBy(opt)}
                    className={`rounded px-3 py-1 text-xs transition ${
                      sortBy === opt
                        ? "text-white"
                        : "bg-[#f5f5f5] text-[#757575] hover:text-[#EE4D2D]"
                    }`}
                    style={sortBy === opt ? { backgroundColor: "#EE4D2D" } : {}}
                  >
                    {labels[opt]}
                  </button>
                );
              })}
              <button
                onClick={() => setSortBy(sortBy === "price_asc" ? "price_desc" : "price_asc")}
                className={`flex items-center gap-0.5 rounded px-3 py-1 text-xs transition ${
                  sortBy === "price_asc" || sortBy === "price_desc"
                    ? "text-white"
                    : "bg-[#f5f5f5] text-[#757575]"
                }`}
                style={sortBy === "price_asc" || sortBy === "price_desc" ? { backgroundColor: "#EE4D2D" } : {}}
              >
                Preço
                <ChevronDown className={`h-3 w-3 transition-transform ${sortBy === "price_desc" ? "rotate-180" : ""}`} />
              </button>

              <button
                onClick={() => setShowFilters(true)}
                className="ml-auto flex items-center gap-1 rounded bg-[#f5f5f5] px-3 py-1 text-xs text-[#757575] lg:hidden"
              >
                <SlidersHorizontal className="h-3 w-3" />
                Filtrar
              </button>

              <span className="ml-auto hidden text-xs text-[#757575] lg:block">
                {filteredProducts.length} produto(s)
              </span>
            </div>

            {/* Active filters */}
            {(selectedCategory || ratingFilter) && (
              <div className="mb-1 flex flex-wrap items-center gap-1 bg-white px-3 py-2">
                <span className="text-xs text-[#757575]">Filtros:</span>
                {selectedCategory && (
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className="flex items-center gap-1 rounded-full bg-[#fff4f2] px-2 py-0.5 text-xs text-[#EE4D2D]"
                  >
                    {currentCategory?.name} <X className="h-3 w-3" />
                  </button>
                )}
                {ratingFilter && (
                  <button
                    onClick={() => setRatingFilter(null)}
                    className="flex items-center gap-1 rounded-full bg-[#fff4f2] px-2 py-0.5 text-xs text-[#EE4D2D]"
                  >
                    {ratingFilter}+ estrelas <X className="h-3 w-3" />
                  </button>
                )}
              </div>
            )}

            {/* Products */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 gap-0.5 sm:grid-cols-3 md:grid-cols-4">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white py-16 text-center">
                <p className="text-[#757575]">Nenhum produto encontrado.</p>
                <button
                  className="mt-4 rounded border border-[#EE4D2D] px-4 py-1.5 text-sm text-[#EE4D2D] hover:bg-[#fff4f2]"
                  onClick={() => { setSelectedCategory(null); setPriceRange([0, 2000]); setRatingFilter(null); }}
                >
                  Limpar filtros
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Mobile Filters */}
      {showFilters && (
        <div className="fixed inset-0 z-50 bg-black/50 lg:hidden" onClick={() => setShowFilters(false)}>
          <div
            className="absolute bottom-0 left-0 right-0 max-h-[80vh] overflow-y-auto rounded-t-xl bg-white p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold text-[#212121]">Filtros</h3>
              <button onClick={() => setShowFilters(false)}>
                <X className="h-5 w-5 text-[#757575]" />
              </button>
            </div>
            <div className="mb-4">
              <h4 className="mb-2 text-sm font-semibold text-[#212121]">Categoria</h4>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`rounded-full px-3 py-1.5 text-xs ${!selectedCategory ? "text-white" : "bg-[#f5f5f5] text-[#757575]"}`}
                  style={!selectedCategory ? { backgroundColor: "#EE4D2D" } : {}}
                >
                  Todos
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`rounded-full px-3 py-1.5 text-xs ${selectedCategory === cat.slug ? "text-white" : "bg-[#f5f5f5] text-[#757575]"}`}
                    style={selectedCategory === cat.slug ? { backgroundColor: "#EE4D2D" } : {}}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
            <button
              className="w-full rounded py-2.5 text-sm font-semibold text-white"
              style={{ backgroundColor: "#EE4D2D" }}
              onClick={() => setShowFilters(false)}
            >
              Ver {filteredProducts.length} produto(s)
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" style={{ backgroundColor: "#f5f5f5" }} />}>
      <ProductsContent />
    </Suspense>
  );
}
