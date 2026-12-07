import { Card, PageHeader, Stat, TokenRow, WalletNotice, FeeNote, ProgressBar, shortAddr, ScenarioSelector, TradePanel } from "@/components/ui";

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy (DEMO)" subtitle="What NadPad stores, and what it never touches." />
      <Card title="Local-only in DEMO mode">
        <p style={{ fontSize: 14 }}>Watchlist entries, creation drafts and display settings are stored in your own browser (local storage). Nothing is uploaded in DEMO mode.</p>
      </Card>
      <Card title="Never collected">
        <p style={{ fontSize: 14 }}>NadPad never asks for, stores or transmits seed phrases, private keys or keystore files. Wallet connection, when configured, happens through your wallet provider only.</p>
      </Card>
      <Card title="Public chain data">
        <p style={{ fontSize: 14 }}>In GIWA mode, token and transaction data is read from the public GIWA Sepolia chain and its explorer. On-chain activity is public by nature.</p>
      </Card>
    </>
  );
}
