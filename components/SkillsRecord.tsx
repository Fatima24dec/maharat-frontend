"use client";

import { useEffect, useRef, useState } from "react";
import type { Skill } from "@/types";

type Lang = "ar" | "en";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const NAVY = "#202C54";
const BLUE = "#0075BE";
const PLUM = "#913089";
const ACCENTS = [BLUE, PLUM, NAVY, BLUE, PLUM, NAVY];
const AUTO_MS = 4000;
const PER_VIEW = 3;

const dict = {
  ar: {
    system: "مهارات",
    college: "الكلية التقنية العالمية",
    tagline: "سجلك المهاري في مكان واحد — موثّق ومعتمد من الكلية",
    login: "الدخول / التسجيل",
    nav: [{ h: "الرئيسية", a: "#top" }, { h: "كيف يعمل", a: "#steps" }, { h: "الفعاليات", a: "#events" }, { h: "الأرقام", a: "#stats" }],
    heroA: "مهاراتك تستحق",
    heroB: "أن تُوثّق",
    stepsTitle: "من التسجيل إلى الوثيقة",
    stepsSub: "أربع خطوات تفصلك عن سجل معتمد تضيفينه لسيرتك الذاتية",
    eventsTitle: "التدريب القادم",
    eventsSub: "احجزي مقعدك، واحضري، وتُضاف الساعات لسجلك بعد اعتماد الجهة المانحة",
    statsTitle: "ما أنجزته مهارات حتى اليوم",
    tracksTitle: "المسارات المعتمدة",
    tracksSub: "كل نشاط في المنصة يندرج تحت أحد هذه المسارات",
    activity: "نشاطاً",
    seats: "مقعد",
    hours: "ساعة",
    sessions: "جلسة",
    register: "سجّلي الآن",
    rights: "جميع الحقوق محفوظة",
    credit: "تصميم وتطوير",
    me: "فاطمة الإبراهيم",
    cols: [
      { h: "المنصة", i: ["الفعاليات والورش", "المسارات المعتمدة", "دليل المستخدم"] },
      { h: "الدعم", i: ["الأسئلة الشائعة", "تواصلي معنا", "الإبلاغ عن مشكلة"] },
      { h: "النظام", i: ["سياسة الخصوصية", "شروط الاستخدام", "لائحة الأنشطة"] },
    ],
  },
  en: {
    system: "Maharat",
    college: "International Technical College",
    tagline: "Your skills record in one place — verified and approved by the college",
    login: "Sign in / Register",
    nav: [{ h: "Home", a: "#top" }, { h: "How it works", a: "#steps" }, { h: "Events", a: "#events" }, { h: "Numbers", a: "#stats" }],
    heroA: "YOUR SKILLS DESERVE",
    heroB: "TO BE ON RECORD",
    stepsTitle: "FROM SIGN-UP TO CERTIFICATE",
    stepsSub: "Four steps between you and an approved record you can attach to your CV",
    eventsTitle: "UPCOMING TRAINING",
    eventsSub: "Reserve a seat, attend, and the hours land in your record once the issuer approves",
    statsTitle: "What the platform has recorded so far",
    tracksTitle: "APPROVED TRACKS",
    tracksSub: "Every activity on the platform belongs to one of these tracks",
    activity: "activities",
    seats: "seats",
    hours: "hours",
    sessions: "sessions",
    register: "Register now",
    rights: "All rights reserved",
    credit: "Designed & developed by",
    me: "Fatima Alibrahim",
    cols: [
      { h: "Platform", i: ["Events & workshops", "Approved tracks", "User guide"] },
      { h: "Support", i: ["FAQ", "Contact us", "Report an issue"] },
      { h: "Legal", i: ["Privacy policy", "Terms of use", "Activities policy"] },
    ],
  },
};

const paths = {
  pen: "M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4 12.5-12.5z",
  clock: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2",
  check: "M9 12l2 2 4-4M12 21a9 9 0 100-18 9 9 0 000 18z",
  doc: "M7 3h7l4 4v14H7zM14 3v4h4M10 13h6M10 17h4",
};

const featuresAr = [
  { d: paths.pen, h: "أضيفي نشاطك", p: "دورة أو ورشة أو تطوّع — أضيفيها بدقيقة واحدة" },
  { d: paths.clock, h: "ساعاتك محسوبة", p: "المجموع يتحدّث تلقائياً مع كل اعتماد جديد" },
  { d: paths.check, h: "اعتماد من الجهة", p: "النادي أو القسم يراجع الطلب ويوثّقه رسمياً" },
  { d: paths.doc, h: "وثيقة جاهزة", p: "سجل بترويسة الكلية تُرفقينه مع أي تقديم" },
];
const featuresEn = [
  { d: paths.pen, h: "Add an activity", p: "A course, a workshop or volunteering — logged in a minute" },
  { d: paths.clock, h: "Hours add up", p: "Your total updates with every new approval" },
  { d: paths.check, h: "Issuer approval", p: "The club or department reviews and verifies the request" },
  { d: paths.doc, h: "A ready document", p: "A record on college letterhead to attach to any application" },
];

const stepsAr = [
  { d: paths.check, h: "ادخلي بحسابك", p: "نفس بيانات بوابة الكلية", more: "لا حساب جديد ولا كلمة مرور إضافية — دخول مباشر ببياناتك الجامعية" },
  { d: paths.pen, h: "عبّئي الطلب", p: "النشاط والجهة والساعات", more: "اختاري المسار، اكتبي اسم الجهة وعدد الساعات، وأرفقي صورة الشهادة" },
  { d: paths.clock, h: "تتم المراجعة", p: "من وحدة الأنشطة", more: "ثلاثة أيام عمل كحد أقصى، ويصلك إشعار بالاعتماد أو بطلب توضيح" },
  { d: paths.doc, h: "حمّلي سجلك", p: "ملف PDF معتمد", more: "وثيقة مختومة بترويسة الكلية تحوي كل نشاط معتمد ومجموع ساعاتك" },
];
const stepsEn = [
  { d: paths.check, h: "Sign in", p: "Your college portal account", more: "No new account and no extra password — straight in with your student credentials" },
  { d: paths.pen, h: "Fill the request", p: "Activity, issuer and hours", more: "Pick the track, enter the issuer and the hours, and attach the certificate" },
  { d: paths.clock, h: "It gets reviewed", p: "By the activities unit", more: "Three working days at most, then a notification with the decision" },
  { d: paths.doc, h: "Download the record", p: "An approved PDF", more: "A stamped document on college letterhead with every approved activity and your total hours" },
];

const eventsAr = [
  { img: "/web.jpg", t: "ابني موقعك الأول بـ Next.js", o: "نادي مَصدر", d: "٣ ديسمبر ٢٠٢٦", k: "ورشة", hrs: "٦", seats: "١٢", ses: "٢", more: "معمل الحاسب ٢ · تحتاجين لابتوب · تخرجين بموقع منشور باسمك" },
  { img: "/data.webp", t: "تحليل البيانات بـ Python", o: "قسم تقنية المعلومات", d: "٨ ديسمبر ٢٠٢٦", k: "دورة", hrs: "١٢", seats: "٢٥", ses: "٤", more: "معمل الحاسب ١ · بيانات حقيقية وتقرير في النهاية" },
  { img: "/design.jpg", t: "تصميم واجهات المستخدم بـ Figma", o: "وحدة الأنشطة الطلابية", d: "١٤ ديسمبر ٢٠٢٦", k: "ورشة", hrs: "٨", seats: "٢٠", ses: "٣", more: "قاعة التدريب · تصممين تطبيقاً كاملاً لملف أعمالك" },
  { img: "/security.jpg", t: "أساسيات الأمن السيبراني", o: "نادي الأمن", d: "٢١ ديسمبر ٢٠٢٦", k: "دورة", hrs: "١٠", seats: "٣٠", ses: "٤", more: "معمل الحاسب ١ · تدريب عملي على الاختبار الأخلاقي" },
  { img: "/ai.webp", t: "الذكاء الاصطناعي في بيئة العمل", o: "نادي مَصدر", d: "٢٨ ديسمبر ٢٠٢٦", k: "ورشة", hrs: "٥", seats: "٤٠", ses: "٢", more: "قاعة المحاضرات · أدوات تختصر ساعات من مهامك" },
  { img: "/interview.jpg", t: "الاستعداد للمقابلات التقنية", o: "عمادة شؤون الطلاب", d: "٥ يناير ٢٠٢٧", k: "فعالية", hrs: "٦", seats: "٦٠", ses: "١", more: "مركز المؤتمرات · مقابلات تجريبية مع مهندسين" },
];
const eventsEn = [
  { img: "/web.jpg", t: "Build your first Next.js site", o: "Masdar Club", d: "3 Dec 2026", k: "Workshop", hrs: "6", seats: "12", ses: "2", more: "Lab 2 · laptop required · you leave with a published site" },
  { img: "/data.webp", t: "Data analysis with Python", o: "IT Department", d: "8 Dec 2026", k: "Course", hrs: "12", seats: "25", ses: "4", more: "Lab 1 · real data and a report at the end" },
  { img: "/design.jpg", t: "UI design with Figma", o: "Student Activities Unit", d: "14 Dec 2026", k: "Workshop", hrs: "8", seats: "20", ses: "3", more: "Training room · design a full app for your portfolio" },
  { img: "/security.jpg", t: "Cybersecurity fundamentals", o: "Security Club", d: "21 Dec 2026", k: "Course", hrs: "10", seats: "30", ses: "4", more: "Lab 1 · hands-on ethical testing practice" },
  { img: "/ai.webp", t: "AI in the workplace", o: "Masdar Club", d: "28 Dec 2026", k: "Workshop", hrs: "5", seats: "40", ses: "2", more: "Lecture hall · tools that cut hours out of your tasks" },
  { img: "/interview.jpg", t: "Technical interview prep", o: "Deanship of Student Affairs", d: "5 Jan 2027", k: "Event", hrs: "6", seats: "60", ses: "1", more: "Conference centre · mock interviews with engineers" },
];

const statsAr = [
  { v: 1240, pre: "+", l: "نشاط موثّق" },
  { v: 860, pre: "+", l: "طالبة مشاركة" },
  { v: 9500, pre: "+", l: "ساعة تدريبية" },
  { v: 32, pre: "", l: "جهة مانحة" },
];
const statsEn = [
  { v: 1240, pre: "+", l: "Verified activities" },
  { v: 860, pre: "+", l: "Participating students" },
  { v: 9500, pre: "+", l: "Training hours" },
  { v: 32, pre: "", l: "Issuing bodies" },
];

const tracksAr = [
  { h: "تطوير الويب", p: "واجهات أمامية وخلفية وقواعد بيانات", n: 310 },
  { h: "الذكاء الاصطناعي", p: "تعلّم الآلة وتحليل البيانات", n: 184 },
  { h: "الأمن السيبراني", p: "حماية الشبكات والاختبار الأخلاقي", n: 152 },
  { h: "التصميم الرقمي", p: "تجربة المستخدم وواجهاته", n: 196 },
  { h: "ريادة الأعمال", p: "بناء المنتجات وعرضها", n: 128 },
  { h: "العمل التطوعي", p: "مبادرات مجتمعية داخل الكلية وخارجها", n: 270 },
];
const tracksEn = [
  { h: "Web development", p: "Front end, back end and databases", n: 310 },
  { h: "Artificial intelligence", p: "Machine learning and data analysis", n: 184 },
  { h: "Cybersecurity", p: "Network defence and ethical testing", n: 152 },
  { h: "Digital design", p: "User experience and interfaces", n: 196 },
  { h: "Entrepreneurship", p: "Building products and pitching them", n: 128 },
  { h: "Volunteering", p: "Community initiatives inside and outside the college", n: 270 },
];

function Icon({ d, size = "h-9 w-9", color = NAVY }: { d: string; size?: string; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round" className={size}>
      <path d={d} />
    </svg>
  );
}

function TrackShape({ i, c }: { i: number; c: string }) {
  const shapes = [
    <g key="a"><circle cx="34" cy="34" r="22" fill={c} /><rect x="60" y="22" width="42" height="24" rx="12" fill={c} opacity=".35" /><rect x="12" y="68" width="90" height="24" rx="12" fill={c} opacity=".6" /></g>,
    <g key="b"><rect x="12" y="52" width="22" height="40" rx="8" fill={c} opacity=".4" /><rect x="44" y="30" width="22" height="62" rx="8" fill={c} opacity=".7" /><rect x="76" y="12" width="22" height="80" rx="8" fill={c} /></g>,
    <g key="c"><path d="M56 10 L100 28 V58 C100 80 80 92 56 100 C32 92 12 80 12 58 V28 Z" fill={c} /><circle cx="56" cy="52" r="14" fill="#fff" /></g>,
    <g key="d"><rect x="14" y="14" width="38" height="38" rx="12" fill={c} /><rect x="60" y="14" width="38" height="38" rx="19" fill={c} opacity=".4" /><rect x="14" y="60" width="38" height="38" rx="19" fill={c} opacity=".65" /><rect x="60" y="60" width="38" height="38" rx="12" fill={c} opacity=".25" /></g>,
    <g key="e"><path d="M18 92 L48 44 L72 70 L98 20" stroke={c} strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle cx="98" cy="20" r="11" fill={c} /></g>,
    <g key="f"><circle cx="40" cy="42" r="24" fill={c} opacity=".55" /><circle cx="72" cy="62" r="30" fill={c} /><circle cx="30" cy="82" r="14" fill={c} opacity=".3" /></g>,
  ];
  return <svg viewBox="0 0 112 112" className="h-10 w-10">{shapes[i % shapes.length]}</svg>;
}

function CountUp({
  value, locale, prefix = "", className, style, duration = 1700,
}: {
  value: number; locale: string; prefix?: string;
  className?: string; style?: React.CSSProperties; duration?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [n, setN] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const raf = requestAnimationFrame(() => setN(value));
      return () => cancelAnimationFrame(raf);
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || started.current) return;
        started.current = true;
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / duration);
          setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.35 });

    io.observe(el);
    return () => io.disconnect();
  }, [value, duration]);

  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: "tabular-nums", ...style }}>
      {prefix}{n.toLocaleString(locale)}
    </span>
  );
}

export default function SkillsRecord({ skills }: { skills: Skill[] }) {
  const [lang, setLang] = useState<Lang>("ar");
  const [loading, setLoading] = useState(false);
  const [booting, setBooting] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [onDark, setOnDark] = useState(false);
  const [year, setYear] = useState<number | null>(null);
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const stepsRef = useRef<HTMLElement | null>(null);
  const eventsRef = useRef<HTMLElement | null>(null);
  const idleTimer = useRef<number | undefined>(undefined);
  const lastY = useRef(0);

  /* شاشة الفتح: تختفي بعد تحميل الصور والخطوط، وبحد أدنى ٧٠٠ms */
  useEffect(() => {
    const minimum = new Promise<void>((r) => setTimeout(r, 700));

    const loaded =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((r) =>
            window.addEventListener("load", () => r(), { once: true })
          );

    Promise.all([minimum, loaded]).then(() => setBooting(false));
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 80);

      // يختفي عند النزول، يرجع عند الطلوع
      setHidden(y > lastY.current && y > 120);
      lastY.current = y;

      setScrolling(true);
      window.clearTimeout(idleTimer.current);
      idleTimer.current = window.setTimeout(() => setScrolling(false), 260);

      const probe = 34;
      const hit = [stepsRef.current, eventsRef.current].some((el) => {
        if (!el) return false;
        const b = el.getBoundingClientRect();
        return b.top <= probe && b.bottom >= probe;
      });
      setOnDark(hit);
    };

    // التأجيل خارج جسم الـ effect حتى لا تُستدعى setState أثناءه
    const raf = requestAnimationFrame(() => {
      setYear(new Date().getFullYear());
      onScroll();
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.clearTimeout(idleTimer.current);
    };
  }, []);

  const ar = lang === "ar";
  const t = dict[lang];
  const locale = ar ? "ar-EG" : "en-US";

  const changeLang = (next: Lang) => {
    if (next === lang) return;
    setLoading(true);
    window.setTimeout(() => {
      setLang(next);
      setIdx(0);
      setLoading(false);
    }, 650);
  };

  useEffect(() => {
    document.title = t.system;
    document.documentElement.lang = lang;
  }, [lang, t.system]);

  const features = ar ? featuresAr : featuresEn;
  const steps = ar ? stepsAr : stepsEn;
  const events = ar ? eventsAr : eventsEn;
  const stats = ar ? statsAr : statsEn;
  const tracks = ar ? tracksAr : tracksEn;

  const maxIdx = Math.max(0, events.length - PER_VIEW);

  useEffect(() => {
    if (paused || loading || booting) return;
    const id = setInterval(() => setIdx((v) => (v >= maxIdx ? 0 : v + 1)), AUTO_MS);
    return () => clearInterval(id);
  }, [paused, loading, booting, maxIdx]);

  const go = (dir: number) => setIdx((v) => Math.min(maxIdx, Math.max(0, v + dir)));

  const lightText = !scrolled || onDark;
  const glass = scrolled && scrolling;
  const busy = loading || booting;

  return (
    <div id="top" dir={ar ? "rtl" : "ltr"} className="min-h-screen overflow-x-hidden bg-white text-slate-900">

      {/* ===== شاشة التحميل ===== */}
      {/* ===== شاشة التحميل ===== */}
      <div
        aria-hidden={!busy}
        className={`fixed inset-0 z-[100] grid place-items-center transition-opacity duration-500 ${
          busy ? "opacity-100" : "pointer-events-none opacity-0"}`}
        style={{ background: NAVY }}>
        <div className="flex flex-col items-center gap-7">
          <img src={`${BASE}/logo.png`} alt=""
            className="h-16 w-16 object-contain brightness-0 invert" />
          <div className="h-9 w-9 animate-spin rounded-full border-2 border-white/25 border-t-white" />
        </div>
      </div>

      {/* ===== الهيدر ===== */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${hidden ? "-translate-y-full" : "translate-y-0"}`}
        style={
          glass
            ? {
                background: onDark ? "rgba(26,36,70,.55)" : "rgba(255,255,255,.55)",
                backdropFilter: "blur(20px) saturate(180%)",
                WebkitBackdropFilter: "blur(20px) saturate(180%)",
                borderBottom: `1px solid ${onDark ? "rgba(255,255,255,.10)" : "rgba(15,23,42,.06)"}`,
              }
            : {
                background: "transparent",
                backdropFilter: "none",
                WebkitBackdropFilter: "none",
                borderBottom: "1px solid transparent",
              }
        }>
        <div className="mx-auto flex h-16 max-w-7xl items-center px-8">
          <div className="flex items-center gap-2.5">
            <img src={`${BASE}/logo.png`} alt=""
              className={`h-9 w-9 object-contain transition-all duration-500 ${lightText ? "brightness-0 invert" : ""}`} />
            <span className="text-lg font-extrabold tracking-tight transition-colors duration-500"
              style={{ color: lightText ? "#fff" : NAVY }}>
              {t.system}
            </span>
          </div>

          <nav className="mx-auto hidden items-center gap-9 text-[14px] font-medium md:flex">
            {t.nav.map((l) => (
              <a key={l.h} href={l.a} className="transition-colors duration-500"
                style={{ color: lightText ? "rgba(255,255,255,.85)" : "#334155" }}>
                {l.h}
              </a>
            ))}
          </nav>

          <div className="ms-auto flex items-center gap-5 md:ms-0">
            <div className="flex items-center gap-1.5 text-[14px] font-semibold">
              <button type="button" onClick={() => changeLang("ar")} className="outline-none transition-colors"
                style={{ color: ar ? (lightText ? "#fff" : NAVY) : (lightText ? "rgba(255,255,255,.5)" : "#94A3B8") }}>
                AR
              </button>
              <span style={{ color: lightText ? "rgba(255,255,255,.35)" : "#CBD5E1" }}>/</span>
              <button type="button" onClick={() => changeLang("en")} className="outline-none transition-colors"
                style={{ color: !ar ? (lightText ? "#fff" : NAVY) : (lightText ? "rgba(255,255,255,.5)" : "#94A3B8") }}>
                EN
              </button>
            </div>

            <button className="flex items-center gap-2 rounded-full px-4 py-2 text-[14px] font-medium outline-none transition-all duration-500"
              style={{
                background: lightText ? "rgba(255,255,255,.12)" : "rgba(15,23,42,.05)",
                color: lightText ? "#fff" : "#1E293B",
              }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
                <circle cx="12" cy="8" r="3.2" />
                <path d="M5 20a7 7 0 0114 0" strokeLinecap="round" />
              </svg>
              {t.login}
            </button>
          </div>
        </div>
      </header>

      {/* ===== الواجهة ===== */}
      <section className="relative h-screen w-full overflow-hidden">
        <img src={`${BASE}/hero.jpg`} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0"
          style={{ background: "radial-gradient(70% 60% at 50% 42%, rgba(32,44,84,.52) 0%, rgba(32,44,84,.14) 100%)" }} />
        <div className="absolute inset-x-0 bottom-0 h-28"
          style={{ background: "linear-gradient(to top, #FFFFFF 0%, rgba(255,255,255,0) 100%)" }} />

        <div className="relative flex h-full flex-col items-center justify-center px-6 pb-44 text-center text-white">
          <h1 className="rise max-w-4xl text-4xl font-extrabold leading-[1.55] tracking-tight drop-shadow md:text-7xl">
            {t.heroA}<br />{t.heroB}
          </h1>
          <p className="rise mt-8 max-w-xl text-base text-white/85 drop-shadow md:text-lg"
            style={{ animationDelay: ".1s" }}>
            {t.tagline}
          </p>
        </div>
      </section>

      {/* ===== بطاقات الواجهة ===== */}
      <section className="bg-white px-6 pb-28">
        <div className="relative z-10 mx-auto -mt-28 grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => {
            const c = ACCENTS[i % ACCENTS.length];
            return (
              <div key={f.h}
                className="rise rounded-[28px] bg-white px-9 py-12 transition-all duration-500 ease-out hover:-translate-y-2 hover:scale-[1.03]"
                style={{
                  animationDelay: `${0.25 + i * 0.08}s`,
                  boxShadow: "0 1px 2px rgba(32,44,84,.05), 0 18px 50px rgba(32,44,84,.13)",
                }}>
                <div className="grid h-14 w-14 place-items-center rounded-2xl" style={{ background: `${c}14` }}>
                  <Icon d={f.d} size="h-7 w-7" color={c} />
                </div>
                <h3 className="mt-8 text-xl font-semibold tracking-tight" style={{ color: NAVY }}>{f.h}</h3>
                <div className="my-5 h-px w-full bg-slate-200" />
                <p className="text-[15px] leading-relaxed text-slate-500">{f.p}</p>
              </div>
            );
          })}
        </div>
      </section>

      <div className="h-px w-full bg-slate-200" />

      {/* ===== الخطوات ===== */}
      <section id="steps" ref={stepsRef} style={{ background: NAVY }} className="text-white">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">{t.stepsTitle}</h2>
          <p className="mt-4 max-w-xl text-[15px] text-white/50">{t.stepsSub}</p>

          <div className="group/steps relative mt-20">
            <div className="absolute inset-x-6 top-7 hidden h-px lg:block" style={{ background: `${BLUE}66` }} />

            <div className="grid gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <div key={s.h} className="group relative px-6 transition-all duration-500 ease-out hover:translate-y-3 hover:scale-[1.06]">
                  <div className="relative z-10 grid h-14 w-14 place-items-center rounded-full border-2 transition-all duration-500"
                    style={{ background: NAVY, borderColor: `${BLUE}66` }}>
                    <Icon d={s.d} size="h-6 w-6" color={BLUE} />
                  </div>

                  <div className="mt-7 text-[11px] font-bold tracking-widest" style={{ color: BLUE }}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mt-2 text-lg font-bold">{s.h}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/50 transition-colors group-hover:text-white/80">{s.p}</p>

                  <div className="max-h-0 overflow-hidden opacity-0 transition-all duration-500 ease-out group-hover:mt-4 group-hover:max-h-40 group-hover:opacity-100">
                    <div className="mb-4 h-px w-full" style={{ background: `${BLUE}99` }} />
                    <p className="text-sm leading-relaxed text-white/75">{s.more}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== الفعاليات ===== */}
      <section id="events" ref={eventsRef} style={{ background: NAVY }} className="overflow-hidden pb-24 pt-4 text-white">
        <div className="mx-auto max-w-7xl px-8">
          <div className="h-px w-full bg-white/10" />
          <h2 className="mt-20 text-3xl font-extrabold tracking-tight md:text-4xl">{t.eventsTitle}</h2>
          <p className="mt-4 max-w-xl text-[15px] text-white/50">{t.eventsSub}</p>
        </div>

        <div className="mx-auto mt-12 max-w-7xl px-8"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}>

          <div className="overflow-hidden">
            <div className="flex transition-transform duration-[650ms] ease-[cubic-bezier(.32,.72,0,1)]"
              style={{ transform: `translateX(${(ar ? 1 : -1) * idx * (100 / PER_VIEW)}%)` }}>

              {events.map((e) => (
                <div key={e.t} className="w-full shrink-0 px-3 sm:w-1/2 lg:w-1/3">
                  <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-white/10 bg-white/[.04] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:bg-white/[.08]">
                    <div className="h-44 w-full overflow-hidden">
                      <img src={`${BASE}${e.img}`} alt=""
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                    </div>

                    <div className="flex flex-1 flex-col px-7 py-7">
                      <div className="flex items-center gap-2.5">
                        <span className="rounded-full border border-white/20 px-3 py-1 text-[12px] font-semibold text-white/85">{e.k}</span>
                        <span className="text-[13px] text-white/45">{e.d}</span>
                      </div>

                      <h3 className="mt-5 text-[19px] font-bold leading-[1.45] tracking-tight">{e.t}</h3>
                      <p className="mt-2 text-[14px] text-white/55">{e.o}</p>

                      <div className="max-h-0 overflow-hidden opacity-0 transition-all duration-500 ease-out group-hover:mt-4 group-hover:max-h-40 group-hover:opacity-100">
                        <p className="text-[14px] leading-relaxed text-white/80">{e.more}</p>
                      </div>

                      <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/15 pt-5">
                        {[[e.hrs, t.hours], [e.seats, t.seats], [e.ses, t.sessions]].map(([n, l]) => (
                          <div key={l}>
                            <div className="text-[22px] font-extrabold leading-none text-white">{n}</div>
                            <div className="mt-1.5 text-[12px] text-white/45">{l}</div>
                          </div>
                        ))}
                      </div>

                      <button className="mt-6 w-full rounded-full bg-white px-5 py-3 text-[14px] font-semibold transition-colors hover:bg-white/90"
                        style={{ color: NAVY }}>
                        {t.register}
                      </button>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 flex items-center justify-end gap-3 px-3">
            <button type="button" onClick={() => go(ar ? 1 : -1)} disabled={idx === 0} aria-label="prev"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition-all duration-300 hover:bg-white/20 disabled:opacity-25">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                className={`h-4 w-4 ${ar ? "rotate-180" : ""}`}>
                <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button type="button" onClick={() => go(ar ? -1 : 1)} disabled={idx >= maxIdx} aria-label="next"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition-all duration-300 hover:bg-white/20 disabled:opacity-25">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                className={`h-4 w-4 ${ar ? "rotate-180" : ""}`}>
                <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* ===== الأرقام ===== */}
      <section id="stats" className="bg-white py-28">
        <div className="mx-auto max-w-7xl px-8">
          <h2 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight md:text-5xl" style={{ color: NAVY }}>
            {t.statsTitle}
          </h2>

          <div className="mt-16 grid border-t border-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.l}
                className="border-b border-slate-200 py-12 sm:border-e sm:last:border-e-0 lg:px-10 lg:first:ps-0">
                <CountUp value={s.v} prefix={s.pre} locale={locale}
                  className="block text-[52px] font-extrabold leading-none tracking-tight"
                  style={{ color: ACCENTS[i % ACCENTS.length] }} />
                <div className="mt-5 text-[15px] text-slate-500">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== المسارات ===== */}
      <section className="bg-[#F8FAFC] py-28">
        <div className="mx-auto max-w-7xl px-8">
          <h3 className="text-2xl font-extrabold tracking-tight md:text-4xl" style={{ color: NAVY }}>{t.tracksTitle}</h3>
          <p className="mt-4 max-w-xl text-[15px] text-slate-500">{t.tracksSub}</p>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tracks.map((k, i) => {
              const c = ACCENTS[i % ACCENTS.length];
              return (
                <div key={k.h}
                  className="group flex flex-col rounded-[28px] bg-white px-9 py-10 transition-all duration-500 ease-out hover:-translate-y-2 hover:scale-[1.02]"
                  style={{ boxShadow: "0 1px 2px rgba(32,44,84,.04), 0 16px 44px rgba(32,44,84,.10)" }}>
                  <div className="grid h-16 w-16 place-items-center rounded-[18px]" style={{ background: `${c}12` }}>
                    <TrackShape i={i} c={c} />
                  </div>

                  <h4 className="mt-7 text-[24px] font-bold leading-snug tracking-tight" style={{ color: NAVY }}>{k.h}</h4>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-500">{k.p}</p>

                  <div className="mt-8 flex items-baseline gap-2 border-t border-slate-100 pt-6">
                    <CountUp value={k.n} locale={locale}
                      className="text-[30px] font-extrabold leading-none tracking-tight"
                      style={{ color: c }} />
                    <span className="text-[14px] text-slate-400">{t.activity}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== الفوتر ===== */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 text-[15px] sm:grid-cols-2 md:grid-cols-4">
          <div>
            <img src={`${BASE}/logo.png`} alt="" className="mb-6 h-28 w-28 object-contain" />
            <div className="text-lg font-bold" style={{ color: NAVY }}>{t.college}</div>
            <p className="mt-3 leading-relaxed text-slate-700">{t.tagline}</p>
          </div>
          {t.cols.map((c) => (
            <div key={c.h}>
              <div className="mb-5 text-base font-bold" style={{ color: NAVY }}>{c.h}</div>
              <ul className="space-y-4 text-slate-700">
                {c.i.map((x) => (
                  <li key={x} className="cursor-pointer transition-colors hover:text-slate-950">{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-200 py-7 text-center">
          <p className="text-sm text-slate-600">© {year} {t.college} — {t.rights}</p>
          <p className="mt-2 text-[13px] text-slate-400">
            {t.credit}{" "}
            <a
              href="https://www.linkedin.com/in/fatimaalibrahim01"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-slate-600 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-[#0075BE]">
              {t.me}
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}