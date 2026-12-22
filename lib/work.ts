// Case studies. Same FACTS POLICY as lib/site.ts: only verified numbers.
import type { Bi } from "./site";

export type Stat = { value: string; label: Bi };
export type Section = { id: string; heading: Bi; body: Bi[] };
export type DiagramKind = "pipeline" | "flow" | "sitemap" | "matrix";

export type CaseStudy = {
  slug: string;
  title: Bi;
  kind: Bi;
  year: string;
  role: Bi;
  status: Bi;
  summary: Bi;
  stats: Stat[];
  tools: string[];
  diagram: { kind: DiagramKind; title: Bi; hint: Bi };
  sections: Section[];
  outcome: Bi[];
  next: Bi[];
  // coursework only (lib/study.ts)
  course?: { code: string; name: Bi };
  links?: { label: Bi; href: string }[];
};

const L = (mn: string, en: string): Bi => ({ mn, en });

export const work: CaseStudy[] = [
  {
    slug: "clinic",
    title: L("Гоо сайхны эмнэлгийн систем", "Beauty clinic management system"),
    kind: L("Системийн шинжилгээ ба хөгжүүлэлт", "System analysis & build"),
    year: "2026",
    role: L("Ганцаараа · шинжилгээнээс хөгжүүлэлт хүртэл", "Solo · from analysis to build"),
    status: L("v1 бэлэн · нэвтрүүлэлт хүлээгдэж буй", "v1 complete · rollout pending"),
    summary: L(
      "Гоо сайхны эмнэлгийн ресепшн, эмч, эзэн гурвын өдөр тутмын ажлыг нэг системд оруулсан: цаг захиалга, үзлэг, эмчилгээ, багц, төлбөр, өдрийн касс, цалингийн тайлан.",
      "One system for a beauty clinic's reception, doctors and owner: bookings, visits, treatments, packages, payments, daily cash closing and salary reports.",
    ),
    stats: [
      { value: "3", label: L("хэрэглэгчийн үүрэг", "user roles") },
      { value: "21", label: L("өгөгдлийн хүснэгт", "data tables") },
      { value: "7", label: L("процессын алхам", "process steps") },
    ],
    tools: ["Process map", "ERD", "Next.js", "TypeScript", "Supabase", "PostgreSQL", "Docker"],
    diagram: {
      kind: "flow",
      title: L("Үйлчлүүлэгчийн урсгал ба өгөгдөл", "Client flow & data"),
      hint: L("Алхам дээр дарахад тухайн үед ашиглагдах хүснэгтүүд тодорно", "Click a step to light up the tables it touches"),
    },
    sections: [
      {
        id: "problem",
        heading: L("Асуудал", "Problem"),
        body: [
          L(
            "Эмнэлгийн өдөр тутмын ажил — цаг захиалга, багцын үлдэгдэл, төлбөр, эмчийн комисс — хоорондоо уялдаатай. Нэг дор хөтлөхгүй бол касс тулгах, үлдэгдэл шалгахад алдаа гарахад амархан.",
            "A clinic's daily work — bookings, package balances, payments, doctor commissions — is tightly linked. Without one place for it, closing the till and checking balances invites mistakes.",
          ),
        ],
      },
      {
        id: "approach",
        heading: L("Арга", "Approach"),
        body: [
          L(
            "Эхлээд үйлчлүүлэгч эмнэлэгт орж ирээд гарах хүртэлх процессыг үүрэг бүрээр (ресепшн, эмч, касс) зурж, алхам бүрт ямар өгөгдөл үүсэж, өөрчлөгддөгийг тодорхойлсон. Үүнээс өгөгдлийн загвар (ERD) гарч, дараа нь систем болгон хөгжүүлсэн.",
            "First I mapped the client journey from arrival to exit by role (reception, doctor, cashier) and noted what data each step creates or changes. That produced the data model (ERD), which then became the system.",
          ),
          L(
            "Комиссын хувь, хөнгөлөлт, буцаалтын бодлого зэргийг кодонд тогтоолгүй, эзэн нь тохиргооноос өөрөө өөрчилдөг болгосон — бизнесийн дүрэм өөрчлөгдөхөд систем дагаж өөрчлөгдөнө.",
            "Commission rate, discounts and refund policy are settings the owner controls, not hard-coded rules — when the business changes, the system follows.",
          ),
        ],
      },
      {
        id: "insight",
        heading: L("Шийдсэн зүйлс", "What it solves"),
        body: [
          L(
            "Ресепшн өдрийн хуваарийг эмч бүрээр харж, давхар захиалгаас сэрэмжлүүлэг авна. Эмч эмчилгээ, түүхээ бүртгэнэ. Эзэн өдрийн касс, цалингийн тайланг CSV-ээр гаргана. Ажилтан зөвхөн өөрт хамаатай өгөгдлийг харна.",
            "Reception sees the day by doctor and gets double-booking warnings. Doctors record treatments and history. The owner gets daily cash closing and salary reports as CSV. Staff only see the data they should.",
          ),
        ],
      },
    ],
    outcome: [
      L("Захиалгаас төлбөр, касс хаалт хүртэлх бүрэн урсгал ажилладаг", "End-to-end flow works: booking → payment → cash closing"),
      L("Бизнесийн бодлогыг тохируулдаг болгосон", "Business policy is configurable"),
      L("Хандалтын эрхийг өгөгдлийн сангийн түвшинд (RLS) хамгаалсан", "Access control enforced in the database (RLS)"),
    ],
    next: [
      L("Эмнэлэгт нэвтрүүлж, бодит үнэ, ажилтнуудаа оруулах", "Roll out with the real price list and staff"),
      L("Хэрэглээний өгөгдлөөр процессоо дахин үнэлэх", "Re-evaluate the process with real usage data"),
    ],
  },

  {
    slug: "uae",
    title: L("UAE Motivation Khan Consulting", "UAE Motivation Khan Consulting"),
    kind: L("Шаардлага ба вэб", "Requirements & web"),
    year: "2026",
    role: L("Freelance · шинжилгээ, дизайн, хөгжүүлэлт", "Freelance · analysis, design, build"),
    status: L("Phase 1", "Phase 1"),
    summary: L(
      "Хөрөнгө оруулалт, стратеги, олон улсын худалдааны зөвлөх компанид Улаанбаатар ба АНЭУ-ын зах зээлд зориулсан хоёр хэлтэй корпорацийн вэбсайт.",
      "A bilingual corporate website for an investment, strategy and international-trade advisory firm serving Ulaanbaatar and the UAE.",
    ),
    stats: [
      { value: "5", label: L("үйлчилгээ", "services") },
      { value: "7", label: L("салбар", "industries") },
      { value: "2", label: L("зах зээл", "markets") },
      { value: "2", label: L("хэл (MN · EN)", "languages (MN · EN)") },
    ],
    tools: ["Requirements", "Sitemap", "Next.js", "Tailwind", "Supabase", "next-intl"],
    diagram: {
      kind: "sitemap",
      title: L("Сайтын бүтэц", "Site structure"),
      hint: L("Хуудас дээр дарахад ямар шаардлагад хариулдгийг харуулна", "Click a page to see which requirement it answers"),
    },
    sections: [
      {
        id: "problem",
        heading: L("Асуудал", "Problem"),
        body: [
          L(
            "Компани хөрөнгө оруулагч, түншүүдэд итгэл төрүүлэх, үйлчилгээ болон салбаруудаа тодорхой харуулах вэбсайт хэрэгтэй байсан.",
            "The firm needed a site that earns investor and partner trust and makes its services and sectors clear.",
          ),
        ],
      },
      {
        id: "approach",
        heading: L("Арга", "Approach"),
        body: [
          L(
            "Захиалагчийн шаардлагыг хуудасны бүтэц болгон хувиргаж, Phase 1-ийн хүрээг тогтоосон: Нүүр, Бидний тухай, Үйлчилгээ (5 дэд хуудас), Салбарууд, Түгээмэл асуулт, Холбоо барих. Орос хэлийг дараагийн шат руу шилжүүлсэн.",
            "I turned the client's requirements into a page structure and fixed the Phase 1 scope: Home, About, Services (5 detail pages), Industries, FAQ, Contact. Russian moved to a later phase.",
          ),
          L(
            "Зөвхөн баталгаатай тоо ашиглах дүрэм тогтоосон — \"15+ жил\", \"200+ төсөл\" гэх мэт нотлогдоогүй тоо оруулахгүй.",
            "We set a facts policy: only verified numbers — no unproven \"15+ years\" or \"200+ projects\" claims.",
          ),
        ],
      },
    ],
    outcome: [
      L("Хүрээ, хуудасны бүтэц, брэндийн дүрэм баримтжсан", "Scope, page structure and brand rules documented"),
      L("Хоёр хэлтэй суурь (MN үндсэн, EN) бэлэн", "Bilingual foundation (MN default, EN) in place"),
    ],
    next: [
      L("Үлдсэн хуудсууд, холбоо барих форм", "Remaining pages and contact form"),
      L("SEO, хурдны шалгалт, нэвтрүүлэлт", "SEO, performance audit, launch"),
    ],
  },
];

export const getWork = (slug: string) => work.find((w) => w.slug === slug);
