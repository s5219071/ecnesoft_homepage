import { useState } from "react";
import { Outlet, NavLink, Link } from "react-router";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import navLogo from "@/imports/ECENSOFT.PNG";
import { Globe, Menu, X, Phone, Mail, MapPin, Clock, ArrowRight, ShoppingCart } from "lucide-react";
import { useLang } from "../context/LangContext";
import { OR, BG, CARD, FG, MUTED, BORDER, CONTACT } from "../data";

const NAV = {
  en: [
    { label: "Features", to: "/features" },
    { label: "Pricing",  to: "/pricing"  },
    { label: "Hardware", to: "/hardware" },
    { label: "About",    to: "/about"    },
  ],
  ko: [
    { label: "기능",     to: "/features" },
    { label: "가격",     to: "/pricing"  },
    { label: "하드웨어", to: "/hardware" },
    { label: "소개",     to: "/about"    },
  ],
};

const HEADER_NAV = [
  {
    label: "Built For",
    to: "/features",
    items: ["Hospitality", "Retail", "Beauty", "Services"],
  },
  {
    label: "Products",
    to: "/pricing",
    items: ["Payments", "Customers", "Staff"],
  },
  {
    label: "Hardware",
    to: "/hardware",
    items: ["Register", "Accessories"],
  },
];

const FOOTER_COLS = {
  en: [
    { title: "Product",   links: [{ label: "Features", to: "/features" }, { label: "Pricing", to: "/pricing" }, { label: "Hardware", to: "/hardware" }] },
    { title: "Solutions", links: [{ label: "Restaurant · Café", to: "/features" }, { label: "Retail", to: "/features" }, { label: "Takeaway", to: "/features" }, { label: "Head Office", to: "/features" }] },
    { title: "Company",   links: [{ label: "About ECNESOFT", to: "/about" }, { label: "Contact", to: "/about" }] },
  ],
  ko: [
    { title: "제품",   links: [{ label: "기능", to: "/features" }, { label: "가격", to: "/pricing" }, { label: "하드웨어", to: "/hardware" }] },
    { title: "솔루션", links: [{ label: "레스토랑·카페", to: "/features" }, { label: "리테일", to: "/features" }, { label: "테이크아웃", to: "/features" }, { label: "Head Office", to: "/features" }] },
    { title: "회사",   links: [{ label: "ECNESOFT 소개", to: "/about" }, { label: "문의", to: "/about" }] },
  ],
};

export default function Layout() {
  const { lang, toggle } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = NAV[lang];
  const footerCols = FOOTER_COLS[lang];

  const navLinkStyle = ({ isActive }: { isActive: boolean }) => ({
    color: isActive ? OR : MUTED,
    fontWeight: isActive ? 600 : 500,
  });

  return (
    <div style={{ fontFamily: "'Instrument Sans','Noto Sans KR',sans-serif", background: BG, color: FG, minHeight: "100vh" }}>

      {/* ── Top nav ──────────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b" style={{ background: "rgba(255,255,255,0.96)", backdropFilter: "blur(16px)", borderColor: BORDER }}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
          <div className="flex items-center gap-8">
            <Link to="/about" className="focus:outline-none" aria-label="About ECNESOFT">
              <ImageWithFallback src={navLogo} alt="ECNESOFT" className="h-10 w-auto object-contain" style={{}} />
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {HEADER_NAV.map((item) => (
                <div key={item.label} className="group relative">
                  <NavLink
                    to={item.to}
                    className="block px-4 py-7 text-sm font-semibold transition-colors"
                    style={({ isActive }) => ({ color: isActive ? OR : FG })}
                  >
                    {item.label}
                  </NavLink>
                  <div className="pointer-events-none absolute left-0 top-full min-w-56 translate-y-2 rounded-lg border bg-white p-3 opacity-0 shadow-xl transition-all duration-150 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100" style={{ borderColor: BORDER }}>
                    {item.items.map((subItem) => (
                      <Link key={subItem} to={item.to} className="block rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-black/[0.04]" style={{ color: FG }}>
                        {subItem}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <Link to="/pricing" className="text-sm font-semibold transition-colors hover:opacity-75" style={{ color: FG }}>
              Sign in
            </Link>
            <Link to="/about" className="text-sm font-semibold transition-colors hover:opacity-75" style={{ color: FG }}>
              Support
            </Link>
            <Link to="/pricing" className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-black/[0.04]" aria-label="Cart" style={{ color: FG }}>
              <ShoppingCart size={20} />
            </Link>
          </div>

          <button className="md:hidden" style={{ color: MUTED }} onClick={() => setMenuOpen(!menuOpen)} aria-label="Open menu">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t px-6 py-5 flex flex-col gap-5" style={{ background: CARD, borderColor: BORDER }}>
            {HEADER_NAV.map((item) => (
              <div key={item.label}>
                <NavLink to={item.to} className="text-sm font-bold" style={navLinkStyle} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </NavLink>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {item.items.map((subItem) => (
                    <Link key={subItem} to={item.to} onClick={() => setMenuOpen(false)} className="text-sm" style={{ color: MUTED }}>
                      {subItem}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            <div className="flex items-center justify-between border-t pt-5" style={{ borderColor: BORDER }}>
              <Link to="/pricing" onClick={() => setMenuOpen(false)} className="text-sm font-semibold" style={{ color: FG }}>
                Sign in
              </Link>
              <Link to="/about" onClick={() => setMenuOpen(false)} className="text-sm font-semibold" style={{ color: FG }}>
                Support
              </Link>
              <Link to="/pricing" onClick={() => setMenuOpen(false)} className="flex h-10 w-10 items-center justify-center rounded-full" aria-label="Cart" style={{ color: FG }}>
                <ShoppingCart size={20} />
              </Link>
            </div>
          </div>
        )}
      </nav>

      <nav className="hidden fixed top-0 left-0 right-0 z-50 border-b" style={{ background: "rgba(255,255,255,0.94)", backdropFilter: "blur(16px)", borderColor: BORDER }}>
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-center md:py-4">
          <Link to="/" className="focus:outline-none">
            <ImageWithFallback src={navLogo} alt="ECNESOFT" className="h-10 w-auto object-contain md:h-12" style={{}} />
          </Link>

          <div className="hidden">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} style={navLinkStyle} className="text-sm transition-colors hover:opacity-90">
                {n.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden">
            <button onClick={toggle} className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-all" style={{ color: OR, borderColor: `${OR}40` }}>
              <Globe size={13} />{lang === "ko" ? "EN" : "한국어"}
            </button>
            <Link to="/pricing" className="text-sm px-5 py-2.5 rounded-lg font-bold transition-all hover:opacity-90" style={{ background: OR, color: "#fff" }}>
              {lang === "en" ? "Talk to an Expert" : "전문가 상담"}
            </Link>
          </div>

          <div className="absolute right-6 md:hidden flex items-center gap-3">
            <button onClick={toggle} className="flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full border" style={{ color: OR, borderColor: `${OR}40` }}>
              <Globe size={12} />{lang === "ko" ? "EN" : "KO"}
            </button>
            <button style={{ color: MUTED }} onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <div className="hidden md:flex max-w-7xl mx-auto px-6 pb-4 items-center justify-center gap-8">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} style={navLinkStyle} className="text-sm transition-colors hover:opacity-90">
              {n.label}
            </NavLink>
          ))}
          <button onClick={toggle} className="flex items-center gap-1.5 text-sm font-semibold transition-colors hover:opacity-90" style={{ color: OR }}>
            <Globe size={14} />한국어
          </button>
          <Link to="/pricing" className="text-sm font-bold transition-colors hover:opacity-90" style={{ color: OR }}>
            Talk to an Expert
          </Link>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t px-6 py-4 flex flex-col gap-4" style={{ background: CARD, borderColor: BORDER }}>
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} style={navLinkStyle} className="text-sm" onClick={() => setMenuOpen(false)}>
                {n.label}
              </NavLink>
            ))}
            <Link to="/pricing" onClick={() => setMenuOpen(false)} className="text-sm px-5 py-3 rounded-lg font-bold w-full block text-center" style={{ background: OR, color: "#fff" }}>
              {lang === "en" ? "Talk to an Expert" : "전문가 상담"}
            </Link>
          </div>
        )}
      </nav>

      {/* ── Page content ─────────────────────────────────── */}
      <main className="pt-20">
        <Outlet />
      </main>

      {/* ── Footer ───────────────────────────────────────── */}
      <footer className="border-t px-6 py-16" style={{ borderColor: BORDER }}>
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10 mb-12">
          <div>
            <ImageWithFallback src={navLogo} alt="ECNESOFT" className="h-8 w-auto object-contain mb-4" style={{}} />
            <p className="text-xs leading-relaxed mb-6" style={{ color: MUTED }}>
              {lang === "en" ? "The lightweight POS built for\nAussie venues." : "호주 매장을 위한\n경량 클라우드 POS."}
            </p>
            <div className="space-y-2.5">
              {[
                { icon: Phone, text: CONTACT.phone },
                { icon: Mail,  text: CONTACT.email },
                { icon: MapPin,text: CONTACT.addr  },
                { icon: Clock, text: lang === "en" ? CONTACT.hoursEn : CONTACT.hoursKo },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2 text-xs" style={{ color: MUTED }}>
                  <item.icon size={12} style={{ color: OR, flexShrink: 0, marginTop: "2px" }} />
                  {item.text}
                </div>
              ))}
            </div>
          </div>

          {footerCols.map((col) => (
            <div key={col.title}>
              <div className="text-sm font-bold mb-4" style={{ color: FG }}>{col.title}</div>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <NavLink to={l.to} className="text-xs transition-colors" style={{ color: MUTED }}>
                      {l.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="max-w-7xl mx-auto border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderColor: BORDER }}>
          <p className="text-xs" style={{ color: MUTED }}>© 2026 ECNESOFT PTY LTD. Australia.</p>
          <div className="flex flex-wrap gap-5">
            {(lang === "en"
              ? ["Privacy", "Terms", "Cookies", "User Manual"]
              : ["개인정보처리방침", "이용약관", "쿠키", "사용자 매뉴얼"]
            ).map((l) => (
              <a key={l} href="#" className="text-xs hover:underline" style={{ color: MUTED }}>{l}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ── Shared section wrapper ──────────────────────────────── */
export function Section({ children, className = "", style = {} }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return <section className={`py-24 px-6 ${className}`} style={style}>{children}</section>;
}

/* ── Shared page hero ────────────────────────────────────── */
export function PageHero({ badge, title, sub }: { badge: string; title: React.ReactNode; sub: string }) {
  return (
    <div className="py-24 px-6 text-center border-b" style={{ borderColor: BORDER }}>
      <div className="inline-block text-xs font-bold tracking-widest uppercase mb-5 px-3 py-1 rounded-full border" style={{ color: OR, borderColor: `${OR}30`, background: `${OR}10` }}>{badge}</div>
      <h1 className="font-black mb-4" style={{ fontFamily: "'Bricolage Grotesque','Noto Sans KR',sans-serif", fontSize: "clamp(2.2rem,5vw,3.8rem)", letterSpacing: "-0.04em", lineHeight: 1.05, color: FG }}>{title}</h1>
      <p className="max-w-xl mx-auto text-base leading-relaxed" style={{ color: MUTED }}>{sub}</p>
    </div>
  );
}

/* ── Shared CTA strip ────────────────────────────────────── */
export function CTAStrip({ lang }: { lang: "en" | "ko" }) {
  return (
    <div className="py-24 px-6">
      <div className="max-w-3xl mx-auto rounded-3xl p-14 text-center border relative overflow-hidden" style={{ background: CARD, borderColor: `${OR}30` }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse at 50% 0%, ${OR}18 0%, transparent 70%)` }} />
        <div className="relative">
          <h2 className="font-black mb-4" style={{ fontFamily: "'Bricolage Grotesque','Noto Sans KR',sans-serif", fontSize: "clamp(2rem,4vw,3rem)", letterSpacing: "-0.04em", lineHeight: 1.05, color: FG }}>
            {lang === "en" ? "Ready to Simplify?" : "지금 바로 시작하세요"}
          </h2>
          <p className="mb-8 text-sm" style={{ color: MUTED }}>
            {lang === "en" ? "30-day free trial · No credit card · Cancel anytime" : "30일 무료 체험 · 카드 불필요 · 언제든 해지"}
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/pricing" className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm hover:scale-105 transition-all" style={{ background: OR, color: "#fff", boxShadow: `0 8px 40px ${OR}40` }}>
              {lang === "en" ? "Start Free Trial" : "무료 체험 시작"} <ArrowRight size={15} />
            </Link>
            <Link to="/about" className="px-7 py-3.5 rounded-xl font-bold text-sm border transition-all" style={{ borderColor: BORDER, color: MUTED }}>
              {lang === "en" ? "Contact Us" : "문의하기"}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
