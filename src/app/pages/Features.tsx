import { useLang } from "../context/LangContext";
import { PageHero, CTAStrip } from "../components/Layout";
import { OR, CARD, FG, MUTED, BORDER } from "../data";
import { FEATURES } from "../data";

const SOLUTIONS = {
  en: [
    { icon: "", name: "Restaurant · Café",   desc: "Table ordering, kitchen KDS, Table Booking, Uber Eats integration — the full restaurant stack." },
    { icon: "", name: "Retail · Boutique",   desc: "Barcode scanning, inventory automation, loyalty points, staff access control & label sales system." },
    { icon: "", name: "Takeaway Shop",        desc: "Fast checkout & offline mode, quick menu edits, online reporting — perfect for high-volume takeaway." },
    { icon: "", name: "Head Office",          desc: "Centralised HQ dashboard, branch comparison analytics, unified menu management across all venues." },
  ],
  ko: [
    { icon: "", name: "레스토랑·카페",       desc: "테이블 오더, 주방 KDS, Table Booking, Uber Eats 통합 — 풀 레스토랑 스택." },
    { icon: "", name: "소매·리테일",         desc: "바코드 스캔, 재고 자동화, 로열티 포인트, 직원 권한 관리 및 라벨링 세일즈 시스템." },
    { icon: "", name: "Takeaway Shop",        desc: "빠른 결제 및 오프라인 모드, 간편 메뉴 편집, 온라인 레포트." },
    { icon: "", name: "Head Office",          desc: "본사 통합 관제, 지점별 비교 분석, 중앙화된 메뉴 관리." },
  ],
} as const;

const HERO = {
  en: { badge: "Features", title: <>Everything Your Store<br />Needs to Thrive</>, sub: "POBLE POS is built for Australian venues — powerful features wrapped in the most intuitive iPad interface on the market." },
  ko: { badge: "핵심 기능", title: <>매장 운영에 필요한<br />모든 것, 하나로</>, sub: "POBLE POS는 호주 매장 환경에 최적화된 강력한 기능을 가장 직관적인 iPad UI로 제공합니다." },
} as const;

export default function Features() {
  const { lang } = useLang();
  const h = HERO[lang];
  const features = FEATURES[lang];
  const solutions = SOLUTIONS[lang];

  return (
    <>
      <PageHero badge={h.badge} title={h.title} sub={h.sub} />

      {/* ── Feature grid ─────────────────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="rounded-2xl p-7 border group hover:border-orange-800 transition-all" style={{ background: CARD, borderColor: BORDER }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform" style={{ background: `${OR}15` }}>
                  <Icon size={22} style={{ color: OR }} />
                </div>
                <h3 className="font-bold text-base mb-2" style={{ color: FG }}>{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: MUTED }}>{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Solutions by industry ─────────────────────────── */}
      <section className="py-24 px-6 border-t" style={{ borderColor: BORDER }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full border" style={{ color: OR, borderColor: `${OR}30`, background: `${OR}10` }}>
              {lang === "en" ? "Industry Solutions" : "업종별 솔루션"}
            </div>
            <h2 className="text-3xl font-black" style={{ color: FG }}>
              {lang === "en" ? "Built for Every Australian Business" : "모든 업종을 위한 ECNESOFT 솔루션"}
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {solutions.map((s, i) => (
              <div key={i} className="rounded-2xl p-7 border hover:border-orange-800 transition-all" style={{ background: CARD, borderColor: BORDER }}>
                <div className="text-3xl mb-4">{s.icon}</div>
                <h3 className="font-bold text-base mb-2" style={{ color: FG }}>{s.name}</h3>
                <p className="text-sm leading-relaxed" style={{ color: MUTED }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTAStrip lang={lang} />
    </>
  );
}
