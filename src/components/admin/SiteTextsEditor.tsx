"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { StatusBanner } from "@/components/admin/AdminUi";
import type { SiteTextsConfig } from "@/db/schema";
import { saveSiteTextsAction } from "@/lib/admin/actions";
import type { ActionState } from "@/lib/admin/auth-actions";
import { DEFAULT_SITE_TEXTS, resolveSiteTexts } from "@/lib/site";

export function SiteTextsEditor({ initialTexts }: { initialTexts: SiteTextsConfig | null }) {
  const router = useRouter();
  const [texts, setTexts] = useState(() => resolveSiteTexts(initialTexts));
  const [status, setStatus] = useState<ActionState | null>(null);
  const [pending, startTransition] = useTransition();

  const updateDock = (
    key: "dockHome" | "dockPayment" | "dockCredit" | "dockWorks" | "dockExchange" | "dockContact",
    field: "label" | "tip",
    val: string,
  ) => {
    setTexts((prev) => ({
      ...prev,
      [key]: { ...prev[key], [field]: val },
    }));
  };

  const onSave = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    startTransition(async () => {
      const res = await saveSiteTextsAction(texts);
      setStatus(res);
      if (res.ok) router.refresh();
    });
  };

  const dockFields: {
    key: "dockHome" | "dockPayment" | "dockCredit" | "dockWorks" | "dockExchange" | "dockContact";
    route: string;
  }[] = [
    { key: "dockHome", route: "/" },
    { key: "dockPayment", route: "/payment" },
    { key: "dockCredit", route: "/credit" },
    { key: "dockWorks", route: "/works" },
    { key: "dockExchange", route: "/exchange" },
    { key: "dockContact", route: "/contact" },
  ];

  return (
    <form onSubmit={onSave} className="rounded-2xl border border-line bg-surface p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div>
          <h2 className="t-headline text-xl">แก้ไขข้อความทุกส่วนในเว็บ & เมนูลอย (Dock Menu)</h2>
          <p className="mt-1 text-xs text-muted">
            ปรับแก้ชื่อปุ่มบนแถบเมนูลอยด้านล่าง (ภาพที่ 2) และข้อความหัวข้อ/ปุ่มต่าง ๆ ทั่วทั้งเว็บไซต์ได้เองทั้งหมด
          </p>
        </div>
        <button
          type="button"
          onClick={() => setTexts(DEFAULT_SITE_TEXTS)}
          className="chip min-h-8 px-3 text-xs"
        >
          ↺ คืนค่าเริ่มต้น
        </button>
      </div>

      {status ? <StatusBanner state={status} /> : null}

      {/* Dock Menu Items (Image 2) */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-ink">1. ข้อความแถบเมนูลอยด้านล่าง (Dock Menu)</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {dockFields.map(({ key, route }) => (
            <div key={key} className="rounded-xl border border-line bg-paper p-3 space-y-2">
              <p className="t-label text-[11px] text-muted">{route}</p>
              <div>
                <label className="mb-0.5 block text-[11px] text-muted">ชื่อเมนู</label>
                <input
                  className="field !min-h-8 text-xs"
                  value={texts[key].label}
                  onChange={(e) => updateDock(key, "label", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-0.5 block text-[11px] text-muted">Tooltip เมื่อชี้เมาส์</label>
                <input
                  className="field !min-h-8 text-xs"
                  value={texts[key].tip}
                  onChange={(e) => updateDock(key, "tip", e.target.value)}
                />
              </div>
            </div>
          ))}
          <div className="rounded-xl border border-line bg-paper p-3 space-y-2">
            <p className="t-label text-[11px] text-muted">ปุ่มลอยด้านขวา</p>
            <div>
              <label className="mb-0.5 block text-[11px] text-muted">ชื่อปุ่มเมนู</label>
              <input
                className="field !min-h-8 text-xs"
                value={texts.dockMenuLabel}
                onChange={(e) => setTexts({ ...texts, dockMenuLabel: e.target.value })}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Works / Product Ordering Texts */}
      <div className="space-y-3 border-t border-line pt-5">
        <h3 className="text-sm font-bold text-ink">2. ข้อความหน้าสินค้า & ผลงาน (/works)</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs text-muted">ปุ่มหมวดหมู่ทั้งหมด</label>
            <input
              className="field !min-h-9 text-xs"
              value={texts.worksAllLabel}
              onChange={(e) => setTexts({ ...texts, worksAllLabel: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted">ปุ่มสั่งซื้อบนการ์ดสินค้า</label>
            <input
              className="field !min-h-9 text-xs"
              value={texts.worksOrderButtonLabel}
              onChange={(e) => setTexts({ ...texts, worksOrderButtonLabel: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted">หัวข้อป๊อปอัปสั่งซื้อ</label>
            <input
              className="field !min-h-9 text-xs"
              value={texts.worksOrderModalTitle}
              onChange={(e) => setTexts({ ...texts, worksOrderModalTitle: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted">ป้ายช่องที่อยู่จัดส่ง</label>
            <input
              className="field !min-h-9 text-xs"
              value={texts.worksShippingLabel}
              onChange={(e) => setTexts({ ...texts, worksShippingLabel: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted">ปุ่มยืนยันสั่งซื้อ</label>
            <input
              className="field !min-h-9 text-xs"
              value={texts.worksSubmitOrderLabel}
              onChange={(e) => setTexts({ ...texts, worksSubmitOrderLabel: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted">ข้อความเมื่อสั่งซื้อสำเร็จ</label>
            <input
              className="field !min-h-9 text-xs"
              value={texts.worksOrderSuccessTitle}
              onChange={(e) => setTexts({ ...texts, worksOrderSuccessTitle: e.target.value })}
            />
          </div>
        </div>
      </div>

      {/* Credit, Contact, Profile & Footer Texts */}
      <div className="space-y-3 border-t border-line pt-5">
        <h3 className="text-sm font-bold text-ink">3. ข้อความโปรไฟล์ / หน้าแรก / เครดิต / ติดต่อ / ท้ายเว็บ</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs text-muted">คำอธิบายโปรไฟล์เริ่มต้น</label>
            <input
              className="field !min-h-9 text-xs"
              value={texts.profileDefaultBio}
              onChange={(e) => setTexts({ ...texts, profileDefaultBio: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted">ป้ายสถิติการ์ดโปรไฟล์ (ช่อง 1)</label>
            <input
              className="field !min-h-9 text-xs"
              value={texts.profileStat1Label}
              onChange={(e) => setTexts({ ...texts, profileStat1Label: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted">ป้ายสถิติการ์ดโปรไฟล์ (ช่อง 2)</label>
            <input
              className="field !min-h-9 text-xs"
              value={texts.profileStat2Label}
              onChange={(e) => setTexts({ ...texts, profileStat2Label: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted">ป้ายสถิติการ์ดโปรไฟล์ (ช่อง 3)</label>
            <input
              className="field !min-h-9 text-xs"
              value={texts.profileStat3Label}
              onChange={(e) => setTexts({ ...texts, profileStat3Label: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted">ค่าสถิติช่อง 3 (เช่น ไทย ↔ ลาว)</label>
            <input
              className="field !min-h-9 text-xs"
              value={texts.profileStat3Value}
              onChange={(e) => setTexts({ ...texts, profileStat3Value: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted">ปุ่มดูสินค้าทั้งหมด (หน้าแรก)</label>
            <input
              className="field !min-h-9 text-xs"
              value={texts.homeViewAllWorksLabel}
              onChange={(e) => setTexts({ ...texts, homeViewAllWorksLabel: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted">ลิงก์สอบถามเพิ่มเติม (หน้าแรก)</label>
            <input
              className="field !min-h-9 text-xs"
              value={texts.homeContactLinkLabel}
              onChange={(e) => setTexts({ ...texts, homeContactLinkLabel: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted">หัวข้อเมื่อไม่มีประกาศ (หน้าแรก)</label>
            <input
              className="field !min-h-9 text-xs"
              value={texts.homeEmptyAnnouncementsTitle}
              onChange={(e) => setTexts({ ...texts, homeEmptyAnnouncementsTitle: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted">คำอธิบายเมื่อไม่มีประกาศ (หน้าแรก)</label>
            <input
              className="field !min-h-9 text-xs"
              value={texts.homeEmptyAnnouncementsBody}
              onChange={(e) => setTexts({ ...texts, homeEmptyAnnouncementsBody: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted">หัวข้อการันตี (หน้าเครดิต)</label>
            <input
              className="field !min-h-9 text-xs"
              value={texts.creditGuaranteeTitle}
              onChange={(e) => setTexts({ ...texts, creditGuaranteeTitle: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted">หัวข้อคำถามพบบ่อย (หน้าเครดิต)</label>
            <input
              className="field !min-h-9 text-xs"
              value={texts.creditFaqTitle}
              onChange={(e) => setTexts({ ...texts, creditFaqTitle: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted">ปุ่มติดต่อแอดมิน (หน้าเครดิต)</label>
            <input
              className="field !min-h-9 text-xs"
              value={texts.creditBottomCtaButton}
              onChange={(e) => setTexts({ ...texts, creditBottomCtaButton: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted">ป้ายช่องทางหลัก (หน้าติดต่อ)</label>
            <input
              className="field !min-h-9 text-xs"
              value={texts.contactPrimaryBadge}
              onChange={(e) => setTexts({ ...texts, contactPrimaryBadge: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted">หัวข้อเวลาทำการ (หน้าติดต่อ)</label>
            <input
              className="field !min-h-9 text-xs"
              value={texts.contactHoursTitle}
              onChange={(e) => setTexts({ ...texts, contactHoursTitle: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted">หัวข้อช่องทางอื่น ๆ (หน้าติดต่อ)</label>
            <input
              className="field !min-h-9 text-xs"
              value={texts.contactOtherTitle}
              onChange={(e) => setTexts({ ...texts, contactOtherTitle: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted">หัวข้อสารบัญท้ายเว็บ (Footer)</label>
            <input
              className="field !min-h-9 text-xs"
              value={texts.footerIndexTitle}
              onChange={(e) => setTexts({ ...texts, footerIndexTitle: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted">หัวข้อช่องทางติดต่อท้ายเว็บ (Footer)</label>
            <input
              className="field !min-h-9 text-xs"
              value={texts.footerContactTitle}
              onChange={(e) => setTexts({ ...texts, footerContactTitle: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted">ข้อความแบดจ์ท้ายเว็บ (Footer)</label>
            <input
              className="field !min-h-9 text-xs"
              value={texts.footerBadgeText}
              onChange={(e) => setTexts({ ...texts, footerBadgeText: e.target.value })}
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end border-t border-line pt-4">
        <button type="submit" disabled={pending} className="btn btn-primary min-h-10 px-6 text-xs">
          {pending ? "กำลังบันทึก..." : "บันทึกข้อความทุกส่วนของเว็บ"}
        </button>
      </div>
    </form>
  );
}
