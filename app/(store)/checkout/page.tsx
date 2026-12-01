import type { Metadata } from "next";
import { CheckoutPage } from "@/components/shop/CheckoutPage";

export const metadata: Metadata = { title: "Commande", robots: { index: false } };

export default async function Checkout({ searchParams }: { searchParams: Promise<{ panier?: string }> }) {
  const { panier } = await searchParams;
  return (
    <div className="container py-10 md:py-14">
      <div className="mb-10 text-center">
        <p className="eyebrow text-or-700">Paiement à la livraison</p>
        <h1 className="display mt-3 text-[38px] text-bordeaux-900 md:text-[52px]">Finaliser ma commande</h1>
        <p dir="rtl" lang="ar" className="mt-2 text-[17px] font-semibold text-bordeaux-900">
          إتمام الطلب
        </p>
        <div className="gold-rule mt-5" />
      </div>
      <CheckoutPage fromCart={panier === "1"} />
    </div>
  );
}
