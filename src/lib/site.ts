import type { PaymentConfig, SiteTextsConfig } from "@/db/schema";

export const NAV_ITEMS = [
  { href: "/payment", label: "ชำระเงิน", en: "Payment", no: "01" },
  { href: "/credit", label: "เครดิต", en: "Credit", no: "02" },
  { href: "/works", label: "ผลงาน", en: "Products & Works", no: "03" },
  { href: "/exchange", label: "แลกเงินไทย-ลาว", en: "Thai-Lao Exchange", no: "04" },
  { href: "/contact", label: "ติดต่อ", en: "Contact", no: "05" },
] as const;

export const DEFAULT_PAYMENT_CONFIG: PaymentConfig = {
  title: "",
  subtitle: "payment to makiyano",
  preTransferTitle: "อ่านก่อนโอนนะคะ",
  preTransferNotes: [
    "กรุณาตรวจสอบชื่อและเลขบัญชีให้ถูกต้องก่อนโอนทุกครั้ง",
    "ปกติทางร้านตอบไม่เกิน 10 - 15 นาที หากเกินเวลาสามารถทักซ้ำได้",
    "โน๊ตสลิป : ซื้อขายกับร้านมากิยาโนะ",
    "หากลืมโน๊ตให้โอนเพิ่ม 0.01 แล้วโน๊ตน้า",
  ],
  dividerLabel: "ช่องทางชำระเงิน",
  slipNotePrompt: "กรุณาโน๊ตสลิปทุกครั้ง",
  slipNoteValue: "ซื้อขายกับร้านมากิยาโนะ",
  bankBadge: "K plus : นีสรีน ตะเหยง",
  bankName: "กสิกรไทย",
  accountNumber: "191-308-1419",
  agreementsTitle: "ข้อตกลงสำคัญ",
  agreements: [
    "# โอนเกิน - โอนผิด - โอนมาแล้วเป็นช่วงของหมดไม่รับโอนคืน ทบยอดทุกกรณีร้านไม่รับผิดชอบนะคะ",
    "˚ₓ หลังโอน - รับของแล้วไม่สามารถขอเงินคืน และไม่สามารถเปลี่ยนเป็นแอพอื่น เรทอื่นได้ ˳🍥",
    "う . หากแอพมีปัญหาส่งทิ้งไว้แล้วรอแก้ไข ୨ৎ งดเร่งและโวยวาย ｡🍀 รอแก้ไขภายใน 24 ชม. ร้านตอบล่างขึ้นบน ยิ่งดันยิ่งช้า",
    "♡ หากไม่รับ รบกวนแจ้งด้วยนะคะจะได้ไม่รอ . เป็นมารยาทอีกแบบนะคะ ✌🏻",
  ],
  contactButtonLabel: "ติดต่อสอบถาม",
  qrImageKey: null,
};

export const DEFAULT_LAO_THAI_EXCHANGE_CONFIG: PaymentConfig = {
  title: "แลกเงิน ลาว-ไทย",
  subtitle: "บริการแลกเงิน ลาว → ไทย",
  preTransferTitle: "อ่านก่อนโอนด้วยนะคะ",
  preTransferNotes: [
    "กรุณาตรวจสอบชื่อและเลขบัญชีให้ถูกต้องก่อนโอนทุกครั้ง",
    "ปกติทางร้านตอบไม่เกิน 10 - 15 นาที หากเกินเวลาสามารถทักซ้ำได้",
    "โน๊ตสลิปทุกครั้งก่อนโอน",
    "เรทแลกเปลี่ยนอัปเดตตามรอบ กรุณาสอบถามแอดมินก่อนโอนยอดใหญ่",
  ],
  dividerLabel: "ช่องทางโอนเงิน (ลาว-ไทย)",
  slipNotePrompt: "กรุณาโน๊ตสลิปทุกครั้ง",
  slipNoteValue: "แลกเงิน ลาว-ไทย",
  bankBadge: "บัญชีรับโอน (ลาว-ไทย)",
  bankName: "กสิกรไทย / BCEL",
  accountNumber: "กรุณาตั้งค่าเลขบัญชีในหลังบ้าน",
  agreementsTitle: "ข้อตกลงสำคัญ",
  agreements: [
    "# กรุณาตรวจสอบเรทและเลขบัญชีก่อนโอนทุกครั้ง หากโอนผิดบัญชีทางร้านไม่รับผิดชอบนะคะ",
    "♡ หลังโอนแล้วส่งสลิปพร้อมแจ้งเลขบัญชีปลายทางให้แอดมินทางแชทได้เลยค่ะ",
  ],
  contactButtonLabel: "ส่งสลิป / ติดต่อแอดมิน",
  qrImageKey: null,
};

export const DEFAULT_THAI_LAO_EXCHANGE_CONFIG: PaymentConfig = {
  title: "แลกเงินไทย-ลาว",
  subtitle: "บริการแลกเงิน ไทย → ลาว",
  preTransferTitle: "อ่านก่อนโอนด้วยนะคะ",
  preTransferNotes: [
    "กรุณาตรวจสอบชื่อและเลขบัญชีให้ถูกต้องก่อนโอนทุกครั้ง",
    "ปกติทางร้านตอบไม่เกิน 10 - 15 นาที หากเกินเวลาสามารถทักซ้ำได้",
    "โน๊ตสลิปทุกครั้งก่อนโอน",
    "หากลืมโน๊ตให้โอนเพิ่ม 0.01 แล้วโน๊ตน้า",
  ],
  dividerLabel: "ช่องทางชำระเงิน (ไทย-ลาว)",
  slipNotePrompt: "กรุณาโน๊ตสลิปทุกครั้ง",
  slipNoteValue: "แลกเงิน ไทย-ลาว",
  bankBadge: "บัญชีรับโอน (ไทย-ลาว)",
  bankName: "กสิกรไทย",
  accountNumber: "กรุณาตั้งค่าเลขบัญชีในหลังบ้าน",
  agreementsTitle: "ข้อตกลงสำคัญ",
  agreements: [
    "# โอนเกิน - โอนผิด ทางร้านไม่รับผิดชอบทุกกรณีนะคะ",
    "♡ หลังโอนแล้วส่งสลิปพร้อมเลขบัญชีรับเงินฝั่งลาวให้แอดมินได้เลยค่ะ",
  ],
  contactButtonLabel: "ส่งสลิป / ติดต่อแอดมิน",
  qrImageKey: null,
};

export function resolvePaymentConfig(
  raw?: PaymentConfig | null,
  fallback: PaymentConfig = DEFAULT_PAYMENT_CONFIG,
): PaymentConfig {
  if (!raw) return fallback;
  return {
    title: raw.title?.trim() ?? fallback.title ?? "",
    subtitle: raw.subtitle?.trim() || fallback.subtitle,
    preTransferTitle: raw.preTransferTitle?.trim() || fallback.preTransferTitle,
    preTransferNotes:
      Array.isArray(raw.preTransferNotes) && raw.preTransferNotes.length > 0
        ? raw.preTransferNotes
        : fallback.preTransferNotes,
    dividerLabel: raw.dividerLabel?.trim() || fallback.dividerLabel || "ช่องทางชำระเงิน",
    slipNotePrompt: raw.slipNotePrompt?.trim() || fallback.slipNotePrompt,
    slipNoteValue: raw.slipNoteValue?.trim() || fallback.slipNoteValue,
    bankBadge: raw.bankBadge?.trim() || fallback.bankBadge,
    bankName: raw.bankName?.trim() || fallback.bankName,
    accountNumber: raw.accountNumber?.trim() || fallback.accountNumber,
    agreementsTitle: raw.agreementsTitle?.trim() || fallback.agreementsTitle,
    agreements:
      Array.isArray(raw.agreements) && raw.agreements.length > 0
        ? raw.agreements
        : fallback.agreements,
    contactButtonLabel: raw.contactButtonLabel?.trim() || fallback.contactButtonLabel || "ติดต่อสอบถาม",
    qrImageKey: raw.qrImageKey ?? null,
  };
}

export const DEFAULT_SITE_TEXTS: Required<{
  dockHome: { label: string; tip: string };
  dockPayment: { label: string; tip: string };
  dockCredit: { label: string; tip: string };
  dockWorks: { label: string; tip: string };
  dockGroups: { label: string; tip: string };
  dockExchange: { label: string; tip: string };
  dockContact: { label: string; tip: string };
  dockMenuLabel: string;
  profileVerifiedTitle: string;
  profileDefaultBio: string;
  profileStat1Label: string;
  profileStat2Label: string;
  profileStat3Label: string;
  profileStat3Value: string;
  homeExploreLabel: string;
  homeFeaturedTitle: string;
  homeViewAllWorksLabel: string;
  homeContactLinkLabel: string;
  homeEmptyAnnouncementsTitle: string;
  homeEmptyAnnouncementsBody: string;
  worksAllLabel: string;
  worksOrderButtonLabel: string;
  worksOrderModalTitle: string;
  worksShippingLabel: string;
  worksShippingPlaceholder: string;
  worksSlipLabel: string;
  worksSubmitOrderLabel: string;
  worksOrderSuccessTitle: string;
  creditGuaranteeLabel: string;
  creditGuaranteeTitle: string;
  creditFaqLabel: string;
  creditFaqTitle: string;
  creditBottomCtaText: string;
  creditBottomCtaButton: string;
  contactPrimaryBadge: string;
  contactHoursLabel: string;
  contactHoursTitle: string;
  contactHoursFallback: string;
  contactOtherTitle: string;
  footerIndexTitle: string;
  footerContactTitle: string;
  footerBadgeText: string;
}> = {
  dockHome: { label: "หน้าแรก", tip: "หน้าแรก ✨" },
  dockPayment: { label: "ชำระเงิน", tip: "เลขบัญชี & อ่านก่อนโอน" },
  dockCredit: { label: "เครดิต", tip: "รีวิวลูกค้า ★" },
  dockWorks: { label: "ผลงาน", tip: "สินค้า & ไซส์ ▶" },
  dockGroups: { label: "กลุ่ม", tip: "แลกเงิน ลาว-ไทย" },
  dockExchange: { label: "แลกเงิน", tip: "แลกเงินไทย-ลาว" },
  dockContact: { label: "ติดต่อ", tip: "ทักแชทร้าน ♪" },
  dockMenuLabel: "เมนู",
  profileVerifiedTitle: "ร้านค้าที่ได้รับการยืนยัน",
  profileDefaultBio: "ยินดีต้อนรับสู่ร้าน สนใจสินค้า บริการ และแลกเงิน สามารถเลือกและสอบถามเพิ่มเติมได้นะคะ",
  profileStat1Label: "สินค้า & ผลงาน",
  profileStat2Label: "รีวิวเครดิต",
  profileStat3Label: "แลกเงิน",
  profileStat3Value: "ไทย ↔ ลาว",
  homeExploreLabel: "Category Navigation",
  homeFeaturedTitle: "ผลงานคัดสรรจากทางร้าน",
  homeViewAllWorksLabel: "ดูสินค้าและผลงานทั้งหมด",
  homeContactLinkLabel: "สอบถามเพิ่มเติมกับทางร้าน →",
  homeEmptyAnnouncementsTitle: "ยังไม่มีประกาศในขณะนี้",
  homeEmptyAnnouncementsBody: "ประกาศข่าวสาร โปรโมชัน หรือแจ้งเวลาทำการพิเศษจากระบบหลังบ้านจะแสดงที่นี่โดยอัตโนมัติ",
  worksAllLabel: "ทั้งหมด",
  worksOrderButtonLabel: "สั่งซื้อสินค้า",
  worksOrderModalTitle: "สั่งซื้อสินค้า & แนบสลิป",
  worksShippingLabel: "ที่อยู่จัดส่ง *",
  worksShippingPlaceholder: "ชื่อผู้รับ เบอร์โทร บ้านเลขที่ ซอย ถนน ตำบล/แขวง อำเภอ/เขต จังหวัด รหัสไปรษณีย์",
  worksSlipLabel: "แนบสลิปโอนเงิน *",
  worksSubmitOrderLabel: "ยืนยันสั่งซื้อ & ส่งสลิป",
  worksOrderSuccessTitle: "สั่งซื้อและส่งสลิปเรียบร้อยแล้ว!",
  creditGuaranteeLabel: "Trust Guarantee",
  creditGuaranteeTitle: "การันตีการดูแล",
  creditFaqLabel: "FAQ",
  creditFaqTitle: "คำถามเกี่ยวกับเครดิตร้าน",
  creditBottomCtaText: "มั่นใจแล้วต้องการสอบถามรายละเอียดหรือติดต่อสั่งงาน?",
  creditBottomCtaButton: "ติดต่อแอดมินร้าน",
  contactPrimaryBadge: "ช่องทางหลัก · Primary",
  contactHoursLabel: "Operating Hours",
  contactHoursTitle: "เวลาทำการ",
  contactHoursFallback: "เปิดรับสอบถามทุกวันตามเวลาที่แอดมินแจ้ง",
  contactOtherTitle: "ช่องทางโซเชียลและการติดต่ออื่น ๆ",
  footerIndexTitle: "Index · สารบัญ",
  footerContactTitle: "Contact · ช่องทางติดต่อ",
  footerBadgeText: "桜 Minimal Storefront · Digital Services",
};

export function resolveSiteTexts(raw?: SiteTextsConfig | null) {
  const r = raw ?? {};
  return {
    dockHome: {
      label: r.dockHome?.label?.trim() || DEFAULT_SITE_TEXTS.dockHome.label,
      tip: r.dockHome?.tip?.trim() || DEFAULT_SITE_TEXTS.dockHome.tip,
    },
    dockPayment: {
      label: r.dockPayment?.label?.trim() || DEFAULT_SITE_TEXTS.dockPayment.label,
      tip: r.dockPayment?.tip?.trim() || DEFAULT_SITE_TEXTS.dockPayment.tip,
    },
    dockCredit: {
      label: r.dockCredit?.label?.trim() || DEFAULT_SITE_TEXTS.dockCredit.label,
      tip: r.dockCredit?.tip?.trim() || DEFAULT_SITE_TEXTS.dockCredit.tip,
    },
    dockWorks: {
      label: r.dockWorks?.label?.trim() || DEFAULT_SITE_TEXTS.dockWorks.label,
      tip: r.dockWorks?.tip?.trim() || DEFAULT_SITE_TEXTS.dockWorks.tip,
    },
    dockGroups: {
      label: r.dockGroups?.label?.trim() || DEFAULT_SITE_TEXTS.dockGroups.label,
      tip: r.dockGroups?.tip?.trim() || DEFAULT_SITE_TEXTS.dockGroups.tip,
    },
    dockExchange: {
      label: r.dockExchange?.label?.trim() || DEFAULT_SITE_TEXTS.dockExchange.label,
      tip: r.dockExchange?.tip?.trim() || DEFAULT_SITE_TEXTS.dockExchange.tip,
    },
    dockContact: {
      label: r.dockContact?.label?.trim() || DEFAULT_SITE_TEXTS.dockContact.label,
      tip: r.dockContact?.tip?.trim() || DEFAULT_SITE_TEXTS.dockContact.tip,
    },
    dockMenuLabel: r.dockMenuLabel?.trim() || DEFAULT_SITE_TEXTS.dockMenuLabel,
    profileVerifiedTitle: r.profileVerifiedTitle?.trim() || DEFAULT_SITE_TEXTS.profileVerifiedTitle,
    profileDefaultBio: r.profileDefaultBio?.trim() || DEFAULT_SITE_TEXTS.profileDefaultBio,
    profileStat1Label: r.profileStat1Label?.trim() || DEFAULT_SITE_TEXTS.profileStat1Label,
    profileStat2Label: r.profileStat2Label?.trim() || DEFAULT_SITE_TEXTS.profileStat2Label,
    profileStat3Label: r.profileStat3Label?.trim() || DEFAULT_SITE_TEXTS.profileStat3Label,
    profileStat3Value: r.profileStat3Value?.trim() || DEFAULT_SITE_TEXTS.profileStat3Value,
    homeExploreLabel: r.homeExploreLabel?.trim() || DEFAULT_SITE_TEXTS.homeExploreLabel,
    homeFeaturedTitle: r.homeFeaturedTitle?.trim() || DEFAULT_SITE_TEXTS.homeFeaturedTitle,
    homeViewAllWorksLabel: r.homeViewAllWorksLabel?.trim() || DEFAULT_SITE_TEXTS.homeViewAllWorksLabel,
    homeContactLinkLabel: r.homeContactLinkLabel?.trim() || DEFAULT_SITE_TEXTS.homeContactLinkLabel,
    homeEmptyAnnouncementsTitle:
      r.homeEmptyAnnouncementsTitle?.trim() || DEFAULT_SITE_TEXTS.homeEmptyAnnouncementsTitle,
    homeEmptyAnnouncementsBody:
      r.homeEmptyAnnouncementsBody?.trim() || DEFAULT_SITE_TEXTS.homeEmptyAnnouncementsBody,
    worksAllLabel: r.worksAllLabel?.trim() || DEFAULT_SITE_TEXTS.worksAllLabel,
    worksOrderButtonLabel: r.worksOrderButtonLabel?.trim() || DEFAULT_SITE_TEXTS.worksOrderButtonLabel,
    worksOrderModalTitle: r.worksOrderModalTitle?.trim() || DEFAULT_SITE_TEXTS.worksOrderModalTitle,
    worksShippingLabel: r.worksShippingLabel?.trim() || DEFAULT_SITE_TEXTS.worksShippingLabel,
    worksShippingPlaceholder: r.worksShippingPlaceholder?.trim() || DEFAULT_SITE_TEXTS.worksShippingPlaceholder,
    worksSlipLabel: r.worksSlipLabel?.trim() || DEFAULT_SITE_TEXTS.worksSlipLabel,
    worksSubmitOrderLabel: r.worksSubmitOrderLabel?.trim() || DEFAULT_SITE_TEXTS.worksSubmitOrderLabel,
    worksOrderSuccessTitle: r.worksOrderSuccessTitle?.trim() || DEFAULT_SITE_TEXTS.worksOrderSuccessTitle,
    creditGuaranteeLabel: r.creditGuaranteeLabel?.trim() || DEFAULT_SITE_TEXTS.creditGuaranteeLabel,
    creditGuaranteeTitle: r.creditGuaranteeTitle?.trim() || DEFAULT_SITE_TEXTS.creditGuaranteeTitle,
    creditFaqLabel: r.creditFaqLabel?.trim() || DEFAULT_SITE_TEXTS.creditFaqLabel,
    creditFaqTitle: r.creditFaqTitle?.trim() || DEFAULT_SITE_TEXTS.creditFaqTitle,
    creditBottomCtaText: r.creditBottomCtaText?.trim() || DEFAULT_SITE_TEXTS.creditBottomCtaText,
    creditBottomCtaButton: r.creditBottomCtaButton?.trim() || DEFAULT_SITE_TEXTS.creditBottomCtaButton,
    contactPrimaryBadge: r.contactPrimaryBadge?.trim() || DEFAULT_SITE_TEXTS.contactPrimaryBadge,
    contactHoursLabel: r.contactHoursLabel?.trim() || DEFAULT_SITE_TEXTS.contactHoursLabel,
    contactHoursTitle: r.contactHoursTitle?.trim() || DEFAULT_SITE_TEXTS.contactHoursTitle,
    contactHoursFallback: r.contactHoursFallback?.trim() || DEFAULT_SITE_TEXTS.contactHoursFallback,
    contactOtherTitle: r.contactOtherTitle?.trim() || DEFAULT_SITE_TEXTS.contactOtherTitle,
    footerIndexTitle: r.footerIndexTitle?.trim() || DEFAULT_SITE_TEXTS.footerIndexTitle,
    footerContactTitle: r.footerContactTitle?.trim() || DEFAULT_SITE_TEXTS.footerContactTitle,
    footerBadgeText: r.footerBadgeText?.trim() || DEFAULT_SITE_TEXTS.footerBadgeText,
  };
}

export const APP_CATEGORIES: Record<string, string> = {
  streaming: "ดูหนัง & สตรีมมิ่ง",
  music: "ฟังเพลง",
  editing: "ตัดต่อ & แต่งภาพ",
  other: "บริการอื่น ๆ",
};

export const ORDER_STATUS: Record<string, { label: string; tone: "pending" | "confirmed" | "delivered" | "cancelled" }> = {
  pending: { label: "รอตรวจสอบ / รอโอน", tone: "pending" },
  confirmed: { label: "ยืนยันยอดแล้ว", tone: "confirmed" },
  delivered: { label: "ส่งมอบแอปแล้ว", tone: "delivered" },
  cancelled: { label: "ยกเลิก", tone: "cancelled" },
};

export const SLIP_STATUS: Record<
  "none" | "pending_review" | "approved" | "rejected",
  { label: string; shortLabel: string; tone: "none" | "pending" | "approved" | "rejected" }
> = {
  none: { label: "ยังไม่แนบสลิป", shortLabel: "รอแนบสลิป", tone: "none" },
  pending_review: { label: "รอแอดมินตรวจสลิป", shortLabel: "รอตรวจสลิป", tone: "pending" },
  approved: { label: "ตรวจสอบสลิปผ่าน & อนุมัติแล้ว ✓", shortLabel: "อนุมัติสลิปแล้ว", tone: "approved" },
  rejected: { label: "สลิปไม่ผ่าน / รอแนบใหม่", shortLabel: "สลิปไม่ผ่าน", tone: "rejected" },
};

export const SLIP_VERIFY_STATUS: Record<
  "unverified" | "qr_valid" | "verified_bank" | "no_qr" | "duplicate" | "invalid",
  { label: string; shortLabel: string; tone: "neutral" | "valid" | "verified" | "warn" | "danger" }
> = {
  unverified: { label: "ยังไม่ตรวจสลิป", shortLabel: "รอตรวจ", tone: "neutral" },
  qr_valid: { label: "ผ่านตรวจ QR ธนาคาร ✓", shortLabel: "QR ธนาคารแท้ ✓", tone: "valid" },
  verified_bank: { label: "ยืนยันยอดจากธนาคารจริง ✓", shortLabel: "ยอดตรงจากธนาคาร ✓", tone: "verified" },
  no_qr: { label: "ไม่พบ QR สลิปธนาคาร — รอแอดมินตรวจ", shortLabel: "ไม่พบ QR สลิป", tone: "warn" },
  duplicate: { label: "สลิปซ้ำกับออเดอร์อื่น!", shortLabel: "สลิปซ้ำ!", tone: "danger" },
  invalid: { label: "สลิปไม่ผ่านการตรวจสอบ!", shortLabel: "สลิปไม่ถูกต้อง", tone: "danger" },
};

export const GROUP_STATUS: Record<string, { label: string; tone: "open" | "limited" | "full" | "closed" }> = {
  open: { label: "เปิดให้บริการ", tone: "open" },
  limited: { label: "ที่ว่างจำกัด", tone: "limited" },
  full: { label: "เต็มแล้ว", tone: "full" },
  closed: { label: "ปิดให้บริการ", tone: "closed" },
};

export const ANNOUNCEMENT_KIND: Record<string, string> = {
  news: "ข่าวสาร",
  promotion: "โปรโมชัน",
  holiday: "วันหยุด / เวลาทำการ",
  general: "ประกาศ",
};

export function formatPrice(value: number, currency = "THB") {
  try {
    return new Intl.NumberFormat("th-TH", {
      style: "currency",
      currency,
      maximumFractionDigits: value % 1 === 0 ? 0 : 2,
    }).format(value);
  } catch {
    return `${value.toLocaleString("th-TH")} ${currency}`;
  }
}

export function formatThaiDate(d: Date | string | null | undefined, withTime = false) {
  if (!d) return "";
  const date = typeof d === "string" ? new Date(d) : d;
  return new Intl.DateTimeFormat("th-TH", {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
    timeZone: "Asia/Bangkok",
  }).format(date);
}

export function initials(name: string) {
  const parts = name.replace(/[^\p{L}\p{N}\s.]/gu, "").trim().split(/[\s.]+/).filter(Boolean);
  if (!parts.length) return "•";
  return (parts[0][0] + (parts[1]?.[0] ?? "")).toUpperCase();
}
