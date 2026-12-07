import type { Metadata } from "next";
import "./globals.css";
import { DemoBanner, Nav } from "@/components/ui";
import { BRAND } from "@/config";
import Link from "next/link";

export const metadata: Metadata = {
  title: `${BRAND.name} — Launch memecoins on GIWA Sepolia`,
  description:
    "NadPad is a memecoin launchpad on GIWA Sepolia testnet, built with the Ammora SDK 0.3.9. Discover, create, trade, graduate and manage liquidity.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <DemoBanner />
        <Nav />
        <main style={{ maxWidth: 1080, margin: "0 auto", padding: "24px 20px 60px" }}>
          {children}
        </main>
        <footer
          style={{
            borderTop: "1px solid #e5e7eb",
            padding: "16px 20px",
            fontSize: 12,
            color: "#6b7280",
            textAlign: "center",
          }}
        >
          {BRAND.name} · Built with @ammora-protocol/sdk 0.3.9 on GIWA Sepolia
          (chain 91342) · Testnet only — never use real funds ·{" "}
          <Link href="/terms" style={{ color: "#6b7280" }}>
            Terms
          </Link>{" "}
          ·{" "}
          <Link href="/privacy" style={{ color: "#6b7280" }}>
            Privacy
          </Link>
        </footer>
      </body>
    </html>
  );
}
