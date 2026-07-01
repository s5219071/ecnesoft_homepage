import { useLang } from "../context/LangContext";
import { PageHero, CTAStrip } from "../components/Layout";
import { OR, CARD, FG, MUTED, BORDER } from "../data";
import { HARDWARE } from "../data";

const HERO = {
  en: { badge: "Hardware", title: <>Works With What<br />You Already Have</>, sub: "Any iPad 7th Gen or later. Pair it with our recommended peripherals or bring your own compatible hardware." },
  ko: { badge: "하드웨어", title: <>기존 장비와<br />바로 연결됩니다</>, sub: "iPad 7세대 이상이면 바로 시작 가능합니다. 권장 주변기기를 구매하거나 기존 호환 장비를 사용하세요." },
} as const;

const IPAD_NOTE = {
  en: { title: "Works on Any iPad 7th Gen+", desc: "Poble POS runs natively on iPad. No proprietary hardware lock-in — use any iPad you already own or purchase one from Apple or any retailer.", note: "Recommended: iPad (9th Gen or later) or iPad Pro for the best performance." },
  ko: { title: "iPad 7세대 이상 모두 지원", desc: "POBLE POS는 iPad에서 네이티브로 실행됩니다. 전용 하드웨어 없이, 이미 보유 중인 iPad를 그대로 사용하거나 Apple에서 새로 구매하면 됩니다.", note: "권장: 최적의 성능을 위해 iPad (9세대 이상) 또는 iPad Pro를 추천합니다." },
} as const;

export default function Hardware() {
  const { lang } = useLang();
  const h = HERO[lang];
  const hardware = HARDWARE[lang];
  const ipad = IPAD_NOTE[lang];

  return (
    <>
      <PageHero badge={h.badge} title={h.title} sub={h.sub} />

      {/* ── iPad note ─────────────────────────────────────── */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-2xl p-8 border-2 flex flex-col md:flex-row gap-8 items-center" style={{ background: CARD, borderColor: `${OR}40` }}>
            <div className="text-6xl flex-shrink-0"></div>
            <div>
              <h3 className="text-xl font-black mb-2" style={{ color: FG }}>{ipad.title}</h3>
              <p className="text-sm leading-relaxed mb-3" style={{ color: MUTED }}>{ipad.desc}</p>
              <p className="text-xs" style={{ color: OR }}>{ipad.note}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Hardware grid ─────────────────────────────────── */}
      <section className="py-16 px-6 border-t" style={{ borderColor: BORDER }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-black mb-8" style={{ color: FG }}>
            {lang === "en" ? "Recommended Peripherals" : "권장 주변기기"}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {hardware.map((hw, i) => {
              const Icon = hw.icon;
              return (
                <div key={i} className="rounded-2xl p-7 border hover:border-orange-800 transition-all flex flex-col" style={{ background: CARD, borderColor: BORDER }}>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: `${OR}15` }}>
                    <Icon size={22} style={{ color: OR }} />
                  </div>
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-bold text-base" style={{ color: FG }}>{hw.name}</h3>
                  </div>
                  <div className="inline-block text-xs px-2 py-0.5 rounded-full mb-3 w-fit" style={{ background: `${OR}15`, color: OR }}>{hw.type}</div>
                  <p className="text-sm leading-relaxed mb-4 flex-1" style={{ color: MUTED }}>{hw.desc}</p>
                  <div className="text-lg font-black" style={{ color: FG }}>{hw.price}</div>
                </div>
              );
            })}
          </div>
          <p className="text-xs mt-8 text-center" style={{ color: MUTED }}>
            {lang === "en" ? "All prices are AUD and exclude GST. Contact us for volume or bundle pricing." : "모든 가격은 호주달러(AUD) 기준이며 GST 별도입니다. 대량 구매 또는 번들 가격은 문의하세요."}
          </p>
        </div>
      </section>

      <CTAStrip lang={lang} />
    </>
  );
}
