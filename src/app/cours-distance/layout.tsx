import type { Metadata } from "next";
import { MetaPixel } from "@/components/analytics/MetaPixel";

export const metadata: Metadata = {
  title: "Cours à distance Maître Mohssine — Black Friday 500 DH",
  description:
    "Black Friday : cours à distance 1ère Bac à 500 DH au lieu de 1200 DH. Pack Français, Maths et matières littéraires — valable jusqu’au 08 décembre.",
  openGraph: {
    title: "Black Friday — Cours à distance Maître Mohssine",
    description:
      "Super promo 1 Bac : 500 DH au lieu de 1200 DH. الجهوي في الجيب — offre jusqu’au 08 décembre.",
    url: "https://www.maitremohssine.com/cours-distance",
    images: [
      {
        url: "/images/black-friday-1bac-popup.png",
        width: 819,
        height: 1024,
        alt: "Black Friday Super Promo 1 Bac — cours à distance Maître Mohssine 500 DH",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Black Friday — Cours à distance 500 DH",
    description: "Offre 1ère Bac : 500 DH au lieu de 1200 DH, valable jusqu’au 08 décembre.",
    images: ["/images/black-friday-1bac-popup.png"],
  },
};

export default function RemoteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <MetaPixel />
      {children}
    </>
  );
}
