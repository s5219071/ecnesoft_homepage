import { Link } from "react-router";

import {
  ArrowRight, CheckCircle2, Star, Wifi, Monitor, Zap, CreditCard,
  TrendingUp, Utensils, Heart, BarChart3,
} from "lucide-react";
import { useLang } from "../context/LangContext";
import { OR, CARD, CARD2, FG, MUTED, BORDER } from "../data";

const DISP = "'Bricolage Grotesque','Noto Sans KR',sans-serif";
const BODY = "'Instrument Sans','Noto Sans KR',sans-serif";
const MONO = "'DM Mono',monospace";

const T = {
  en: {
    /* Hero */
    heroBadge:  "Management Solution by ECNESOFT",
    h1a:        "Minus the Clutter,",
    h1b:        "Plus the Speed.",
    heroSub:    "The lightweight POS built for Aussie venues. Fast to learn, easy to run — even during the rush. Turn your iPad into a pro POS instantly.*",
    cta1:       "Start Free Trial",
    cta2:       "No lock-in contracts",
    heroNote:   "*Compatible with iPad 7th Gen and later.",

    /* Performance strip */
    perfLabel:  "poble Engine Status",
    perfItems:  [
      { label: "Touch Response", val: "ULTRA-FAST" },
      { label: "Sync Reliability", val: "99.9%" },
      { label: "Engine Status", val: "Peak Performance" },
    ],

    /* Stats */
    stats: [
      { val: "2,400+", label: "Venues" },
      { val: "99.9%",  label: "Uptime Guarantee" },
      { val: "24/7",   label: "Local Support" },
    ],

    /* Make Every Second Count */
    pillarsH:   "Make Every Second Count!",
    pillarsSub: "Built for the reality of your day.",
    pillars: [
      { n: "01", title: "The Balancing Act",  desc: "Automated reconciliation — dockets and payments always match. Close up in minutes, not hours." },
      { n: "02", title: "Ready for the Rush", desc: "High-performance, stays responsive during peak queues. Never drops a beat when it matters most." },
      { n: "03", title: "Zero Training",      desc: "Staff ready on Day 1. An interface so intuitive it teaches itself — no manuals required." },
    ],

    /* Smart Tools */
    featBadge:  "Features",
    featH:      "Smart Tools for your Venue.",
    featSub:    "A seamless bridge between your counter, your kitchen, and your back office.",
    features: [
      { icon: Monitor,    title: "Effortless Cloud Control",        desc: "Control menus and staff access with ease. Sync across every POS terminal instantly — no separate back office required." },
      { icon: Zap,        title: "High-Speed Order Flow",           desc: "Built for peak-hour service. Takeaway, dine-in, and phone orders flow smoothly without a queue bottleneck." },
      { icon: CreditCard, title: "Aussie Payments — Tyro Ready",   desc: "Native Tyro EFTPOS integration. No double handling. Tap & Go, chip, swipe — with automatic surcharge billing." },
      { icon: TrendingUp, title: "Instant Menu Live Sync",          desc: "Edit menus instantly — price changes and availability updates reflect across all devices in real time, no reload required." },
      { icon: Utensils,   title: "Smart Operations — Table & KDS", desc: "Clear visual table layouts and kitchen display support. Keep the floor and kitchen in perfect sync, every service." },
      { icon: Heart,      title: "Customer Growth — CRM & Online", desc: "Built-in loyalty points, vouchers, and online ordering — all flowing directly into your POS without extra steps." },
    ],

    /* Integrations */
    intBadge:   "Integrations",
    intH:       "Plays Well With the Apps You Already Use",
    intSub:     "New integrations added monthly.",
    trustedBy:  "Trusted by venues across Australia",

    /* Testimonials */
    reviewBadge: "Customer Stories",
    reviewH:     "Trusted by Aussie Venues",
    reviews: [
      { name: "Chris Kim",   role: "The Little Parry · Sydney",  quote: "In the Sydney coffee scene, speed is everything. Poble allows us to power through the morning rush without missing a beat." },
      { name: "Min-ji Park", role: "Woojeong · Perth",           quote: "Running a busy Korean restaurant in Perth means we need absolute reliability. Poble simplified our operations immediately." },
      { name: "Sarah Lee",   role: "Director, Kidsday · Sydney", quote: "We use two POS terminals to handle entry ticketing and café orders. The sync is instant and the system easily manages the volume." },
    ],

    /* CTA */
    ctaH:    "Ready to Clear the Counter?",
    ctaSub:  "Join the growing Australian venue network that chose poble's speed over complex systems.",
    ctaCta1: "Get Started Free",
    ctaCta2: "View Pricing",
    ctaTrust: ["No lock-in contracts", "No hidden fees", "Local Australian support"],
  },

  ko: {
    heroBadge:  "ECNESOFT의 매장 관리 솔루션",
    h1a:        "복잡함은 빼고,",
    h1b:        "속도는 더하고.",
    heroSub:    "호주 매장을 위한 경량 POS 솔루션. 배우기 쉽고, 운영은 더 쉽게 — 피크타임에도. iPad를 즉시 프로 POS로 전환하세요.*",
    cta1:       "무료 체험 시작",
    cta2:       "위약금 없는 구독",
    heroNote:   "*iPad 7세대 이상 호환.",

    perfLabel:  "poble 엔진 상태",
    perfItems:  [
      { label: "터치 반응 속도", val: "초고속" },
      { label: "동기화 신뢰도",  val: "99.9%" },
      { label: "엔진 상태",     val: "최고 성능" },
    ],

    stats: [
      { val: "2,400+", label: "도입 매장" },
      { val: "99.9%",  label: "가동률 보장" },
      { val: "24/7",   label: "현지 고객 지원" },
    ],

    pillarsH:   "모든 순간을 최대로 활용하세요!",
    pillarsSub: "하루의 현실을 위해 설계됐습니다.",
    pillars: [
      { n: "01", title: "마감 자동화",         desc: "전표와 결제가 항상 일치하는 자동 정산. 몇 시간이 아닌 몇 분 만에 하루를 마감합니다." },
      { n: "02", title: "피크타임도 끄떡없이", desc: "피크 대기열에도 반응성을 유지하는 고성능 시스템. 가장 중요한 순간에 절대 멈추지 않습니다." },
      { n: "03", title: "교육 없이 바로 시작", desc: "직원이 첫날부터 바로 사용. 매뉴얼 없이도 스스로 익힐 만큼 직관적인 인터페이스." },
    ],

    featBadge:  "기능",
    featH:      "매장을 위한 스마트 도구.",
    featSub:    "카운터, 주방, 백오피스를 잇는 완벽한 연결고리.",
    features: [
      { icon: Monitor,    title: "클라우드 통합 관제",           desc: "메뉴와 직원 접근 권한을 손쉽게 관리. 별도 백오피스 없이 모든 단말기에 즉시 동기화됩니다." },
      { icon: Zap,        title: "초고속 주문 처리",             desc: "피크타임을 위해 설계됐습니다. 테이크아웃·홀·전화 주문이 병목 없이 하나의 흐름으로 처리됩니다." },
      { icon: CreditCard, title: "호주 결제 — Tyro 연동",       desc: "Tyro EFTPOS 완전 지원. 이중 처리 없음. Tap & Go, 칩, 스와이프, 수수료 자동 청구." },
      { icon: TrendingUp, title: "메뉴 실시간 동기화",           desc: "즉시 메뉴 편집 — 가격 변경과 품절 표시가 새로고침 없이 모든 기기에 실시간 반영됩니다." },
      { icon: Utensils,   title: "스마트 운영 — 테이블 & KDS",  desc: "명확한 테이블 레이아웃과 주방 디스플레이 지원. 매 서비스마다 홀과 주방을 완벽히 동기화." },
      { icon: Heart,      title: "고객 성장 — CRM & 온라인",    desc: "로열티 포인트, 바우처, 온라인 주문이 POS로 바로 연결됩니다. 별도 단계 없음." },
    ],

    intBadge:   "연동 서비스",
    intH:       "이미 쓰는 앱과 완벽하게 연결됩니다",
    intSub:     "매달 새로운 연동이 추가됩니다.",
    trustedBy:  "호주 전역 매장들의 선택",

    reviewBadge: "고객 후기",
    reviewH:     "호주 매장들이 선택한 POBLE",
    reviews: [
      { name: "Chris Kim",   role: "The Little Parry · 시드니",  quote: "시드니 커피 씬에서 속도가 전부입니다. POBLE 덕분에 아침 피크를 한 번도 놓친 적이 없어요." },
      { name: "Min-ji Park", role: "Woojeong · 퍼스",            quote: "퍼스에서 바쁜 한식당을 운영하려면 절대적인 안정성이 필요합니다. POBLE이 운영을 즉시 단순화해줬어요." },
      { name: "Sarah Lee",   role: "디렉터, Kidsday · 시드니",   quote: "두 대의 POS로 입장권 판매와 카페 주문을 동시에 처리합니다. 동기화가 즉각적이고 물량도 거뜬히 소화해요." },
    ],

    ctaH:    "지금 카운터를 비워볼까요?",
    ctaSub:  "복잡한 시스템 대신 POBLE의 속도를 선택한 호주 매장 네트워크에 합류하세요.",
    ctaCta1: "무료로 시작하기",
    ctaCta2: "가격 보기",
    ctaTrust: ["위약금 없음", "숨겨진 비용 없음", "호주 현지 지원"],
  },
} as const;

export default function Home() {
  const { lang } = useLang();
  const t = T[lang];

  return (
    <div style={{ fontFamily: BODY }}>

      {/* ══ HERO ════════════════════════════════════════════ */}
      <section className="relative overflow-hidden pt-20 pb-0" style={{ background: "#fff" }}>
        {/* Orange top accent bar */}
        <div className="absolute top-16 left-0 right-0 h-0.5" style={{ background: `linear-gradient(90deg, transparent, ${OR}, transparent)`, opacity: 0.3 }} />

        {/* Background radial glow */}
        <div className="absolute top-0 right-0 w-[700px] h-[600px] pointer-events-none" style={{ background: `radial-gradient(ellipse at top right, ${OR}10 0%, transparent 65%)` }} />

        <div className="max-w-7xl mx-auto px-6 pb-16 pt-12 grid lg:grid-cols-2 gap-16 items-center relative">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold mb-8 border" style={{ color: OR, borderColor: `${OR}35`, background: `${OR}08` }}>
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: OR }} />
              {t.heroBadge}
            </div>

            <h1 className="font-black mb-6" style={{ fontFamily: DISP, fontSize: "clamp(3rem,6vw,4.8rem)", letterSpacing: "-0.045em", lineHeight: 1.03, color: FG }}>
              {t.h1a}<br />
              <span style={{ color: OR }}>{t.h1b}</span>
            </h1>

            <p className="text-base leading-relaxed mb-10 max-w-md" style={{ color: MUTED, lineHeight: 1.75 }}>{t.heroSub}</p>

            <div className="flex flex-wrap gap-4 mb-6">
              <Link to="/pricing" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm transition-all hover:scale-105" style={{ fontFamily: BODY, background: OR, color: "#fff", boxShadow: `0 8px 32px ${OR}45` }}>
                {t.cta1} <ArrowRight size={16} />
              </Link>
              <Link to="/pricing" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm border transition-all" style={{ fontFamily: BODY, borderColor: `${OR}30`, color: OR }}>
                {t.cta2}
              </Link>
            </div>
            <p className="text-xs" style={{ color: MUTED, fontFamily: BODY }}>{t.heroNote}</p>
          </div>

          {/* Right — iPad POS mockup */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              {/* Warm glow */}
              <div className="absolute -inset-8 blur-2xl opacity-15 pointer-events-none rounded-full" style={{ background: OR }} />
              {/* iPad frame */}
              <div className="relative rounded-[2.4rem] border-[10px] overflow-hidden shadow-2xl w-[280px]" style={{ borderColor: "#1C1C1E", background: "#1C1C1E" }}>
                <div className="rounded-[1.6rem] overflow-hidden" style={{ background: "#F5F5F7" }}>
                  {/* Status bar */}
                  <div className="flex items-center justify-between px-4 pt-3 pb-2" style={{ background: "#fff" }}>
                    <span className="text-xs font-bold" style={{ color: FG, fontFamily: MONO }}>9:41</span>
                    <div className="w-14 h-3 rounded-full" style={{ background: "#E5E5EA" }} />
                    <div className="flex gap-1 items-center"><Wifi size={10} style={{ color: FG }} /><span className="text-xs" style={{ color: FG }}>●●●</span></div>
                  </div>
                  {/* POS UI */}
                  <div className="px-4 pb-5" style={{ background: "#fff" }}>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold" style={{ color: FG, fontFamily: DISP }}>{lang === "en" ? "Active Orders" : "진행 중인 주문"}</span>
                      <span className="text-xs font-mono px-2 py-0.5 rounded-full font-bold" style={{ background: `${OR}15`, color: OR }}>LIVE</span>
                    </div>
                    {[
                      { name: lang === "en" ? "Flat White" : "플랫 화이트", qty: 2, price: "9.00" },
                      { name: lang === "en" ? "Avocado Toast" : "아보카도 토스트", qty: 1, price: "18.50" },
                      { name: lang === "en" ? "Green Smoothie" : "그린 스무디", qty: 1, price: "12.00" },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between py-2" style={{ borderBottom: `1px solid ${BORDER}` }}>
                        <div>
                          <div className="text-xs font-semibold" style={{ color: FG, fontFamily: BODY }}>{item.name}</div>
                          <div className="text-xs" style={{ color: MUTED }}>×{item.qty}</div>
                        </div>
                        <div className="text-xs font-bold" style={{ color: FG, fontFamily: MONO }}>A${item.price}</div>
                      </div>
                    ))}
                    <div className="flex items-center justify-between mt-3 pt-2">
                      <span className="text-sm font-black" style={{ fontFamily: DISP, color: FG }}>Total</span>
                      <span className="text-sm font-black" style={{ fontFamily: MONO, color: OR }}>A$39.50</span>
                    </div>
                    <button className="w-full mt-3 py-2.5 rounded-xl text-xs font-bold" style={{ background: OR, color: "#fff", fontFamily: BODY }}>
                      {lang === "en" ? "Pay with Tyro" : "Tyro로 결제"}
                    </button>
                    {/* Mini chart */}
                    <div className="mt-4">
                      <div className="text-xs mb-2 font-semibold" style={{ color: MUTED, fontFamily: BODY }}>{lang === "en" ? "Today's Sales" : "오늘의 매출"}</div>
                      <div className="flex items-end gap-1 h-10">
                        {[50,70,45,85,60,95,75,100,65,90,80,100].map((h, i) => (
                          <div key={i} className="flex-1 rounded-t-sm" style={{ height: `${h}%`, background: i === 11 ? OR : `${OR}20` }} />
                        ))}
                      </div>
                      <div className="flex justify-between mt-1">
                        {(lang === "en" ? ["M","T","W","T","F","S","S"] : ["월","화","수","목","금","토","일"]).map((d, i) => (
                          <span key={i} style={{ color: MUTED, fontSize: "8px", fontFamily: BODY }}>{d}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex justify-center py-2"><div className="w-20 h-1 rounded-full" style={{ background: "#48484A" }} /></div>
              </div>

              {/* Loyalty float */}
              <div className="absolute -top-3 -right-10 rounded-2xl px-4 py-3 shadow-xl border" style={{ background: "#fff", borderColor: `${OR}20`, minWidth: "165px" }}>
                <div className="text-xs font-bold mb-1" style={{ color: FG, fontFamily: DISP }}>{lang === "en" ? "Loyalty Alert" : "로열티 알림"}</div>
                <p className="text-xs leading-relaxed" style={{ color: MUTED, fontFamily: BODY }}>{lang === "en" ? "Sarah M. — 10 stamps!" : "Sarah M. — 스탬프 10개"}</p>
              </div>

              {/* Offline float */}
              <div className="absolute -bottom-3 -left-10 rounded-2xl px-4 py-3 shadow-xl border" style={{ background: "#fff", borderColor: `${OR}20` }}>
                <div className="text-xs mb-0.5" style={{ color: MUTED, fontFamily: BODY }}>{lang === "en" ? "Offline Mode" : "오프라인 모드"}</div>
                <div className="text-sm font-black" style={{ color: FG, fontFamily: DISP }}>{lang === "en" ? "Running" : "운영 중"}</div>
                <div className="flex items-center gap-1 mt-0.5">
                  <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#34C759" }} />
                  <span className="text-xs" style={{ color: "#34C759", fontFamily: BODY }}>{lang === "en" ? "Auto sync" : "자동 동기화"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Performance strip ── */}
        <div className="border-t border-b py-6 px-6" style={{ borderColor: BORDER, background: "#FAFAFA" }}>
          <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-8 md:gap-16">
            {t.perfItems.map((p) => (
              <div key={p.label} className="text-center">
                <div className="text-xs mb-1 uppercase tracking-widest font-medium" style={{ color: MUTED, fontFamily: BODY, letterSpacing: "0.06em" }}>{p.label}</div>
                <div className="font-black text-base" style={{ fontFamily: MONO, color: OR }}>{p.val}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ STATS ═══════════════════════════════════════════ */}
      <section className="py-16 px-6 border-b" style={{ borderColor: BORDER }}>
        <div className="max-w-3xl mx-auto grid grid-cols-3 gap-8 text-center">
          {t.stats.map((s, i) => (
            <div key={i}>
              <div className="font-black mb-1" style={{ fontFamily: MONO, fontSize: "clamp(1.8rem,3.5vw,2.4rem)", color: OR, letterSpacing: "-0.02em" }}>{s.val}</div>
              <div className="text-xs font-semibold uppercase tracking-widest" style={{ color: MUTED, fontFamily: BODY, letterSpacing: "0.06em" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ MAKE EVERY SECOND COUNT ═════════════════════════ */}
      <section className="py-24 px-6" style={{ background: "#fff" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-black mb-2" style={{ fontFamily: DISP, fontSize: "clamp(2rem,4vw,3rem)", letterSpacing: "-0.035em", lineHeight: 1.05, color: FG }}>{t.pillarsH}</h2>
            <p className="text-base" style={{ color: MUTED, fontFamily: BODY }}>{t.pillarsSub}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {t.pillars.map((p) => (
              <div key={p.n} className="rounded-2xl p-8 border group hover:border-orange-300 transition-all" style={{ background: CARD, borderColor: BORDER }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-6 text-sm font-black" style={{ background: `${OR}12`, color: OR, fontFamily: MONO }}>{p.n}</div>
                <h3 className="font-black mb-3" style={{ fontFamily: DISP, fontSize: "1.15rem", letterSpacing: "-0.025em", color: FG }}>{p.title}</h3>
                <p className="text-sm leading-relaxed" style={{ fontFamily: BODY, color: MUTED, lineHeight: 1.7 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ SMART TOOLS — Features ══════════════════════════ */}
      <section className="py-24 px-6 border-t" style={{ borderColor: BORDER, background: "#FAFAFA" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full border" style={{ color: OR, borderColor: `${OR}30`, background: `${OR}08`, fontFamily: BODY, letterSpacing: "0.06em" }}>
              {t.featBadge}
            </div>
            <h2 className="font-black mb-3" style={{ fontFamily: DISP, fontSize: "clamp(2rem,4vw,3rem)", letterSpacing: "-0.035em", lineHeight: 1.05, color: FG }}>{t.featH}</h2>
            <p className="text-base max-w-xl mx-auto" style={{ color: MUTED, fontFamily: BODY }}>{t.featSub}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {t.features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="rounded-2xl p-7 border bg-white group hover:border-orange-300 hover:shadow-md transition-all">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform" style={{ background: `${OR}12` }}>
                    <Icon size={20} style={{ color: OR }} />
                  </div>
                  <h3 className="font-bold mb-2" style={{ fontFamily: DISP, fontSize: "1rem", letterSpacing: "-0.02em", color: FG }}>{f.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ fontFamily: BODY, color: MUTED, lineHeight: 1.7 }}>{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ INTEGRATIONS ════════════════════════════════════ */}
      <section className="py-20 px-6 border-t border-b" style={{ borderColor: BORDER, background: "#fff" }}>
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full border" style={{ color: OR, borderColor: `${OR}30`, background: `${OR}08`, fontFamily: BODY, letterSpacing: "0.06em" }}>
            {t.intBadge}
          </div>
          <h2 className="font-black mb-2" style={{ fontFamily: DISP, fontSize: "clamp(1.6rem,3vw,2.2rem)", letterSpacing: "-0.03em", lineHeight: 1.08, color: FG }}>{t.intH}</h2>
          <p className="text-sm mb-12" style={{ color: MUTED, fontFamily: BODY }}>{t.intSub}</p>
          <div className="flex flex-wrap justify-center items-center gap-6 mb-10">
            {[
              { src: "https://poble.com.au/images/partners/ubereats.svg", alt: "Uber Eats",  filter: "" },
              { src: "https://poble.com.au/images/partners/tyro.png",     alt: "Tyro",       filter: "brightness(0)" },
              { src: "https://poble.com.au/images/partners/stripe.svg",   alt: "Stripe",     filter: "" },
            ].map((p) => (
              <div key={p.alt} className="flex items-center justify-center px-8 py-5 rounded-2xl border" style={{ background: CARD, borderColor: BORDER, minWidth: "120px" }}>
                <img src={p.src} alt={p.alt} className="h-7 w-auto object-contain" style={p.filter ? { filter: p.filter } : {}} />
              </div>
            ))}
          </div>
          {/* Customer logos */}
          <p className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: MUTED, fontFamily: BODY, letterSpacing: "0.06em" }}>{t.trustedBy}</p>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {[
              { src: "https://poble.com.au/images/customer/The-Little-Parry-Logo.png.webp", alt: "The Little Parry" },
              { src: "https://poble.com.au/images/customer/Woojeong.jpg",                    alt: "Woojeong" },
              { src: "https://poble.com.au/images/customer/Kidsday.png",                     alt: "Kidsday" },
            ].map((logo) => (
              <img key={logo.alt} src={logo.src} alt={logo.alt} className="h-10 w-auto object-contain hover:opacity-100 transition-opacity" style={{ filter: "grayscale(100%)", opacity: 0.55 }} />
            ))}
          </div>
        </div>
      </section>

      {/* ══ TESTIMONIALS ════════════════════════════════════ */}
      <section className="py-24 px-6" style={{ background: "#FAFAFA" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full border" style={{ color: OR, borderColor: `${OR}30`, background: `${OR}08`, fontFamily: BODY, letterSpacing: "0.06em" }}>
              {t.reviewBadge}
            </div>
            <h2 className="font-black" style={{ fontFamily: DISP, fontSize: "clamp(1.8rem,3.5vw,2.6rem)", letterSpacing: "-0.03em", lineHeight: 1.08, color: FG }}>{t.reviewH}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {t.reviews.map((r, i) => (
              <div key={i} className="rounded-2xl p-8 border bg-white" style={{ borderColor: i === 1 ? `${OR}30` : BORDER, boxShadow: i === 1 ? `0 4px 24px ${OR}12` : "none" }}>
                <div className="flex gap-1 mb-5">{Array.from({ length: 5 }).map((_, j) => <Star key={j} size={14} fill={OR} color={OR} />)}</div>
                <p className="leading-relaxed mb-6" style={{ fontFamily: BODY, fontSize: "0.9rem", color: MUTED, lineHeight: 1.75, fontStyle: "italic" }}>"{r.quote}"</p>
                <div>
                  <div className="font-bold text-sm" style={{ fontFamily: DISP, color: FG }}>{r.name}</div>
                  <div className="text-xs mt-0.5" style={{ fontFamily: BODY, color: MUTED, letterSpacing: "0.02em" }}>{r.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA ══════════════════════════════════════════════ */}
      <section className="py-24 px-6" style={{ background: "#fff" }}>
        <div className="max-w-3xl mx-auto text-center rounded-3xl p-14 border relative overflow-hidden" style={{ background: CARD, borderColor: `${OR}25` }}>
          <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse at 50% 0%, ${OR}10 0%, transparent 65%)` }} />
          <div className="relative">
            <h2 className="font-black mb-4" style={{ fontFamily: DISP, fontSize: "clamp(2rem,4vw,3rem)", letterSpacing: "-0.04em", lineHeight: 1.05, color: FG }}>
              {t.ctaH}
            </h2>
            <p className="text-sm mb-10 max-w-md mx-auto leading-relaxed" style={{ fontFamily: BODY, color: MUTED, lineHeight: 1.75 }}>{t.ctaSub}</p>
            <div className="flex flex-wrap gap-3 justify-center mb-8">
              <Link to="/pricing" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm transition-all hover:scale-105" style={{ fontFamily: BODY, background: OR, color: "#fff", boxShadow: `0 8px 32px ${OR}40` }}>
                {t.ctaCta1} <ArrowRight size={15} />
              </Link>
              <Link to="/pricing" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm border transition-all" style={{ fontFamily: BODY, borderColor: `${OR}35`, color: OR }}>
                {t.ctaCta2}
              </Link>
            </div>
            <div className="flex flex-wrap justify-center gap-6">
              {t.ctaTrust.map((item) => (
                <div key={item} className="flex items-center gap-1.5 text-xs" style={{ fontFamily: BODY, color: MUTED }}>
                  <CheckCircle2 size={13} style={{ color: OR }} />{item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
