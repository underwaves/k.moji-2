import type { Metadata } from "next";
import { GroupsGallery } from "@/components/site/GroupsGallery";
import { getGroupCategories, getPublishedGroups } from "@/lib/data";

export const metadata: Metadata = {
  title: "ตัวอย่างกลุ่มและคลังไฟล์ (Group Showcase)",
  description: "รวมภาพตัวอย่างกลุ่มบริการและคลังไฟล์ Google Drive คลิกดูภาพเพื่อเปิดป้อปอัพและลิงก์ Drive",
};

export default async function GroupsPage() {
  const [categories, groups] = await Promise.all([getGroupCategories(), getPublishedGroups()]);

  return (
    <div className="container-x pt-8 pb-20 md:pt-12">
      <GroupsGallery groups={groups} categories={categories} />
    </div>
  );
}
