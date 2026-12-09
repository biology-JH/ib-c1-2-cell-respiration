import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "C1.2 Cell Respiration · Interactive IB Biology Lab",
  description:
    "A virtual respirometer and interactive pathway map for IB Biology Topic C1.2 (first assessment 2025). Explore glycolysis, the link reaction, the Krebs cycle, the electron transport chain, anaerobic respiration and IA-ready trial data in SL and HL modes.",
  keywords: [
    "IB Biology",
    "C1.2 Cell Respiration",
    "respirometer",
    "glycolysis",
    "Krebs cycle",
    "electron transport chain",
    "chemiosmosis",
    "anaerobic respiration",
    "IB 2025",
  ],
  authors: [{ name: "Ms. Joyce Ho" }],
  openGraph: {
    title: "C1.2 Cell Respiration · Interactive IB Biology Lab",
    description:
      "Set the conditions, run the respirometer and follow carbon through glycolysis, the Krebs cycle and the ETC. Built for the IB Biology 2025 guide, SL and HL.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f3ec",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
