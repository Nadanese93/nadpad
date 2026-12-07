import { Card, PageHeader, Stat, TokenRow, WalletNotice, FeeNote, ProgressBar, shortAddr, ScenarioSelector, TradePanel } from "@/components/ui";

export default function TermsPage() {
  return (
    <>
      <PageHeader title="Terms of use (DEMO)" subtitle="NadPad is a testnet demonstration built with the Ammora SDK." />
      <Card title="Testnet only">
        <p style={{ fontSize: 14 }}>NadPad operates on GIWA Sepolia testnet (chain ID 91342). All assets are test assets with no monetary value. Never send real funds to any address shown in this demo.</p>
      </Card>
      <Card title="No financial advice">
        <p style={{ fontSize: 14 }}>Nothing on NadPad is investment advice. Memecoins are high-risk; sample prices and APY figures in DEMO mode are fictional.</p>
      </Card>
      <Card title="Wallet and signing">
        <p style={{ fontSize: 14 }}>Your wallet is the only component allowed to sign and submit transactions. NadPad never asks for a seed phrase or private key. Live actions always show a review screen before any wallet confirmation is requested.</p>
      </Card>
      <Card title="Blocked policy">
        <p style={{ fontSize: 14 }}>Config #6 (GIWA registry 0x6d04…0b0aF9, config 6) is blocked for new launches. Config #10 is not an automatic replacement.</p>
      </Card>
    </>
  );
}
