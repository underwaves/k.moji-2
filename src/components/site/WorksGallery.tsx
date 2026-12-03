"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { PaymentConfig, WorkCategory, WorkSizeOption } from "@/db/schema";
import type { PublicWork } from "@/lib/data";
import { prepareImageForUpload } from "@/lib/client-image";
import { scanQrFromImageFile, type ClientQrScanResult } from "@/lib/client-qr";
import { mediaUrl } from "@/lib/media";
import type { PublicOrderSummary } from "@/lib/public-order";
import { DEFAULT_PAYMENT_CONFIG, DEFAULT_SITE_TEXTS, formatPrice } from "@/lib/site";
import { playOrderNotificationSound } from "@/lib/sound";
import { parseVideoSource } from "@/lib/video";
import { Lightbox, type LightboxAction, type LightboxItem } from "./Lightbox";
import { PaymentDetailsPanel } from "./PaymentCard";
import { LAST_ORDER_STORAGE_KEY } from "./SlipUploaderBox";
import { EmptyState } from "./ui";

function firstAvailableSize(sizes: WorkSizeOption[]): WorkSizeOption | null {
  if (!sizes.length) return null;
  return sizes.find((s) => s.inStock !== false) ?? sizes[0] ?? null;
}

function workPriceLabel(work: PublicWork): string {
  const sizes = work.sizes ?? [];
  if (sizes.length > 0) {
    const prices = sizes.map((s) => Number(s.price) || 0);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    if (min === max) return formatPrice(min);
    return `${formatPrice(min)} – ${formatPrice(max)}`;
  }
  return work.price > 0 ? formatPrice(work.price) : "สอบถามราคา";
}

function toLightbox(work: PublicWork): LightboxItem {
  const actions: LightboxAction[] = [];
  if (work.videoUrl) {
    const v = parseVideoSource(work.videoUrl);
    if (v?.type === "drive" || v?.type === "drive-folder") {
      actions.push({
        label: "เปิดดูคลิปใน Google Drive",
        href: v.rawUrl,
        external: true,
        variant: "primary",
        icon: "drive",
      });
    } else if (v?.type === "youtube") {
      actions.push({
        label: "เปิดดูคลิปบน YouTube",
        href: v.rawUrl,
        external: true,
        variant: "primary",
      });
    }
  }

  actions.push({
    label: "สอบถามเพิ่มเติม",
    href: "/contact",
    variant: actions.length === 0 ? "primary" : "secondary",
  });

  const sizeDetails = (work.sizes ?? []).map(
    (s) => `ไซส์ ${s.label} — ${formatPrice(s.price)}${s.inStock === false ? " (หมด)" : ""}${s.note ? ` · ${s.note}` : ""}`,
  );

  return {
    title: work.title,
    subtitle: work.category?.name || "สินค้า & ผลงาน",
    description: work.description || work.summary,
    meta: work.tools || undefined,
    details: sizeDetails.length > 0 ? sizeDetails : undefined,
    videoUrl: work.videoUrl || undefined,
    badge: work.sizes?.length
      ? `${work.sizes.length} ไซส์ · ${workPriceLabel(work)}`
      : work.price > 0
        ? formatPrice(work.price)
        : work.videoUrl
          ? "Video Clip"
          : "Product Detail",
    images: work.images
      .map((img) => ({ url: mediaUrl(img.key) ?? "", alt: img.alt || work.title, width: img.width, height: img.height }))
      .filter((i) => i.url),
    actions,
  };
}

export function WorksGallery({
  works,
  categories,
  initialSlug,
  payment = DEFAULT_PAYMENT_CONFIG,
  siteTexts = DEFAULT_SITE_TEXTS,
}: {
  works: PublicWork[];
  categories: WorkCategory[];
  initialSlug?: string;
  payment?: PaymentConfig;
  siteTexts?: typeof DEFAULT_SITE_TEXTS;
}) {
  const [activeSlug, setActiveSlug] = useState<string>(initialSlug || "all");
  const [selected, setSelected] = useState<LightboxItem | null>(null);
  const [idx, setIdx] = useState(0);

  // Selected size per work card
  const [sizeMap, setSizeMap] = useState<Record<number, string>>(() => {
    const init: Record<number, string> = {};
    for (const w of works) {
      const def = firstAvailableSize(w.sizes ?? []);
      if (def) init[w.id] = def.id;
    }
    return init;
  });

  // Order + Slip + Shipping modal state
  const [orderWork, setOrderWork] = useState<PublicWork | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [note, setNote] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [clientQr, setClientQr] = useState<ClientQrScanResult | null>(null);
  const [scanningQr, setScanningQr] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdOrder, setCreatedOrder] = useState<PublicOrderSummary | null>(null);
  const [showPaymentInfo, setShowPaymentInfo] = useState(true);
  const fileRef = useRef<HTMLInputElement>(null);
  const idempRef = useRef<string>("");

  useEffect(() => {
    if (!selectedFile) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(selectedFile);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [selectedFile]);

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const w of works) {
      if (w.category?.slug) map.set(w.category.slug, (map.get(w.category.slug) ?? 0) + 1);
    }
    return map;
  }, [works]);

  const filtered = useMemo(
    () => (activeSlug === "all" ? works : works.filter((w) => w.category?.slug === activeSlug)),
    [works, activeSlug],
  );

  const activeSize = useMemo(() => {
    if (!orderWork || !orderWork.sizes?.length) return null;
    const pickedId = sizeMap[orderWork.id];
    return orderWork.sizes.find((s) => s.id === pickedId) ?? firstAvailableSize(orderWork.sizes);
  }, [orderWork, sizeMap]);

  const unitPrice = orderWork
    ? activeSize
      ? Number(activeSize.price) || 0
      : Number(orderWork.price) || 0
    : 0;
  const totalPrice = Math.round(unitPrice * quantity * 100) / 100;

  const openOrderModal = (work: PublicWork, sizeId?: string) => {
    if (sizeId) {
      setSizeMap((prev) => ({ ...prev, [work.id]: sizeId }));
    }
    idempRef.current = "";
    setOrderWork(work);
    setQuantity(1);
    setError(null);
    setCreatedOrder(null);
    setSelectedFile(null);
    setClientQr(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  const handleFilePick = async (file: File | null) => {
    setSelectedFile(file);
    setClientQr(null);
    setError(null);
    if (!file) return;
    setScanningQr(true);
    try {
      const scan = await scanQrFromImageFile(file);
      setClientQr(scan);
    } catch {
      setClientQr(null);
    } finally {
      setScanningQr(false);
    }
  };

  const handleSubmitOrderAndSlip = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderWork) return;
    if (activeSize && activeSize.inStock === false) {
      setError("ไซส์นี้สินค้าหมดชั่วคราว กรุณาเลือกไซส์อื่น");
      return;
    }
    if (!customerName.trim()) {
      setError("กรุณากรอกชื่อผู้สั่ง / ชื่อผู้รับ");
      return;
    }
    if (!contactInfo.trim()) {
      setError("กรุณากรอกเบอร์โทร / LINE ID สำหรับติดต่อกลับ");
      return;
    }
    if (!shippingAddress.trim()) {
      setError("กรุณากรอกที่อยู่จัดส่งให้ครบถ้วน");
      return;
    }
    if (!selectedFile) {
      setError("กรุณาแนบรูปสลิปการโอนเงิน");
      return;
    }

    setSubmitting(true);
    setError(null);
    if (!idempRef.current) {
      idempRef.current = `wk_${crypto.randomUUID().replace(/-/g, "")}`;
    }

    try {
      // 1. Create order
      const orderRes = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": idempRef.current,
        },
        body: JSON.stringify({
          workId: orderWork.id,
          sizeId: activeSize?.id,
          quantity,
          customerName: customerName.trim(),
          contactInfo: contactInfo.trim(),
          shippingAddress: shippingAddress.trim(),
          note: note.trim(),
          idempotencyKey: idempRef.current,
        }),
      });
      const orderData = (await orderRes.json()) as { order?: PublicOrderSummary; error?: string };
      if (!orderRes.ok || !orderData.order) {
        setError(orderData.error || "ไม่สามารถสร้างคำสั่งซื้อได้");
        return;
      }

      const orderCode = orderData.order.orderCode;
      try {
        window.localStorage.setItem(LAST_ORDER_STORAGE_KEY, orderCode);
      } catch {
        /* ignore */
      }

      // 2. Upload slip + shipping address -> triggers LINE notify
      const fileToUpload = await prepareImageForUpload(selectedFile, { maxDimension: 2048, quality: 0.9 });
      const fd = new FormData();
      fd.append("file", fileToUpload);
      fd.append("slipAmount", String(totalPrice));
      fd.append("customerName", customerName.trim());
      fd.append("contactInfo", contactInfo.trim());
      fd.append("shippingAddress", shippingAddress.trim());
      if (clientQr?.raw) fd.append("qrRaw", clientQr.raw);

      const slipRes = await fetch(`/api/orders/${encodeURIComponent(orderCode)}/slip`, {
        method: "POST",
        body: fd,
      });
      const slipData = (await slipRes.json()) as { order?: PublicOrderSummary; error?: string };
      if (!slipRes.ok || !slipData.order) {
        setError(slipData.error || "สร้างออเดอร์แล้ว แต่อัปโหลดสลิปไม่สำเร็จ กรุณาลองใหม่อีกครั้ง");
        return;
      }

      setCreatedOrder(slipData.order);
      playOrderNotificationSound();
      idempRef.current = "";
    } catch {
      setError("เกิดข้อผิดพลาดในการเชื่อมต่อ กรุณาลองใหม่อีกครั้ง");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Filter chips */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-y border-[#F4CBD4] py-4">
        <div role="tablist" aria-label="กรองตามหมวดหมู่" className="flex flex-wrap gap-2">
          <button
            type="button"
            className="chip"
            aria-pressed={activeSlug === "all"}
            onClick={() => setActiveSlug("all")}
          >
            <span>{siteTexts.worksAllLabel}</span>
            <span className="t-num text-xs opacity-65">{works.length}</span>
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className="chip"
              aria-pressed={activeSlug === cat.slug}
              onClick={() => setActiveSlug(cat.slug)}
            >
              <span>{cat.name}</span>
              <span className="t-num text-xs opacity-65">{counts.get(cat.slug) ?? 0}</span>
            </button>
          ))}
        </div>
        <span className="t-label text-[#A18C91]">
          แสดง {filtered.length} จาก {works.length} รายการ
        </span>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="ยังไม่มีสินค้า/ผลงานในหมวดหมู่นี้"
          body="ลองเลือกดูหมวดหมู่อื่น หรือเพิ่มรายการใหม่ได้จากระบบหลังบ้าน"
          action={
            activeSlug !== "all" ? (
              <button type="button" onClick={() => setActiveSlug("all")} className="btn btn-ghost">
                ดูทั้งหมด
              </button>
            ) : undefined
          }
        />
      ) : (
        <div className="masonry">
          {filtered.map((w, i) => {
            const cover = w.images[0];
            const url = mediaUrl(cover?.key);
            const isEditorialHighlight = i % 5 === 0 || w.isFeatured;
            const ratioStyle =
              cover?.width && cover?.height
                ? { aspectRatio: `${cover.width} / ${cover.height}` }
                : { aspectRatio: i % 3 === 0 ? "4 / 5" : i % 3 === 1 ? "16 / 10" : "1 / 1" };

            const sizes = w.sizes ?? [];
            const selectedSizeId = sizeMap[w.id] ?? firstAvailableSize(sizes)?.id;
            const currentSize = sizes.find((s) => s.id === selectedSizeId) ?? null;
            const displayPrice = currentSize ? formatPrice(currentSize.price) : workPriceLabel(w);

            return (
              <article
                key={w.id}
                className={`group overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-16px_rgba(161,140,145,0.3)] ${
                  isEditorialHighlight
                    ? "border-[#F4CBD4] bg-[#FCECEF] text-[#66545A]"
                    : "border-[#F8DDE3] bg-white text-[#66545A]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setSelected(toLightbox(w));
                    setIdx(0);
                  }}
                  className="block w-full text-left"
                >
                  <div className="relative w-full overflow-hidden bg-[#FCECEF]" style={ratioStyle}>
                    {url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={url}
                        alt={cover.alt || w.title}
                        loading={i < 4 ? "eager" : "lazy"}
                        className="size-full object-cover transition-transform duration-700 ease-expo group-hover:scale-[1.04]"
                      />
                    ) : w.videoUrl ? (
                      <div className="flex size-full min-h-[180px] flex-col items-center justify-center bg-gradient-to-br from-[#FFF0F3] to-[#FCECEF] p-6 text-center">
                        <span className="flex size-14 items-center justify-center rounded-full bg-[#E56285] text-white shadow-lg shadow-[#E56285]/30 transition-transform group-hover:scale-110">
                          ▶
                        </span>
                        <span className="mt-3 text-xs font-semibold text-[#8D6874]">คลิปวิดีโอตัวอย่าง</span>
                      </div>
                    ) : null}

                    {w.videoUrl ? (
                      <span className="t-label absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-[#E56285] px-3 py-1 text-[0.7rem] font-semibold text-white shadow-md backdrop-blur-sm">
                        <span className="text-[0.65rem]">▶</span> วิดีโอ
                      </span>
                    ) : null}

                    {w.images.length > 1 ? (
                      <span className="t-label absolute top-3 right-3 rounded-full border border-[#F4CBD4] bg-[#FFFAFA]/92 px-2.5 py-1 text-[#66545A] backdrop-blur-sm">
                        +{w.images.length - 1} ภาพ
                      </span>
                    ) : null}
                  </div>
                </button>

                <div className="p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="t-label text-[#8D6874]">
                      {w.category?.name || "สินค้า"}
                    </span>
                    <span className="t-num rounded-full border border-[#F4CBD4] bg-white px-2.5 py-0.5 text-xs font-bold text-[#66545A]">
                      {displayPrice}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelected(toLightbox(w));
                      setIdx(0);
                    }}
                    className="mt-2 block text-left"
                  >
                    <h2 className="t-headline text-lg text-[#66545A] hover:underline sm:text-xl">{w.title}</h2>
                  </button>

                  {w.summary ? (
                    <p className="mt-1.5 text-sm leading-relaxed text-[#A18C91]">
                      {w.summary}
                    </p>
                  ) : null}

                  {w.description && !w.summary ? (
                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#A18C91]">
                      {w.description}
                    </p>
                  ) : null}

                  {/* Size Selector */}
                  {sizes.length > 0 ? (
                    <div className="mt-3 border-t border-[#F4CBD4]/60 pt-3">
                      <p className="mb-1.5 text-[11px] font-semibold text-[#8D6874]">เลือกไซส์:</p>
                      <div className="flex flex-wrap gap-1.5">
                        {sizes.map((s) => {
                          const isPicked = s.id === selectedSizeId;
                          const out = s.inStock === false;
                          return (
                            <button
                              key={s.id}
                              type="button"
                              disabled={out}
                              onClick={() => setSizeMap((prev) => ({ ...prev, [w.id]: s.id }))}
                              className={`rounded-xl border px-2.5 py-1 text-xs font-medium transition ${
                                out
                                  ? "cursor-not-allowed border-[#F8DDE3] bg-white/50 text-[#A18C91] line-through opacity-60"
                                  : isPicked
                                    ? "border-[#D99CAC] bg-[#F4CBD4] font-bold text-[#66545A] shadow-xs"
                                    : "border-[#F4CBD4] bg-white text-[#66545A] hover:bg-[#FCECEF]"
                              }`}
                            >
                              {s.label} · {formatPrice(s.price)}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : null}

                  {w.tools ? (
                    <p className="t-label mt-3 truncate border-t border-[#F4CBD4]/70 pt-2.5 text-[#A18C91]">
                      {w.tools}
                    </p>
                  ) : null}

                  {/* Order Button */}
                  <div className="mt-4 flex gap-2">
                    <button
                      type="button"
                      onClick={() => openOrderModal(w, currentSize?.id)}
                      className="btn btn-primary w-full justify-center !py-2.5 text-xs font-bold"
                    >
                      {siteTexts.worksOrderButtonLabel}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <Lightbox item={selected} index={idx} onIndexChange={setIdx} onClose={() => setSelected(null)} />

      {/* Order + Slip + Shipping Address Modal */}
      {orderWork ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#423338]/45 p-0 backdrop-blur-xs sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={siteTexts.worksOrderModalTitle}
          onClick={(e) => {
            if (e.target === e.currentTarget && !submitting) setOrderWork(null);
          }}
        >
          <div className="max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-t-[2rem] border border-[#F4CBD4] bg-[#FFFAFA] p-5 shadow-2xl sm:rounded-[2rem] sm:p-7">
            <div className="flex items-start justify-between gap-3 border-b border-[#F8DDE3] pb-4">
              <div>
                <p className="t-label text-[#A18C91]">{siteTexts.worksOrderModalTitle}</p>
                <h3 className="t-headline mt-0.5 text-xl text-[#66545A]">{orderWork.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => !submitting && setOrderWork(null)}
                className="grid size-8 shrink-0 place-items-center rounded-full border border-[#F4CBD4] bg-white text-sm text-[#66545A] hover:bg-[#FCECEF]"
                aria-label="ปิด"
              >
                ✕
              </button>
            </div>

            {createdOrder ? (
              <div className="mt-5 space-y-4 text-center">
                <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-100 text-3xl text-emerald-700">
                  ✓
                </div>
                <div>
                  <h4 className="t-headline text-xl text-[#66545A]">{siteTexts.worksOrderSuccessTitle}</h4>
                  <p className="mt-1 text-sm text-[#8D6874]">
                    รหัสออเดอร์: <strong className="t-num text-[#66545A]">#{createdOrder.orderCode}</strong>
                  </p>
                  <p className="mt-1 text-xs text-[#A18C91]">
                    {createdOrder.productName} ({createdOrder.planLabel} × {createdOrder.quantity}) —{" "}
                    {formatPrice(createdOrder.totalPrice)}
                  </p>
                  <p className="mt-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
                    ระบบส่งแจ้งเตือนออเดอร์และที่อยู่จัดส่งไปยังร้านค้าเรียบร้อยแล้วค่ะ 🌸
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOrderWork(null)}
                  className="btn btn-primary w-full justify-center"
                >
                  ปิดหน้าต่าง
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitOrderAndSlip} className="mt-4 space-y-4">
                {/* Size + Quantity */}
                {orderWork.sizes?.length ? (
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#66545A]">เลือกไซส์ *</label>
                    <div className="flex flex-wrap gap-2">
                      {orderWork.sizes.map((s) => {
                        const isPicked = activeSize?.id === s.id;
                        const out = s.inStock === false;
                        return (
                          <button
                            key={s.id}
                            type="button"
                            disabled={out}
                            onClick={() => setSizeMap((prev) => ({ ...prev, [orderWork.id]: s.id }))}
                            className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                              out
                                ? "cursor-not-allowed border-[#F8DDE3] bg-white/60 text-[#A18C91] line-through opacity-60"
                                : isPicked
                                  ? "border-[#D99CAC] bg-[#F4CBD4] font-bold text-[#66545A]"
                                  : "border-[#F4CBD4] bg-white text-[#66545A] hover:bg-[#FCECEF]"
                            }`}
                          >
                            {s.label} — {formatPrice(s.price)}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                <div className="flex items-center justify-between rounded-2xl border border-[#F8DDE3] bg-white px-4 py-3">
                  <div>
                    <p className="text-xs text-[#A18C91]">จำนวน</p>
                    <div className="mt-1 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="grid size-7 place-items-center rounded-full border border-[#F4CBD4] bg-[#FFFAFA] text-sm font-bold text-[#66545A]"
                      >
                        −
                      </button>
                      <span className="t-num w-6 text-center text-sm font-bold text-[#66545A]">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                        className="grid size-7 place-items-center rounded-full border border-[#F4CBD4] bg-[#FFFAFA] text-sm font-bold text-[#66545A]"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-[#A18C91]">ยอดชำระรวม</p>
                    <p className="t-num text-xl font-bold text-[#66545A]">{formatPrice(totalPrice)}</p>
                  </div>
                </div>

                {/* Collapsible Payment Info */}
                <div className="rounded-2xl border border-[#F4CBD4] bg-[#FFF5F7]/70 p-3">
                  <button
                    type="button"
                    onClick={() => setShowPaymentInfo((v) => !v)}
                    className="flex w-full items-center justify-between text-xs font-bold text-[#66545A]"
                  >
                    <span>ข้อมูลบัญชี / QR สำหรับโอนชำระเงิน</span>
                    <span>{showPaymentInfo ? "ซ่อน ⌃" : "แสดง ⌄"}</span>
                  </button>
                  {showPaymentInfo ? (
                    <div className="mt-3">
                      <PaymentDetailsPanel payment={payment} defaultPreOpen={false} compact showDivider={false} />
                    </div>
                  ) : null}
                </div>

                {/* Customer Info & Shipping Address */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#66545A]">ชื่อผู้รับ / ชื่อลูกค้า *</label>
                    <input
                      type="text"
                      required
                      maxLength={80}
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="เช่น คุณมิ้นท์"
                      className="field !min-h-10 text-xs"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#66545A]">เบอร์โทร / LINE ID *</label>
                    <input
                      type="text"
                      required
                      maxLength={160}
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="เช่น 08x-xxx-xxxx หรือ @line"
                      className="field !min-h-10 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#66545A]">
                    {siteTexts.worksShippingLabel}
                  </label>
                  <textarea
                    required
                    rows={3}
                    maxLength={1000}
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    placeholder={siteTexts.worksShippingPlaceholder}
                    className="field py-2 text-xs"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#66545A]">หมายเหตุ (ถ้ามี)</label>
                  <input
                    type="text"
                    maxLength={500}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="เช่น สีที่ต้องการ / เวลาสะดวกรับของ"
                    className="field !min-h-10 text-xs"
                  />
                </div>

                {/* Slip Upload */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#66545A]">
                    {siteTexts.worksSlipLabel}
                  </label>
                  <div
                    onClick={() => fileRef.current?.click()}
                    className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#F4CBD4] bg-[#FFF5F7] p-4 text-center transition hover:border-[#D99CAC] hover:bg-[#FCECEF]"
                  >
                    {previewUrl ? (
                      <div className="relative">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={previewUrl}
                          alt="ตัวอย่างสลิป"
                          className="max-h-40 rounded-xl object-contain"
                        />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedFile(null);
                            setClientQr(null);
                            if (fileRef.current) fileRef.current.value = "";
                          }}
                          className="absolute -top-2 -right-2 flex size-6 items-center justify-center rounded-full bg-[#66545A] text-xs font-bold text-white"
                        >
                          ✕
                        </button>
                      </div>
                    ) : (
                      <>
                        <p className="text-xs font-bold text-[#66545A]">+ กดเพื่อเลือกรูปสลิปโอนเงิน</p>
                        <p className="mt-0.5 text-[11px] text-[#A18C91]">รองรับ JPG, PNG, WebP</p>
                      </>
                    )}
                    <input
                      ref={fileRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                      onChange={(e) => void handleFilePick(e.target.files?.[0] ?? null)}
                      className="hidden"
                    />
                  </div>
                  {scanningQr ? (
                    <p className="mt-1.5 text-[11px] text-[#8D6874]">กำลังสแกน QR บนสลิป...</p>
                  ) : clientQr?.parsed?.reason ? (
                    <p className="mt-1.5 text-[11px] text-[#66545A]">{clientQr.parsed.reason}</p>
                  ) : null}
                </div>

                {error ? (
                  <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                    {error}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={submitting || scanningQr}
                  className="btn btn-primary w-full justify-center py-3 text-sm font-bold disabled:opacity-50"
                >
                  {submitting ? "กำลังส่งคำสั่งซื้อ & สลิป..." : siteTexts.worksSubmitOrderLabel}
                </button>
              </form>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
