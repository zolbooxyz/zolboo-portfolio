// All site copy, bilingual. FACTS POLICY: only verified facts — no invented
// stats. Anything still unknown is marked TODO and kept out of the UI.
export type Lang = "mn" | "en";
export type Bi = { mn: string; en: string };

export const site = {
  name: "Zolboo",
  email: "zolbooq@gmail.com",
  socials: [
    { id: "github", label: "GitHub", href: "https://github.com/zolbooxyz" },
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/zolbooxyz" },
    { id: "facebook", label: "Facebook", href: "https://www.facebook.com/zolbooundrakhbold" },
    // TODO: LinkedIn URL from Zolboo
  ],

  nav: [
    { id: "top", label: { mn: "Нүүр", en: "Home" } },
    { id: "work", label: { mn: "Ажлууд", en: "Work" } },
    { id: "journey", label: { mn: "Замнал", en: "Journey" } },
    { id: "contact", label: { mn: "Холбоо", en: "Contact" } },
  ],

  intro: {
    eyebrow: { mn: "IT · Бизнес шинжилгээ · Загварчлал", en: "IT · Business analysis · Modelling" },
    photo: { mn: "Онцлох зураг", en: "Featured photo" },
    ctaWork: { mn: "Ажлуудыг үзэх", en: "See my work" },
    ctaContact: { mn: "Холбоо барих", en: "Get in touch" },
    // headline is split so the name + key words render bright, the rest grey
    headline: {
      mn: [
        { t: "Золбоо", hi: true },
        { t: " — асуудлыг ", hi: false },
        { t: "загварчилж", hi: true },
        { t: ", ", hi: false },
        { t: "систем", hi: true },
        { t: " болгодог.", hi: false },
      ],
      en: [
        { t: "Zolboo", hi: true },
        { t: " turns messy problems into ", hi: false },
        { t: "models", hi: true },
        { t: " and ", hi: false },
        { t: "systems", hi: true },
        { t: ".", hi: false },
      ],
    },
    body: [
      {
        mn: "Сайн уу! Би IT, бизнесийн шинжилгээ, загварчлалын чиглэлээр суралцаж байна.",
        en: "Hi! I study IT, business analysis and modelling.",
      },
      {
        mn: "Шаардлагыг сонсож, өгөгдлийг шинжилж, процессыг зурж, эцэст нь ажилладаг систем болгон хүргэх нь миний хамгийн дуртай ажил.",
        en: "My favourite work: listen to the requirements, analyse the data, map the process — then ship it as a system that actually runs.",
      },
      {
        mn: "Энэ хуудасны widget бүр нэг төсөл эсвэл чадварыг харуулна. Дарж үзээрэй.",
        en: "Every widget on this page is a project or a skill. Go ahead, click around.",
      },
    ] as Bi[],
  },

  now: {
    // Intl lacks mn weekdays in some browsers, so spell them out (Sun = 0)
    weekdays: {
      mn: ["Ням", "Даваа", "Мягмар", "Лхагва", "Пүрэв", "Баасан", "Бямба"],
      en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    },
    title: { mn: "Одоо", en: "Now" },
    items: [
      { mn: "Судалгааны дүгнэлт бичиж байна", en: "Writing up survey findings", sub: { mn: "SPSS · багийн бие даалт", en: "SPSS · team project" } },
      { mn: "Портфолио v2 бүтээж байна", en: "Building portfolio v2", sub: { mn: "Энэ хуудас", en: "This page" } },
    ],
    open: { mn: "Шинэ төсөлд нээлттэй", en: "Open to new projects" },
    openSub: { mn: "Дадлага · freelance · хамтын ажил", en: "Internship · freelance · collabs" },
  },

  process: {
    title: { mn: "Миний ажлын арга", en: "How I work" },
    steps: [
      {
        id: "req",
        name: { mn: "Шаардлага", en: "Requirements" },
        desc: { mn: "Оролцогч талуудыг сонсож, асуудлыг тодорхойлно.", en: "Talk to stakeholders, pin down the real problem." },
        example: { mn: "UAE Motivation — зөвлөх компанийн сайтын бүтэц", en: "UAE Motivation — advisory firm site structure" },
      },
      {
        id: "ana",
        name: { mn: "Шинжилгээ", en: "Analysis" },
        desc: { mn: "Өгөгдөл цуглуулж, статистикаар баталгаажуулна.", en: "Collect data, test it with statistics." },
        example: { mn: "Судалгаа — 100 хариулагч, SPSS", en: "Survey — 100 respondents, SPSS" },
      },
      {
        id: "mod",
        name: { mn: "Загвар", en: "Model" },
        desc: { mn: "Процесс, өгөгдлийн бүтцийг диаграмаар зурна.", en: "Draw the process and data structure." },
        example: { mn: "Эмнэлэг — захиалга → үзлэг → төлбөрийн урсгал", en: "Clinic — booking → visit → payment flow" },
      },
      {
        id: "sys",
        name: { mn: "Систем", en: "System" },
        desc: { mn: "Загвараа ажилладаг программ болгоно.", en: "Turn the model into working software." },
        example: { mn: "Эмнэлгийн удирдлагын систем — Next.js + Supabase", en: "Clinic management system — Next.js + Supabase" },
      },
    ],
  },

  projects: {
    title: { mn: "Сонгосон ажлууд", en: "Selected work" },
    items: [
      {
        slug: "survey",
        name: { mn: "Витамин хэрэглээний судалгаа", en: "Supplement use survey" },
        kind: { mn: "Өгөгдлийн шинжилгээ", en: "Data analysis" },
        tags: ["SPSS", "Factor analysis", "Regression"],
      },
      {
        slug: "clinic",
        name: { mn: "Гоо сайхны эмнэлгийн систем", en: "Beauty clinic system" },
        kind: { mn: "Системийн шинжилгээ ба хөгжүүлэлт", en: "System analysis & build" },
        tags: ["Process model", "ERD", "Next.js", "Supabase"],
      },
      {
        slug: "uae",
        name: { mn: "UAE Motivation Khan Consulting", en: "UAE Motivation Khan Consulting" },
        kind: { mn: "Шаардлага ба вэб", en: "Requirements & web" },
        tags: ["Requirements", "Sitemap", "Next.js"],
      },
    ],
  },

  insight: {
    title: { mn: "Судалгааны шинжилгээ", en: "Survey analysis" },
    subtitle: {
      mn: "Жирэмсэн, хөхүүл эхчүүдийн витамин хэрэглээ",
      en: "Supplement use among pregnant & nursing mothers",
    },
    // verified figures from the SPSS output
    stats: [
      { value: "100", label: { mn: "хариулагч", en: "respondents" } },
      { value: ".917", label: { mn: "KMO", en: "KMO" } },
      { value: "2", label: { mn: "фактор", en: "factors" } },
    ],
    r2: 0.443,
    r2Label: { mn: "Регрессийн R²", en: "Regression R²" },
    // Activity-style rings — every value is a true 0–1 proportion
    rings: [
      { key: "kmo", value: 0.917, shown: ".917", label: { mn: "KMO", en: "KMO" } },
      { key: "r2", value: 0.443, shown: ".443", label: { mn: "R²", en: "R²" } },
      { key: "progress", value: 7 / 9, shown: "7/9", label: { mn: "Явц", en: "Progress" } },
    ],
  },

  journey: {
    title: { mn: "Замнал", en: "Journey" },
    // TODO: add education (school, start year) once Zolboo sends it
    items: [
      { date: "2026-05", month: { mn: "5-р сар", en: "May" }, title: { mn: "UAE Motivation", en: "UAE Motivation" }, sub: { mn: "Зөвлөх компанийн вэб", en: "Advisory firm website" } },
      { date: "2026-06", month: { mn: "6-р сар", en: "Jun" }, title: { mn: "zolboo.xyz v1", en: "zolboo.xyz v1" }, sub: { mn: "3D WebGL портфолио", en: "3D WebGL portfolio" } },
      { date: "2026-09", month: { mn: "9-р сар", en: "Sep" }, title: { mn: "Эмнэлгийн систем", en: "Clinic system" }, sub: { mn: "Захиалга, төлбөр, тайлан", en: "Bookings, payments, reports" } },
      { date: "2026-12", month: { mn: "12-р сар", en: "Dec" }, title: { mn: "SPSS судалгаа", en: "SPSS survey" }, sub: { mn: "Фактор, регресс", en: "Factor & regression" } },
    ],
  },

  stack: {
    title: { mn: "Хэрэгслүүд", en: "Toolbox" },
    // TODO: confirm with Zolboo (Excel? BPMN tool? Figma? Power BI?)
    groups: [
      { name: { mn: "Шинжилгээ", en: "Analysis" }, tools: ["SPSS", "SQL"] },
      { name: { mn: "Загварчлал", en: "Modelling" }, tools: ["ERD", "User flow"] },
      { name: { mn: "Хөгжүүлэлт", en: "Build" }, tools: ["Next.js", "TypeScript", "Supabase", "Docker"] },
    ],
  },

  contact: {
    title: { mn: "Холбоо барих", en: "Get in touch" },
    line: { mn: "Санаа, төсөл, дадлагын санал байвал бичээрэй.", en: "Got an idea, a project or an internship? Say hi." },
    copy: { mn: "Хуулах", en: "Copy" },
    copied: { mn: "Хуулсан ✓", en: "Copied ✓" },
  },
} as const;
