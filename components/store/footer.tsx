import Link from "next/link";
import { Facebook, Instagram, Youtube, QrCode, Truck, Shield, CreditCard } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[#e8e8e8]" style={{ backgroundColor: "#f5f5f5" }}>
      {/* Trust badges */}
      <div className="bg-white border-b border-[#e8e8e8]">
        <div className="mx-auto max-w-[980px] px-4 py-4">
          <div className="flex flex-wrap items-center justify-center gap-8 text-xs text-[#757575]">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5" style={{ color: "#26AA99" }} />
              <span>Compra 100% Segura</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="h-5 w-5 text-[#EE4D2D]" />
              <span>Frete Grátis acima de R$ 199</span>
            </div>
            <div className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-[#EE4D2D]" />
              <span>Parcelamento em até 12x</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto max-w-[980px] px-4 py-8">
        <div className="grid gap-6 text-xs sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="mb-3 text-[11px] font-bold uppercase text-[#212121]">Atendimento</h3>
            <ul className="space-y-2">
              {["Central de Ajuda", "Como Comprar", "Pagamento", "Envio", "Devolução e Reembolso", "Fale Conosco"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-[#757575] hover:text-[#EE4D2D] transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-[11px] font-bold uppercase text-[#212121]">Sobre Nós</h3>
            <ul className="space-y-2">
              {["Quem Somos", "Carreiras", "Políticas", "Privacidade", "Termos de Serviço"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-[#757575] hover:text-[#EE4D2D] transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-[11px] font-bold uppercase text-[#212121]">Pagamento</h3>
            <div className="flex flex-wrap gap-1.5">
              {["VISA", "MASTER", "ELO", "PIX", "BOLETO"].map((pay) => (
                <div key={pay} className="flex h-7 items-center justify-center rounded bg-white border border-[#e8e8e8] px-2">
                  <span className="text-[9px] font-bold text-[#757575]">{pay}</span>
                </div>
              ))}
            </div>
            <h3 className="mb-2 mt-4 text-[11px] font-bold uppercase text-[#212121]">Siga-nos</h3>
            <div className="flex gap-2">
              <Link href="#" className="text-[#757575] hover:text-[#EE4D2D]"><Facebook className="h-5 w-5" /></Link>
              <Link href="#" className="text-[#757575] hover:text-[#EE4D2D]"><Instagram className="h-5 w-5" /></Link>
              <Link href="#" className="text-[#757575] hover:text-[#EE4D2D]"><Youtube className="h-5 w-5" /></Link>
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-[11px] font-bold uppercase text-[#212121]">Baixe o App</h3>
            <div className="flex gap-2">
              <div className="flex h-12 w-12 items-center justify-center rounded bg-white border border-[#e8e8e8]">
                <QrCode className="h-8 w-8 text-[#212121]" />
              </div>
              <div className="flex flex-col gap-1 justify-center">
                <div className="flex h-[22px] items-center rounded px-2" style={{ backgroundColor: "#212121" }}>
                  <span className="text-[9px] font-medium text-white">App Store</span>
                </div>
                <div className="flex h-[22px] items-center rounded px-2" style={{ backgroundColor: "#212121" }}>
                  <span className="text-[9px] font-medium text-white">Google Play</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-[#e8e8e8] bg-white py-3">
        <div className="mx-auto max-w-[980px] px-4 text-center text-[10px] text-[#bdbdbd]">
          <p>MegaShop Brasil — CNPJ: 12.345.678/0001-00 — Av. Paulista, 1000, São Paulo/SP</p>
          <p className="mt-1">© 2024 MegaShop. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
