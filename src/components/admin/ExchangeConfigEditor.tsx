"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { StatusBanner, StringListEditor } from "@/components/admin/AdminUi";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import type { PaymentConfig } from "@/db/schema";
import { saveExchangeConfigAction } from "@/lib/admin/actions";
import type { ActionState } from "@/lib/admin/auth-actions";
import {
  DEFAULT_LAO_THAI_EXCHANGE_CONFIG,
  DEFAULT_THAI_LAO_EXCHANGE_CONFIG,
  resolvePaymentConfig,
} from "@/lib/site";

function SingleExchangeCardForm({
  target,
  heading,
  routePath,
  initialConfig,
}: {
  target: "laoThai" | "thaiLao";
  heading: string;
  routePath: string;
  initialConfig: PaymentConfig;
}) {
  const router = useRouter();
  const [cfg, setCfg] = useState<PaymentConfig>(initialConfig);
  const [status, setStatus] = useState<ActionState | null>(null);
  const [pending, startTransition] = useTransition();

  const onSave = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    startTransition(async () => {
      const res = await saveExchangeConfigAction(target, {
        ...cfg,
        preTransferNotes: cfg.preTransferNotes.map((s) => s.trim()).filter(Boolean),
        agreements: cfg.agreements.map((s) => s.trim()).filter(Boolean),
      });
      setStatus(res);
      if (res.ok) router.refresh();
    });
  };

  return (
    <form onSubmit={onSave} className="rounded-2xl border border-line bg-surface p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
        <div>
          <h2 className="t-headline text-lg text-ink">{heading}</h2>
          <p className="text-xs text-muted">แสดงผลที่หน้า {routePath} (แก้ข้อความ โน้ตสลิป คิวอาร์ และเลขบัญชีได้ทั้งหมด)</p>
        </div>
        <a href={routePath} target="_blank" rel="noreferrer" className="chip min-h-8 px-3 text-xs">
          ดูหน้าจริง ↗
        </a>
      </div>

      {status ? <StatusBanner state={status} /> : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="t-label mb-1 block text-muted">หัวข้อหลักบนหน้า</label>
          <input
            className="field"
            value={cfg.title ?? ""}
            onChange={(e) => setCfg({ ...cfg, title: e.target.value })}
            placeholder="เช่น แลกเงิน ลาว-ไทย"
          />
        </div>
        <div>
          <label className="t-label mb-1 block text-muted">คำโปรยใต้หัวข้อ</label>
          <input
            required
            className="field"
            value={cfg.subtitle}
            onChange={(e) => setCfg({ ...cfg, subtitle: e.target.value })}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="t-label mb-1 block text-muted">หัวข้อกล่องอ่านก่อนโอน</label>
          <input
            required
            className="field"
            value={cfg.preTransferTitle}
            onChange={(e) => setCfg({ ...cfg, preTransferTitle: e.target.value })}
          />
        </div>
        <div>
          <label className="t-label mb-1 block text-muted">ข้อความเส้นคั่น (Divider)</label>
          <input
            className="field"
            value={cfg.dividerLabel ?? ""}
            onChange={(e) => setCfg({ ...cfg, dividerLabel: e.target.value })}
            placeholder="เช่น ช่องทางชำระเงิน"
          />
        </div>
      </div>

      <div>
        <StringListEditor
          label="รายการข้อความอ่านก่อนโอน"
          items={cfg.preTransferNotes}
          onChange={(preTransferNotes) => setCfg({ ...cfg, preTransferNotes })}
          placeholder="เพิ่มข้อแนะนำก่อนโอน..."
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="t-label mb-1 block text-muted">หัวข้อโน้ตสลิป</label>
          <input
            required
            className="field"
            value={cfg.slipNotePrompt}
            onChange={(e) => setCfg({ ...cfg, slipNotePrompt: e.target.value })}
          />
        </div>
        <div>
          <label className="t-label mb-1 block text-muted">ข้อความโน้ตสลิป (ให้ลูกค้ากดคัดลอก)</label>
          <input
            required
            className="field"
            value={cfg.slipNoteValue}
            onChange={(e) => setCfg({ ...cfg, slipNoteValue: e.target.value })}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="t-label mb-1 block text-muted">แบดจ์ชื่อบัญชี</label>
          <input
            required
            className="field"
            value={cfg.bankBadge}
            onChange={(e) => setCfg({ ...cfg, bankBadge: e.target.value })}
          />
        </div>
        <div>
          <label className="t-label mb-1 block text-muted">ชื่อธนาคาร</label>
          <input
            required
            className="field"
            value={cfg.bankName}
            onChange={(e) => setCfg({ ...cfg, bankName: e.target.value })}
          />
        </div>
        <div>
          <label className="t-label mb-1 block text-muted">เลขบัญชี</label>
          <input
            required
            className="field t-num"
            value={cfg.accountNumber}
            onChange={(e) => setCfg({ ...cfg, accountNumber: e.target.value })}
          />
        </div>
      </div>

      <div>
        <ImageUploadField
          label="รูป QR Code รับเงิน"
          value={cfg.qrImageKey ?? null}
          onChange={(media) => setCfg({ ...cfg, qrImageKey: media?.key ?? null })}
          hint="อัปโหลดรูป QR Code สำหรับสแกนโอนเงิน"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="t-label mb-1 block text-muted">หัวข้อข้อตกลงสำคัญ</label>
          <input
            required
            className="field"
            value={cfg.agreementsTitle}
            onChange={(e) => setCfg({ ...cfg, agreementsTitle: e.target.value })}
          />
        </div>
        <div>
          <label className="t-label mb-1 block text-muted">ข้อความปุ่มติดต่อด้านล่าง</label>
          <input
            className="field"
            value={cfg.contactButtonLabel ?? ""}
            onChange={(e) => setCfg({ ...cfg, contactButtonLabel: e.target.value })}
            placeholder="เช่น ติดต่อสอบถาม"
          />
        </div>
      </div>

      <div>
        <StringListEditor
          label="รายการข้อตกลงสำคัญ"
          items={cfg.agreements}
          onChange={(agreements) => setCfg({ ...cfg, agreements })}
          placeholder="เพิ่มข้อตกลงสำคัญ..."
        />
      </div>

      <div className="flex justify-end border-t border-line pt-4">
        <button type="submit" disabled={pending} className="btn btn-primary min-h-10 px-6 text-xs">
          {pending ? "กำลังบันทึก..." : `บันทึกข้อมูล${heading}`}
        </button>
      </div>
    </form>
  );
}

export function ExchangeConfigEditor({
  laoThaiRaw,
  thaiLaoRaw,
}: {
  laoThaiRaw: PaymentConfig | null;
  thaiLaoRaw: PaymentConfig | null;
}) {
  return (
    <div className="space-y-8">
      <SingleExchangeCardForm
        target="laoThai"
        heading="หน้าแลกเงิน ลาว-ไทย"
        routePath="/groups"
        initialConfig={resolvePaymentConfig(laoThaiRaw, DEFAULT_LAO_THAI_EXCHANGE_CONFIG)}
      />
      <SingleExchangeCardForm
        target="thaiLao"
        heading="หน้าแลกเงินไทย-ลาว"
        routePath="/exchange"
        initialConfig={resolvePaymentConfig(thaiLaoRaw, DEFAULT_THAI_LAO_EXCHANGE_CONFIG)}
      />
    </div>
  );
}
