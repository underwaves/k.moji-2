import type { Metadata } from "next";
import { WorksGallery } from "@/components/site/WorksGallery";
import { getPublishedWorks, getWorkCategories } from "@/lib/data";

export const metadata: Metadata = {
  title: "ตัวอย่างผลงาน (Work Showcase)",
  description: "แกลเลอรีตัวอย่างผลงานตัดต่อวิดีโอ แต่งภาพ กราฟิก และงานดิจิทัลคุณภาพสูงของร้าน",
};

export default async function WorksPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const [{ category }, categories, works] = await Promise.all([
    searchParams,
    getWorkCategories(),
    getPublishedWorks(),
  ]);

  return (
    <div className="container-x pt-8 pb-20 md:pt-12">
      <WorksGallery works={works} categories={categories} initialSlug={category} />
    </div>
  );
}
