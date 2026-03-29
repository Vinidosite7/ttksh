import Link from "next/link";
import Image from "next/image";
import { ChevronRight, MessageCircle, Users } from "lucide-react";
import { Header } from "@/components/store/header";
import { Footer } from "@/components/store/footer";
import { ProductCard } from "@/components/store/product-card";
import { products, categories } from "@/lib/data";

export default function HomePage() {
  const topProducts = products.slice(0, 3);
  const allProducts = products.slice(0, 20);

  const categoryImages: Record<string, string> = {
    eletronicos: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=120&h=120&fit=crop",
    cozinha: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=120&h=120&fit=crop",
    casa: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=120&h=120&fit=crop",
    informatica: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=120&h=120&fit=crop",
    celulares: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=120&h=120&fit=crop",
    eletrodomesticos: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=120&h=120&fit=crop",
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f5f5f5" }}>
      <Header />

      <main className="mx-auto max-w-[980px] px-0 pb-8">

        {/* ── STORE PROFILE ── */}
        <section className="bg-white px-4 py-4 mb-2">
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div className="relative shrink-0">
              <div className="h-[60px] w-[60px] overflow-hidden rounded-full border-2 border-[#EE4D2D]">
                <Image
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=120&h=120&fit=crop"
                  alt="MegaShop Oficial"
                  width={60}
                  height={60}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <h1 className="text-[15px] font-semibold text-[#212121] truncate">MegaShop Oficial</h1>
              <p className="text-xs text-[#757575] mt-0.5">
                {products.reduce((sum, p) => sum + p.sold, 0).toLocaleString("pt-BR")} vendido(s)
              </p>
            </div>

            {/* Buttons */}
            <div className="flex gap-2 shrink-0">
              <button
                className="flex items-center gap-1 rounded px-3 py-1.5 text-xs font-semibold text-white"
                style={{ backgroundColor: "#EE4D2D" }}
              >
                <Users className="h-3 w-3" />
                Seguir
              </button>
              <button className="flex items-center gap-1 rounded border border-[#e8e8e8] px-3 py-1.5 text-xs font-semibold text-[#757575] hover:border-[#EE4D2D] hover:text-[#EE4D2D] transition-colors">
                <MessageCircle className="h-3 w-3" />
                Mensagem
              </button>
            </div>
          </div>
        </section>

        {/* ── CUPONS ── */}
        <section className="bg-white px-4 py-3 mb-2">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {/* Cupom 1 */}
            <div className="flex items-center justify-between rounded border border-[#e8e8e8] bg-[#fff9f8] p-2.5">
              <div>
                <p className="text-[12px] font-semibold text-[#EE4D2D]">Frete grátis</p>
                <p className="text-[10px] text-[#757575]">Sem gasto mínimo</p>
              </div>
              <button
                className="shrink-0 rounded px-2 py-1 text-[10px] font-bold text-white"
                style={{ backgroundColor: "#EE4D2D" }}
              >
                Resgatar
              </button>
            </div>

            {/* Cupom 2 */}
            <div className="flex items-center justify-between rounded border border-[#e8e8e8] bg-[#fff9f8] p-2.5">
              <div>
                <p className="text-[12px] font-semibold text-[#EE4D2D]">Até 85% OFF</p>
                <p className="text-[10px] text-[#757575]">Em produtos selecionados</p>
              </div>
              <button
                className="shrink-0 rounded px-2 py-1 text-[10px] font-bold text-white"
                style={{ backgroundColor: "#EE4D2D" }}
              >
                Resgatar
              </button>
            </div>

            {/* Cupom 3 */}
            <div className="hidden sm:flex items-center justify-between rounded border border-[#e8e8e8] bg-[#fff9f8] p-2.5">
              <div>
                <p className="text-[12px] font-semibold text-[#EE4D2D]">R$ 15 OFF</p>
                <p className="text-[10px] text-[#757575]">Min. R$ 80 em compras</p>
              </div>
              <button
                className="shrink-0 rounded px-2 py-1 text-[10px] font-bold text-white"
                style={{ backgroundColor: "#EE4D2D" }}
              >
                Resgatar
              </button>
            </div>
          </div>
        </section>

        {/* ── TABS NAV ── */}
        <section className="sticky top-[56px] z-40 bg-white shadow-sm mb-2">
          <div className="flex items-center border-b border-[#e8e8e8]">
            <Link
              href="/"
              className="relative px-5 py-3 text-sm font-semibold text-[#EE4D2D] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#EE4D2D]"
            >
              Página inicial
            </Link>
            <Link
              href="/produtos"
              className="px-5 py-3 text-sm font-medium text-[#757575] hover:text-[#EE4D2D] transition-colors"
            >
              Produtos
            </Link>
            <Link
              href="/produtos"
              className="px-5 py-3 text-sm font-medium text-[#757575] hover:text-[#EE4D2D] transition-colors"
            >
              Categorias
            </Link>
          </div>
        </section>

        {/* ── PRINCIPAIS PRODUTOS (TOP 1/2/3) ── */}
        <section className="bg-white px-4 py-4 mb-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-[#212121]">Principais produtos</h2>
            <Link
              href="/produtos"
              className="flex items-center gap-0.5 text-xs text-[#EE4D2D] hover:underline"
            >
              Ver todos <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {topProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} topRank={i + 1} />
            ))}
          </div>
        </section>

        {/* ── CATEGORIAS ── */}
        <section className="bg-white px-4 py-4 mb-2">
          <h2 className="text-sm font-semibold text-[#212121] mb-3">Categorias</h2>
          <div className="grid grid-cols-4 gap-3 sm:grid-cols-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/produtos?categoria=${category.slug}`}
                className="flex flex-col items-center gap-1.5 group"
              >
                <div className="h-14 w-14 overflow-hidden rounded-full border-2 border-[#e8e8e8] group-hover:border-[#EE4D2D] transition-colors">
                  <Image
                    src={categoryImages[category.slug] || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=120&h=120&fit=crop"}
                    alt={category.name}
                    width={56}
                    height={56}
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="text-center text-[11px] text-[#757575] group-hover:text-[#EE4D2D] transition-colors leading-tight">
                  {category.name}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* ── ALL PRODUCTS GRID ── */}
        <section className="mb-2">
          <div className="bg-white px-4 py-3 mb-0.5 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#212121]">Todos os produtos</h2>
            <Link
              href="/produtos"
              className="flex items-center gap-0.5 text-xs text-[#EE4D2D] hover:underline"
            >
              Ver mais <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Horizontal divider com gradiente */}
          <div className="h-0.5 w-full" style={{ background: "linear-gradient(90deg, #EE4D2D 0%, #FF7643 100%)" }} />

          <div className="grid grid-cols-2 gap-0.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {allProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* ── LOAD MORE ── */}
        <div className="py-4 text-center">
          <Link
            href="/produtos"
            className="inline-block rounded px-8 py-2.5 text-sm font-medium text-[#EE4D2D] border border-[#EE4D2D] hover:bg-[#EE4D2D] hover:text-white transition-colors"
          >
            Ver mais produtos
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
