import { useState } from "react";
import { ChevronDown, CheckCircle2 } from "lucide-react";
import { useLang } from "../context/LangContext";
import { PageHero, CTAStrip } from "../components/Layout";
import { OR, CARD, FG, MUTED, BORDER } from "../data";
import { ADDONS } from "../data";

const T = {
  en: {
    badge: "Pricing",
    title: <>Transparent Pricing.<br />No Surprises.</>,
    sub: "Start free. Add modules as you grow. Cancel anytime.",
    baseName: "Basic Plan",
    basePromo: "Launch Promotion",
    baseDesc: "Everything a solo or small venue needs to get moving.",
    baseFeatures: [
      "Full core POS on any iPad 7th Gen+",
      "Tyro EFTPOS integration",
      "Real-time cloud backoffice",
      "Menu & inventory management",
      "Staff accounts & permissions",
      "Live sales reporting",
    ],
    baseCta: "Start Free — No Card Needed",
    baseWas: "was $60",
    addonsH: "Add Modules As You Grow",
    faqBadge: "Seamless Setup & Ongoing Support",
    faqH: "Common Questions",
    faqs: [
      { q: "How long does setup take?",         a: "Most venues are up and running within 24 hours. If you have an existing menu, we can import it for you instantly." },
      { q: "Do I need special hardware?",       a: "Poble is designed to run on any modern iPad (7th Gen or later). We also support standard thermal printers and cash drawers." },
      { q: "Is there a long-term contract?",    a: "No. We believe in our product, so we offer simple month-to-month plans. You can cancel at any time without penalty." },
      { q: "What if the internet drops?",       a: "Poble is built offline-first. Payments and orders keep running on the local device, then sync automatically when connectivity returns." },
      { q: "Is the Basic Plan really free?",    a: "Yes — it's a launch promotion. The standard price is $60/mo. Lock in the free tier while it lasts." },
    ],
    note: "All prices exclude GST · Annual billing = 2 months free · Cancel anytime",
  },
  ko: {
    badge: "가격",
    title: <>투명한 가격.<br />숨겨진 비용 없음.</>,
    sub: "무료로 시작. 성장에 맞춰 모듈 추가. 언제든 해지.",
    baseName: "베이직 플랜",
    basePromo: "런칭 프로모션",
    baseDesc: "소규모 매장이 빠르게 시작하기 위한 모든 것.",
    baseFeatures: [
      "iPad 7세대 이상에서 전체 POS 기능 제공",
      "Tyro EFTPOS 연동",
      "실시간 클라우드 백오피스",
      "메뉴 & 재고 관리",
      "직원 계정 & 권한 관리",
      "실시간 매출 리포트",
    ],
    baseCta: "무료로 시작 — 카드 불필요",
    baseWas: "원래 $60",
    addonsH: "성장에 맞춰 모듈 추가",
    faqBadge: "간편한 셋업 & 지속적인 지원",
    faqH: "궁금한 점이 있으신가요?",
    faqs: [
      { q: "설치에 얼마나 걸리나요?",            a: "대부분의 매장은 24시간 이내에 운영을 시작합니다. 기존 메뉴가 있으면 즉시 가져올 수 있습니다." },
      { q: "특수 하드웨어가 필요한가요?",        a: "POBLE은 iPad 7세대 이상에서 실행되도록 설계됐습니다. 일반 영수증 프린터와 캐쉬 드로어도 지원합니다." },
      { q: "장기 약정이 있나요?",                a: "없습니다. 저희는 제품을 신뢰하므로 월정액 구독만 제공합니다. 위약금 없이 언제든 해지할 수 있습니다." },
      { q: "인터넷이 끊기면 어떻게 되나요?",    a: "POBLE은 오프라인 우선으로 설계됐습니다. 기기에서 결제와 주문이 계속 운영되며, 연결이 복구되면 즉시 자동 동기화됩니다." },
      { q: "베이직 플랜이 정말 무료인가요?",    a: "네 — 런칭 프로모션입니다. 정상가는 $60/월입니다. 지금 무료 티어를 확보해 두세요." },
    ],
    note: "모든 가격 GST 별도 · 연간 결제 시 2개월 무료 · 언제든 해지 가능",
  },
} as const;

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b py-5 cursor-pointer" style={{ borderColor: BORDER }} onClick={() => setOpen(!open)}>
      <div className="flex items-center justify-between gap-4">
        <span className="font-semibold text-sm" style={{ color: FG }}>{q}</span>
        <ChevronDown size={16} style={{ color: MUTED, transform: open ? "rotate(180deg)" : "none", transition: "transform .2s", flexShrink: 0 }} />
      </div>
      {open && <p className="mt-3 text-sm leading-relaxed" style={{ color: MUTED }}>{a}</p>}
    </div>
  );
}

export default function Pricing() {
  const { lang } = useLang();
  const t = T[lang];
  const addons = ADDONS[lang];

  return (
    <>
      <PageHero badge={t.badge} title={t.title} sub={t.sub} />

      {/* ── Base plan ─────────────────────────────────────── */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-2xl p-8 border-2" style={{ background: CARD, borderColor: OR }}>
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <div className="inline-block text-xs font-bold px-3 py-1 rounded-full mb-4" style={{ background: OR, color: "#fff" }}>{t.basePromo}</div>
                <h3 className="text-2xl font-black mb-1" style={{ color: FG }}>{t.baseName}</h3>
                <p className="text-sm mb-5" style={{ color: MUTED }}>{t.baseDesc}</p>
                <div className="flex items-end gap-2 mb-6">
                  <span className="text-6xl font-black" style={{ color: OR }}>$0</span>
                  <div className="pb-2">
                    <div className="text-sm" style={{ color: MUTED }}>{lang === "en" ? "/mo" : "/월"}</div>
                    <div className="text-xs line-through" style={{ color: MUTED }}>{t.baseWas}</div>
                  </div>
                </div>
                <button className="w-full py-3.5 rounded-xl font-bold text-sm hover:opacity-90 transition-all" style={{ background: OR, color: "#fff" }}>{t.baseCta}</button>
              </div>
              <ul className="space-y-3">
                {t.baseFeatures.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 size={16} style={{ color: OR, flexShrink: 0 }} />
                    <span style={{ color: FG }}>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Add-ons ───────────────────────────────────────── */}
      <section className="py-16 px-6 border-t" style={{ borderColor: BORDER }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-black mb-8" style={{ color: FG }}>{t.addonsH}</h2>
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            {addons.map((a, i) => (
              <div key={i} className="rounded-xl p-5 border hover:border-orange-800 transition-all" style={{ background: CARD, borderColor: BORDER }}>
                <div className="font-bold text-sm mb-0.5" style={{ color: FG }}>{a.name}</div>
                {a.badge && <div className="text-xs mb-2" style={{ color: OR }}>{a.badge}</div>}
                <p className="text-xs leading-relaxed" style={{ color: MUTED }}>{a.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-center" style={{ color: MUTED }}>{t.note}</p>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────── */}
      <section className="py-20 px-6 border-t" style={{ borderColor: BORDER }}>
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full border" style={{ color: OR, borderColor: `${OR}30`, background: `${OR}10` }}>{t.faqBadge}</div>
            <h2 className="text-3xl font-black" style={{ color: FG }}>{t.faqH}</h2>
          </div>
          {t.faqs.map((f, i) => <FAQItem key={i} q={f.q} a={f.a} />)}
        </div>
      </section>

      <CTAStrip lang={lang} />
    </>
  );
}
