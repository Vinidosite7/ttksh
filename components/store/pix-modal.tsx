"use client";

import { useEffect, useState } from "react";
import { X, Copy, Check, Clock, QrCode, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/cart-store";
import { formatPrice } from "@/lib/data";

export function PixModal() {
  const { isPixModalOpen, closePixModal, getPixTotal, clearCart } = useCartStore();
  const [copied, setCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutes

  const pixTotal = getPixTotal();
  const pixCode = `00020126580014br.gov.bcb.pix0136${Math.random().toString(36).substring(2, 38)}520400005303986540${pixTotal.toFixed(2)}5802BR5925MEGASHOP COMERCIO LTDA6009SAO PAULO62070503***6304`;

  useEffect(() => {
    if (!isPixModalOpen) {
      setTimeLeft(30 * 60);
      setCopied(false);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPixModalOpen]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(pixCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const handleConfirmPayment = () => {
    clearCart();
    closePixModal();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  if (!isPixModalOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
        onClick={closePixModal}
      />

      {/* Modal */}
      <div className="fixed left-1/2 top-1/2 z-[60] w-full max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-card p-6 shadow-2xl">
        {/* Close button */}
        <button
          onClick={closePixModal}
          className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-card-foreground"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
            <QrCode className="h-8 w-8 text-success" />
          </div>
          <h2 className="text-xl font-bold text-card-foreground">Pagar com PIX</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Escaneie o QR Code ou copie o código
          </p>
        </div>

        {/* Timer */}
        <div className="mb-6 flex items-center justify-center gap-2 rounded-lg bg-muted p-3">
          <Clock className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium text-card-foreground">
            Expira em:{" "}
            <span className={timeLeft < 300 ? "text-destructive" : "text-primary"}>
              {formatTime(timeLeft)}
            </span>
          </span>
        </div>

        {/* QR Code placeholder */}
        <div className="mb-6 flex justify-center">
          <div className="relative rounded-xl border-2 border-border bg-background p-4">
            <div className="grid h-48 w-48 grid-cols-8 gap-1">
              {Array.from({ length: 64 }).map((_, i) => (
                <div
                  key={i}
                  className={`rounded-sm ${
                    Math.random() > 0.5 ? "bg-foreground" : "bg-transparent"
                  }`}
                />
              ))}
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="rounded-lg bg-card p-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                  <span className="text-lg font-bold text-primary-foreground">M</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Amount */}
        <div className="mb-6 rounded-xl bg-success/10 p-4 text-center">
          <span className="text-sm text-success">Valor com 5% de desconto</span>
          <p className="text-3xl font-bold text-success">{formatPrice(pixTotal)}</p>
        </div>

        {/* PIX Code */}
        <div className="mb-6">
          <label className="mb-2 block text-sm font-medium text-card-foreground">
            Código PIX Copia e Cola
          </label>
          <div className="flex gap-2">
            <div className="flex-1 overflow-hidden rounded-lg border border-border bg-muted p-3">
              <p className="truncate text-xs text-muted-foreground">{pixCode}</p>
            </div>
            <Button
              onClick={handleCopy}
              className={`min-w-[120px] ${
                copied
                  ? "bg-success text-success-foreground hover:bg-success/90"
                  : "bg-primary text-primary-foreground hover:bg-accent"
              }`}
            >
              {copied ? (
                <>
                  <Check className="mr-2 h-4 w-4" />
                  Copiado!
                </>
              ) : (
                <>
                  <Copy className="mr-2 h-4 w-4" />
                  Copiar
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Instructions */}
        <div className="mb-6 rounded-lg border border-border bg-background p-4">
          <h3 className="mb-3 flex items-center gap-2 font-medium text-card-foreground">
            <ShieldCheck className="h-5 w-5 text-success" />
            Como pagar
          </h3>
          <ol className="space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                1
              </span>
              Abra o app do seu banco ou carteira digital
            </li>
            <li className="flex gap-2">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                2
              </span>
              Escolha pagar via PIX com QR Code ou código
            </li>
            <li className="flex gap-2">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                3
              </span>
              Confirme as informações e finalize o pagamento
            </li>
          </ol>
        </div>

        {/* Confirm button */}
        <Button
          onClick={handleConfirmPayment}
          className="h-12 w-full bg-success text-success-foreground hover:bg-success/90"
        >
          Já fiz o pagamento
        </Button>
      </div>
    </>
  );
}
