import type { Metadata } from "next";
import { PaymentCard } from "@/components/site/PaymentCard";
import { getContactChannels, getSettings } from "@/lib/data";
import { DEFAULT_THAI_LAO_EXCHANGE_CONFIG, resolvePaymentConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "แลกเงินไทย-ลาว",
  description: "บริการแลกเงินไทย-ลาว โน้ตสลิป คิวอาร์ และเลขบัญชีสำหรับโอนเงิน",
};

export default async function ExchangePage() {
  const [settings, channels] = await Promise.all([getSettings(), getContactChannels()]);
  const payment = resolvePaymentConfig(
    settings.thaiLaoExchangeConfig,
    DEFAULT_THAI_LAO_EXCHANGE_CONFIG,
  );

  return (
    <div className="container-x pb-24">
      <PaymentCard
        shopName={settings.shopName}
        logoKey={settings.logoKey}
        payment={payment}
        channels={channels}
      />
    </div>
  );
}
