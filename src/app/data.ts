import {
  BarChart3, CreditCard, Heart, Monitor, TrendingUp, Utensils, Wifi, Zap,
  Printer, Package, Tablet,
} from "lucide-react";

export type Lang = "en" | "ko";

/* ── Design tokens ───────────────────────────────────────── */
export const OR     = "#F47920";
export const OR_D   = "#C0600F";
export const BG     = "#FFFFFF";
export const CARD   = "#F5F5F5";
export const CARD2  = "#EBEBEB";
export const FG     = "#1A1A1A";
export const MUTED  = "#6B6B6B";
export const BORDER = "rgba(0,0,0,0.08)";

/* ── Shared feature list ────────────────────────────────── */
export const FEATURES = {
  en: [
    { icon: Monitor,    title: "Effortless Cloud Control",       desc: "Control menus and staff access with ease. Sync across every POS terminal instantly — no separate back office required." },
    { icon: Zap,        title: "High-Speed Order Flow",          desc: "Built for peak-hour service. Takeaway, dine-in, and phone orders flow smoothly without a queue bottleneck." },
    { icon: CreditCard, title: "Aussie Payments — Tyro Ready",  desc: "Native Tyro EFTPOS integration. No double handling. Tap & Go, chip, swipe — with automatic surcharge billing." },
    { icon: TrendingUp, title: "Instant Menu Live Sync",         desc: "Edit menus instantly — price changes and availability updates reflect across all devices in real time, no reload required." },
    { icon: Utensils,   title: "Smart Operations — Table & KDS", desc: "Clear visual table layouts and kitchen display support. Keep the floor and kitchen in perfect sync, every service." },
    { icon: Heart,      title: "Customer Growth — CRM & Online", desc: "Built-in loyalty points, vouchers, and online ordering — all flowing directly into your POS without extra steps." },
    { icon: Wifi,       title: "Offline-First Architecture",     desc: "Payments and orders keep running when the internet drops. Instant cloud sync the moment connectivity returns." },
    { icon: BarChart3,  title: "Real-Time Reporting",            desc: "Sales by menu item, staff member, and time slot — live on iPad or web dashboard from anywhere." },
  ],
  ko: [
    { icon: Monitor,    title: "클라우드 통합 관제",           desc: "메뉴와 직원 접근 권한을 손쉽게 관리. 별도 백오피스 없이 모든 단말기에 즉시 동기화됩니다." },
    { icon: Zap,        title: "초고속 주문 처리",             desc: "피크타임을 위해 설계됐습니다. 테이크아웃·홀·전화 주문이 병목 없이 하나의 흐름으로 처리됩니다." },
    { icon: CreditCard, title: "호주 결제 — Tyro 연동",       desc: "Tyro EFTPOS 완전 지원. 이중 처리 없음. Tap & Go, 칩, 스와이프, 수수료 자동 청구." },
    { icon: TrendingUp, title: "메뉴 실시간 동기화",           desc: "즉시 메뉴 편집 — 가격 변경과 품절 표시가 새로고침 없이 모든 기기에 실시간 반영됩니다." },
    { icon: Utensils,   title: "스마트 운영 — 테이블 & KDS",  desc: "명확한 테이블 레이아웃과 주방 디스플레이 지원. 매 서비스마다 홀과 주방을 완벽히 동기화." },
    { icon: Heart,      title: "고객 성장 — CRM & 온라인",    desc: "로열티 포인트, 바우처, 온라인 주문이 POS로 바로 연결됩니다. 별도 단계 없음." },
    { icon: Wifi,       title: "오프라인 우선",                desc: "인터넷이 끊겨도 결제·주문 운영 지속. 연결 즉시 자동 동기화됩니다." },
    { icon: BarChart3,  title: "실시간 리포팅",                desc: "메뉴·직원·시간대별 매출을 iPad·웹 대시보드에서 어디서나 실시간으로 확인합니다." },
  ],
} as const;

/* ── Hardware list ──────────────────────────────────────── */
export const HARDWARE = {
  en: [
    { icon: Printer, name: "POSBANK A11 Printer",           price: "$295", type: "One-time", desc: "250mm/s, Ethernet, Auto Cutter. The reliable workhorse for high-volume receipt printing." },
    { icon: Printer, name: "Epson TM-m30III",               price: "$450", type: "One-time", desc: "Bluetooth & WiFi, Ultra Compact design. Perfect for tight counter spaces." },
    { icon: Package, name: "Heavy Duty Cash Drawer",         price: "$95",  type: "One-time", desc: "Steel-body, 5 note / 8 coin compartments, Key Lock, RJ12 connector." },
    { icon: Tablet,  name: "Self Order Kiosk",               price: "$1,950 + $30/mo", type: "Hardware + Software", desc: "Built-in NFC payment terminal, receipt printer, and card reader. Multilingual support including Korean." },
    { icon: Utensils,name: "Table Order",                    price: "$395 setup + $10/mo/table", type: "Hardware + Software", desc: "QR-code or tablet-based customer self-ordering. Direct to KDS or printer." },
    { icon: Tablet,  name: "PAI TAB (Staff Order / KDS)",   price: "$495", type: "One-time", desc: "Server-side order tablet and dedicated KDS display in one device. Stand included, battery pack sold separately." },
  ],
  ko: [
    { icon: Printer, name: "POSBANK A11 프린터",            price: "$295", type: "일시불", desc: "250mm/s, Ethernet, Auto Cutter. 고용량 영수증 출력에 최적화된 신뢰성 높은 프린터." },
    { icon: Printer, name: "Epson TM-m30III",               price: "$450", type: "일시불", desc: "Bluetooth & WiFi, 울트라 컴팩트 디자인. 좁은 카운터에도 완벽히 맞습니다." },
    { icon: Package, name: "Heavy Duty 캐쉬 드로어",         price: "$95",  type: "일시불", desc: "스틸 본체, 5지폐/8동전, Key Lock, RJ12 커넥터." },
    { icon: Tablet,  name: "셀프 오더 키오스크",             price: "$1,950 + $30/월", type: "하드웨어 + 소프트웨어", desc: "내장 NFC 결제 단말·영수증 프린터·카드 리더. 한국어 포함 다국어 지원." },
    { icon: Utensils,name: "Table Order",                    price: "$395 셋업 + $10/월/테이블", type: "하드웨어 + 소프트웨어", desc: "QR 코드 또는 태블릿 기반 고객 직접 주문. KDS 또는 프린터로 자동 전송." },
    { icon: Tablet,  name: "PAI TAB (Staff Order / KDS)",   price: "$495", type: "일시불", desc: "서버용 주문 태블릿 & KDS 전용 디스플레이 겸용. 스탠드 포함, 보조배터리 별도." },
  ],
} as const;

/* ── Add-on modules ─────────────────────────────────────── */
export const ADDONS = {
  en: [
    { name: "Loyalty System",       desc: "Points, stamp cards, VIP tiers, birthday marketing",        badge: " Most Popular" },
    { name: "Extra POS Terminal",   desc: "Additional iPad licence — per device",                       badge: "" },
    { name: "Table Service",        desc: "Floor layout, table tracking, open tabs",                    badge: "" },
    { name: "Uber Eats",            desc: "Online orders unified in one POBLE screen",                  badge: " Beta" },
    { name: "KDS",                  desc: "Kitchen Display System (hardware sold separately)",           badge: "" },
    { name: "Table Booking",        desc: "Online reservations (requires Table Service module)",         badge: "" },
    { name: "WaitList",             desc: "Waitlist & SMS alerts (+$0.06/SMS over 1,000/mo)",           badge: "" },
  ],
  ko: [
    { name: "로열티 시스템",        desc: "포인트·스탬프·VIP 티어·생일 마케팅",                         badge: " 가장 인기" },
    { name: "추가 POS 단말",       desc: "추가 iPad 라이선스 (1대당)",                                  badge: "" },
    { name: "테이블 서비스",       desc: "플로어 레이아웃, 테이블 추적, 오픈 탭",                       badge: "" },
    { name: "Uber Eats",           desc: "온라인 주문 한 화면에서 통합 관리",                           badge: " 베타" },
    { name: "KDS",                 desc: "주방 디스플레이 시스템 (하드웨어 별도)",                      badge: "" },
    { name: "Table Booking",       desc: "온라인 예약 (테이블 서비스 모듈 필요)",                       badge: "" },
    { name: "WaitList",            desc: "웨이팅 & SMS 알림 (+$0.06/건, 1천 건 초과 시)",              badge: "" },
  ],
} as const;

/* ── Contact ────────────────────────────────────────────── */
export const CONTACT = {
  phone: "1300 966 963",
  email: "sales@poble.com.au",
  addr:  "14/20-30 Stubbs St, Silverwater NSW 2128",
  hoursEn: "Mon–Fri 9AM–5PM AEST · Support 7 days/week",
  hoursKo: "월–금 9AM–5PM AEST · 고객지원 주 7일",
};
