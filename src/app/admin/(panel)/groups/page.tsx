import { AdminPageHeader } from "@/components/admin/AdminUi";
import { ExchangeConfigEditor } from "@/components/admin/ExchangeConfigEditor";
import { getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminGroupsPage() {
  const settings = await getSettings();

  return (
    <div className="max-w-5xl">
      <AdminPageHeader
        eyebrow="Currency Exchange"
        title="จัดการหน้าแลกเงิน (ลาว-ไทย & ไทย-ลาว)"
        description="แก้ไขข้อความ โน้ตสลิป คิวอาร์โค้ด เลขบัญชี และข้อตกลงสำหรับหน้าแลกเงิน ลาว-ไทย (/groups) และหน้าแลกเงินไทย-ลาว (/exchange)"
      />
      <ExchangeConfigEditor
        laoThaiRaw={settings.laoThaiExchangeConfig}
        thaiLaoRaw={settings.thaiLaoExchangeConfig}
      />
    </div>
  );
}
