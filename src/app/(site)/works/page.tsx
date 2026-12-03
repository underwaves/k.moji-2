import type { Metadata } from "next";
import { WorksGallery } from "@/components/site/WorksGallery";
import { getPublishedWorks, getSettings, getWorkCategories } from "@/lib/data";
import { resolvePaymentConfig, resolveSiteTexts } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "สินค้า & ผลงาน (Products & Works)",
  description: "เลือกดูสินค้า ไซส์ รายละเอียด พร้อมสั่งซื้อ แนบสลิป และกรอกที่อยู่จัดส่งได้ทันที",
};

export default async function WorksPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const [{ category }, categories, works, settings] = await Promise.all([
    searchParams,
    getWorkCategories(),
    getPublishedWorks(),
    getSettings(),
  ]);

  const payment = resolvePaymentConfig(settings.paymentConfig);
  const siteTexts = resolveSiteTexts(settings.siteTexts);

  return (
    <div className="container-x pb-20">
      <WorksGallery
        works={works}
        categories={categories}
        initialSlug={category}
        payment={payment}
        siteTexts={siteTexts}
      />
    </div>
  );
}
