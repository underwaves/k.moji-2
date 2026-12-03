import type { Metadata } from "next";
import { PaymentCard } from "@/components/site/PaymentCard";
import { getContactChannels, getSettings } from "@/lib/data";
import { DEFAULT_LAO_THAI_EXCHANGE_CONFIG, resolvePaymentConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "แลกเงิน ลาว-ไทย",
  description: "บริการแลกเงิน ลาว-ไทย โน้ตสลิป คิวอาร์ และเลขบัญชีสำหรับโอนเงิน",
};

export default async function GroupsPage() {
  const [settings, channels] = await Promise.all([getSettings(), getContactChannels()]);
  const payment = resolvePaymentConfig(
    settings.laoThaiExchangeConfig,
    DEFAULT_LAO_THAI_EXCHANGE_CONFIG,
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
