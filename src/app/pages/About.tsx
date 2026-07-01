import { useEffect, useState } from "react";
import { Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router";
// no router hooks needed — form is self-contained
import apexCoreSide from "@/imports/apexa-core-side.png";
import paymentHero from "@/imports/restaurant-ordering.png";
import posbankVideo from "@/imports/posbank.mp4";
import { useLang } from "../context/LangContext";
import { OR, CARD, FG, MUTED, BORDER, CONTACT } from "../data";

const T = {
  en: {
    badge: "About",
    title: <>Everything you need to run your<br />hospitality and retail business.</>,
    sub: "",
    storyH: "Our Story",
    story: [
      "ECNESOFT was founded with a single observation: Australian café and restaurant owners were stuck with bulky, expensive POS systems designed for overseas markets that didn't understand the nuances of Aussie hospitality — the surcharge culture, the Tyro terminal on every counter, the trust in local support.",
      "We built POBLE to change that. Lightweight, cloud-first, iPad-native — and obsessively focused on the things that matter most to Australian venues: speed at the counter, reliability when the internet wobbles, and CRM tools that actually build loyal regulars.",
      "Today, over 2,400 venues across Australia run on POBLE. We're still the same small team, still answering the phone ourselves, still shipping updates that venues actually asked for.",
    ],
    valuesH: "What We Stand For",
    values: [
      { icon: "", title: "Speed First",        desc: "Every design decision starts with: does this make the counter faster? If not, it doesn't ship." },
      { icon: "", title: "Built Local",        desc: "Tyro integration, GST-aware reporting, Australian payment surcharges — built in, not bolted on." },
      { icon: "", title: "Real Support",        desc: "You call 1300 966 963 and a person answers. No bots, no offshore queues. Mon–Fri 9AM–5PM AEST." },
      { icon: "", title: "No Lock-in, Ever",   desc: "Month-to-month subscriptions. Cancel anytime. Your data is yours — export it whenever you want." },
    ],
    contactH: "Talk to a POS Specialist",
    contactSub: "Find the perfect setup and pricing for your venue.",
    formName: "Name",
    formEmail: "Email",
    formVenue: "Venue name",
    formMsg: "Message",
    formBtn: "Send Enquiry",
  },
  ko: {
    badge: "소개",
    title: <>호주에서 만들고,<br />호주를 위해 설계했습니다.</>,
    sub: "POBLE POS는 ECNESOFT — 호주 현지 매장의 운영을 단순화하기 위해 설립된 호주 소프트웨어 회사의 제품입니다.",
    storyH: "우리의 이야기",
    story: [
      "ECNESOFT는 하나의 관찰에서 시작되었습니다. 호주 카페와 레스토랑 오너들이 호주 시장을 이해하지 못하는 해외 POS 시스템에 갇혀 있다는 것입니다 — 수수료 문화, 카운터마다 놓인 Tyro 단말기, 현지 지원에 대한 신뢰.",
      "우리는 POBLE을 그 해답으로 만들었습니다. 경량화, 클라우드 우선, iPad 네이티브 — 그리고 호주 매장에 가장 중요한 것들에 집중했습니다: 카운터에서의 속도, 인터넷이 흔들릴 때의 안정성, 그리고 실질적으로 단골을 만드는 CRM 도구.",
      "현재 호주 전역 2,400개 이상의 매장이 POBLE로 운영되고 있습니다. 우리는 여전히 같은 소규모 팀이며, 여전히 전화를 직접 받고, 여전히 매장들이 실제로 요청한 업데이트를 출시합니다.",
    ],
    valuesH: "우리가 지키는 것들",
    values: [
      { icon: "", title: "속도 최우선",         desc: "모든 설계 결정은 이 질문으로 시작합니다: 이게 카운터를 더 빠르게 만드나? 아니라면 출시하지 않습니다." },
      { icon: "", title: "현지에서 만든 제품", desc: "Tyro 연동, GST 인식 리포트, 호주 결제 수수료 — 나중에 추가된 게 아니라 처음부터 내장된 기능입니다." },
      { icon: "", title: "진짜 지원",           desc: "1300 966 963으로 전화하면 사람이 받습니다. 봇도 없고, 해외 콜센터도 없습니다. 월~금 오전 9시~오후 5시 AEST." },
      { icon: "", title: "약정 없음, 영원히",   desc: "월정액 구독. 언제든 해지 가능. 데이터는 언제든 내보낼 수 있습니다." },
    ],
    contactH: "POS 전문가와 상담하기",
    contactSub: "매장에 맞는 완벽한 구성과 가격을 찾아드립니다.",
    formName: "이름",
    formEmail: "이메일",
    formVenue: "매장 이름",
    formMsg: "메시지",
    formBtn: "문의 보내기",
  },
} as const;

const TYPEWRITER_TEXT = "Everything you need to run your\nhospitality and retail business.";

const SOLUTIONS = [
  {
    type: "Restaurant",
    title: "Designed for modern restaurants.",
    desc: "An all-in-one POS platform built for modern hospitality and retail. Seamlessly connect POS, online ordering, payments, reporting, and customer management to run your business faster, smarter, and with confidence.",
  },
  { type: "Cafe", title: "Cafe service", desc: "Keep queues moving with fast ordering, modifiers, takeaway flows and clear daily reporting." },
  { type: "Retail", title: "Retail selling", desc: "Track products, customers, payments and staff performance across every transaction." },
  { type: "Beauty", title: "Beauty bookings", desc: "Connect appointments, customer profiles and payments so your front desk stays calm and organised." },
  { type: "Butcher", title: "Butcher counters", desc: "Support weighed items, quick lookup products, receipt printing and precise end-of-day reconciliation." },
  { type: "Services", title: "Service businesses", desc: "Bring customer management, invoicing, payments and reporting into one simple workflow." },
];

const RESTAURANT_VIDEO_TEMPLATES = [
  {
    label: "Template 01",
    title: "Show the ordering flow",
    desc: "Use this slot for a short video showing table orders, modifiers, and kitchen-ready tickets.",
  },
  {
    label: "Template 02",
    title: "Show payments in action",
    desc: "Use this slot for a payment walkthrough, including split bills, surcharges, and receipt options.",
  },
  {
    label: "Template 03",
    title: "Show reporting and customers",
    desc: "Use this slot for reporting, staff performance, customer profiles, and daily close workflows.",
  },
];

export default function About() {
  const { lang } = useLang();
  const [typedTitle, setTypedTitle] = useState("");
  const [selectedSolution, setSelectedSolution] = useState("");
  const t = T[lang];
  const activeSolution = SOLUTIONS.find((item) => item.type === selectedSolution);

  useEffect(() => {
    setTypedTitle("");
    let index = 0;
    const interval = window.setInterval(() => {
      index += 1;
      setTypedTitle(TYPEWRITER_TEXT.slice(0, index));
      if (index >= TYPEWRITER_TEXT.length) {
        window.clearInterval(interval);
      }
    }, 34);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <>
      <section className="px-6 pt-20 pb-16 text-center border-b" style={{ borderColor: BORDER }}>
        <div className="max-w-5xl mx-auto">
          <h1 className="font-black max-w-4xl mx-auto mb-8" style={{ fontFamily: "'Bricolage Grotesque','Noto Sans KR',sans-serif", fontSize: "clamp(2rem,4.5vw,3.75rem)", lineHeight: 1.08, color: FG }}>
            <span style={{ whiteSpace: "pre-line" }}>{typedTitle}</span>
            <span className="inline-block w-[0.08em] translate-y-1 animate-pulse" style={{ background: FG, height: "0.85em", marginLeft: "0.08em" }} />
          </h1>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <Link to="/pricing" className="px-6 py-3 rounded-lg font-bold text-sm transition-all hover:opacity-90" style={{ background: FG, color: "#fff" }}>
              Get started
            </Link>
            <Link to="/about" className="px-6 py-3 rounded-lg font-bold text-sm border transition-all hover:bg-black/[0.03]" style={{ borderColor: BORDER, color: FG }}>
              Talk to an expert
            </Link>
          </div>
          <img src={paymentHero} alt="Customer paying at a retail POS counter" className="w-full rounded-lg object-cover" style={{ maxHeight: "720px" }} />
        </div>
      </section>

      {/* ── Story ─────────────────────────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
          <div
            className="group relative aspect-[4/3] overflow-hidden rounded-lg border bg-white"
            style={{ borderColor: BORDER }}
            onMouseEnter={(event) => {
              const video = event.currentTarget.querySelector("video");
              video?.play();
            }}
            onMouseLeave={(event) => {
              const video = event.currentTarget.querySelector("video");
              video?.pause();
              if (video) video.currentTime = 0;
            }}
          >
            <img src={apexCoreSide} alt="Apexa Core POS register side view" className="absolute inset-0 h-full w-full object-contain p-8 transition-opacity duration-300 group-hover:opacity-0" />
            <video src={posbankVideo} muted loop playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>

          <div>
            <h2 className="font-black mb-5" style={{ fontFamily: "'Bricolage Grotesque','Noto Sans KR',sans-serif", fontSize: "clamp(2rem,4vw,3.2rem)", lineHeight: 1.05, color: FG }}>
              Smarter operations for hospitality & retail.
            </h2>
            <p className="text-base leading-relaxed mb-8" style={{ color: MUTED }}>
              An all-in-one platform that connects POS, ordering, reporting and customer management to help businesses operate with confidence.
            </p>
            <a href="#contract" className="group inline-flex items-center gap-2 text-sm font-bold transition-colors" style={{ color: FG }}>
              Explore Ecnesoft Register
              <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-20 border-t pt-14" style={{ borderColor: BORDER }}>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
            <div>
              <h3 className="text-2xl font-black mb-2" style={{ color: FG }}>We recommend related solutions to customers.</h3>
              <p className="text-sm" style={{ color: MUTED }}>Choose your business type.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {SOLUTIONS.map((item) => {
                const active = selectedSolution === item.type;
                return (
                  <button
                    key={item.type}
                    type="button"
                    onClick={() => setSelectedSolution(item.type)}
                    className="px-4 py-2 rounded-lg border text-sm font-semibold transition-all"
                    style={{ background: active ? FG : CARD, color: active ? "#fff" : FG, borderColor: active ? FG : BORDER }}
                  >
                    {item.type}
                  </button>
                );
              })}
            </div>
          </div>

          {activeSolution && (
            <div className="rounded-lg border p-7" style={{ background: CARD, borderColor: BORDER }}>
              <div className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: OR }}>{activeSolution.type}</div>
              <h4 className="text-xl font-black mb-2" style={{ color: FG }}>{activeSolution.title}</h4>
              <p className="text-sm leading-relaxed" style={{ color: MUTED }}>{activeSolution.desc}</p>

              {activeSolution.type === "Restaurant" && (
                <div className="mt-8 space-y-4">
                  {RESTAURANT_VIDEO_TEMPLATES.map((template) => (
                    <div key={template.label} className="grid md:grid-cols-[minmax(220px,360px)_1fr] gap-5 rounded-lg border p-4" style={{ borderColor: BORDER }}>
                      <div className="aspect-video rounded-md border flex items-center justify-center text-xs font-bold uppercase tracking-widest" style={{ borderColor: BORDER, color: MUTED, background: "#fff" }}>
                        {template.label} video
                      </div>
                      <div className="flex flex-col justify-center">
                        <h5 className="font-black mb-2" style={{ color: FG }}>{template.title}</h5>
                        <p className="text-sm leading-relaxed" style={{ color: MUTED }}>{template.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ── Values ────────────────────────────────────────── */}
      <section className="py-20 px-6 border-t" style={{ borderColor: BORDER }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-black mb-10 text-center" style={{ color: FG }}>{t.valuesH}</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {t.values.map((v, i) => (
              <div key={i} className="rounded-2xl p-7 border hover:border-orange-800 transition-all" style={{ background: CARD, borderColor: BORDER }}>
                <h3 className="font-bold text-base mb-2" style={{ color: FG }}>{v.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: MUTED }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ───────────────────────────────────────── */}
      <section className="py-24 px-6 border-t" style={{ borderColor: BORDER }}>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16">
          {/* Info */}
          <div>
            <h2 className="text-2xl font-black mb-4" style={{ color: FG }}>{t.contactH}</h2>
            <p className="text-sm leading-relaxed mb-10" style={{ color: MUTED }}>{t.contactSub}</p>
            <div className="space-y-5">
              {[
                { icon: Phone, label: CONTACT.phone },
                { icon: Mail,  label: CONTACT.email },
                { icon: MapPin,label: CONTACT.addr  },
                { icon: Clock, label: lang === "en" ? CONTACT.hoursEn : CONTACT.hoursKo },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${OR}15` }}>
                    <item.icon size={16} style={{ color: OR }} />
                  </div>
                  <span className="text-sm pt-2" style={{ color: MUTED }}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            {[
              { id: "name",  label: t.formName,  type: "text" },
              { id: "email", label: t.formEmail, type: "email" },
              { id: "venue", label: t.formVenue, type: "text" },
            ].map((f) => (
              <div key={f.id}>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: MUTED }}>{f.label}</label>
                <input type={f.type} className="w-full px-4 py-3 rounded-xl text-sm outline-none border focus:border-orange-600 transition-colors" style={{ background: CARD, borderColor: BORDER, color: FG }} />
              </div>
            ))}
            <div>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: MUTED }}>{t.formMsg}</label>
              <textarea rows={4} className="w-full px-4 py-3 rounded-xl text-sm outline-none border focus:border-orange-600 transition-colors resize-none" style={{ background: CARD, borderColor: BORDER, color: FG }} />
            </div>
            <button type="submit" className="flex items-center gap-2 w-full justify-center py-3.5 rounded-xl font-bold text-sm hover:opacity-90 transition-all" style={{ background: OR, color: "#fff" }}>
              {t.formBtn} <ArrowRight size={15} />
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
