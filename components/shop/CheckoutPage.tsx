"use client";

import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BUY_NOW_KEY, OrderForm, type OrderLine } from "@/components/shop/OrderForm";
import { useCart } from "@/lib/cart";

/**
 * Page de commande.
 * - /checkout?panier=1 : les articles du panier (vidé après la commande) ;
 * - /checkout : le produit choisi avec « Commander » sur sa fiche (gardé le temps de la session).
 */
export function CheckoutPage({ fromCart }: { fromCart: boolean }) {
  const { items, ready, clear } = useCart();
  const [buyNow, setBuyNow] = useState<OrderLine[] | null | undefined>(undefined);

  useEffect(() => {
    if (fromCart) return;
    try {
      const saved = sessionStorage.getItem(BUY_NOW_KEY);
      setBuyNow(saved ? (JSON.parse(saved) as OrderLine[]) : null);
    } catch {
      setBuyNow(null);
    }
  }, [fromCart]);

  const cartLines: OrderLine[] = items.map((i) => ({
    productId: i.productId,
    name: i.name,
    image: i.image,
    price: i.price,
    compareAt: i.compareAt,
    quantity: i.quantity,
    size: i.size,
    sizable: i.sizable,
    paidShipping: i.paidShipping,
  }));

  // Sans produit « Commander » mémorisé, on reprend le panier
  const useCartLines = fromCart || buyNow === null;
  const loading = useCartLines ? !ready : buyNow === undefined;
  const lines = useCartLines ? cartLines : buyNow ?? [];

  if (loading) return <div className="min-h-[50vh]" aria-busy="true" />;

  if (!lines.length) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
        <ShoppingBag className="h-10 w-10 text-or-500" strokeWidth={1} />
        <p className="mt-6 font-serif text-3xl text-bordeaux-900">Aucun article à commander</p>
        <p className="mt-3 text-[15px] text-taupe">Choisissez une création pour passer commande.</p>
        <Link href="/boutique" className="btn-primary mt-8">
          Découvrir la joaillerie
        </Link>
      </div>
    );
  }

  return (
    <OrderForm
      lines={lines}
      onOrdered={() => {
        if (useCartLines) clear();
        try {
          sessionStorage.removeItem(BUY_NOW_KEY);
        } catch {}
      }}
    />
  );
}
