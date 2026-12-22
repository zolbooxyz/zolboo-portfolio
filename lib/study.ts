// Coursework I defended at school, kept apart from client work (lib/work.ts).
// Same FACTS POLICY. Never name the BAM700 client company or teammates.
// To add a course: append one entry; index, page, sitemap and home card follow.
import type { Bi } from "./site";
import type { CaseStudy } from "./work";

export type StudyCase = CaseStudy & { course: NonNullable<CaseStudy["course"]> };

const L = (mn: string, en: string): Bi => ({ mn, en });

export const STUDY_COPY = {
  title: L("Хичээлийн ажлууд", "Coursework"),
  lead: L("Хичээлийн хүрээнд хийж, хамгаалсан ажлууд.", "Projects I did and defended as part of my courses."),
};

export const study: StudyCase[] = [
  {
    slug: "bam700",
    course: { code: "Q.BAM700", name: L("Бизнес шинжилгээ", "Business analytics") },
    title: L("Витамин хэрэглээний судалгаа", "Supplement use survey"),
    kind: L("Өгөгдлийн шинжилгээ", "Data analysis"),
    year: "2026",
    role: L("Асуулгын дараах SPSS боловсруулалт, тайлан, дүгнэлт", "SPSS processing after the survey, report and conclusions"),
    status: L("Хамгаалсан · 6 хүний баг", "Defended · team of 6"),
    summary: L(
      "Эрүүл мэндийн бүтээгдэхүүний компанийн жишээн дээр жирэмсэн, хөхүүл, жирэмслэхээр төлөвлөж буй эмэгтэйчүүдийн витамин хэрэглээг судалж, юу нь худалдан авалтад нөлөөлдгийг статистикаар тайлбарласан.",
      "For a health-products company, we surveyed women who are pregnant, nursing or planning a pregnancy on supplement use and used statistics to explain what drives buying.",
    ),
    stats: [
      { value: "100", label: L("хариулагч", "respondents") },
      { value: ".917", label: L("KMO", "KMO") },
      { value: "2", label: L("фактор", "factors") },
      { value: ".361", label: L("регрессийн R²", "regression R²") },
    ],
    tools: ["SPSS 27", "Google Forms"],
    links: [{ label: L("Илтгэл үзэх", "View the talk"), href: "/study/bam700/present" }],
    diagram: {
      kind: "pipeline",
      title: L("Шинжилгээний дамжлага", "Analysis pipeline"),
      hint: L("Алхам бүр дээр дарж юу, яагаад хийснийг үзээрэй", "Click a step to see what was done and why"),
    },
    sections: [
      {
        id: "problem",
        heading: L("Асуудал", "Problem"),
        body: [
          L(
            "Компанид зорилтот хэрэглэгчдийнхээ витамин хэрэглээний зуршил, тэдний шийдвэрт юу нөлөөлдгийг мэдэх хэрэгтэй байсан. Түүхий хариултууд Google Forms дээр 100 мөр болж ирсэн ч дүгнэлт гаргах боломжгүй байв.",
            "The company needed to know its target customers' supplement habits and what shapes their decisions. The raw answers came in as 100 Google Forms rows — no conclusions yet.",
          ),
        ],
      },
      {
        id: "approach",
        heading: L("Арга", "Approach"),
        body: [
          L(
            "Өгөгдлийг SPSS руу оруулж цэвэрлээд, эхлээд давтамж, олон хариулттай асуултуудаар ерөнхий зургийг гаргасан. Дараа нь олон асуултыг цөөн хүчин зүйл болгож бууруулах фактор шинжилгээ хийж, найдвартай байдлыг шалгаад, хамаарлыг корреляц ба регрессээр тайлбарласан.",
            "We imported and cleaned the data in SPSS, built the big picture with frequencies and multiple-response sets, reduced many questions to a few factors, checked reliability, then explained relationships with correlation and regression.",
          ),
          L(
            "\"Аль нь ч биш\" гэж хариулсан 26 хүнийг хасалгүй, жирэмслэхээр төлөвлөж буй гэж үзсэн. Асуулгыг зөвхөн зорилтот бүлэгт илгээсэн.",
            "We kept the 26 \"none of these\" respondents and treated them as planning a pregnancy, since the survey only went to the target group.",
          ),
        ],
      },
      {
        id: "insight",
        heading: L("Гол олдвор", "Key findings"),
        body: [
          L(
            "KMO .917 нь асуултууд фактор шинжилгээнд маш тохиромжтойг харуулсан бөгөөд хариултууд 2 үндсэн хүчин зүйлд бүлэглэгдсэн. Регрессийн загвар хамааран хувьсагчийн хэлбэлзлийн 36.1%-ийг тайлбарласан (N = 99). Худалдан авах, санал болгох сонирхолд зөвхөн мэдээлэл авах сонирхол статистикийн ач холбогдолтой нөлөөлсөн (β = .543).",
            "A KMO of .917 showed the items were excellent for factor analysis; answers grouped into 2 underlying factors. The regression model explained 36.1% of the variance in the outcome (N = 99). Only interest in the brand's information had a significant effect on interest in buying and recommending (β = .543).",
          ),
        ],
      },
    ],
    outcome: [
      L("6 төрлийн шинжилгээ: давтамж, олон хариулт, фактор, Cronbach α, Spearman, регресс", "6 kinds of analysis: frequencies, multiple response, factor, Cronbach α, Spearman, regression"),
      L("Тайлан, дүгнэлт, компанид өгөх санал зөвлөмж", "Report, conclusions and recommendations for the company"),
    ],
    next: [],
  },

  {
    slug: "risk",
    course: { code: "Q.PMM700", name: L("Төслийн менежмент", "Project management") },
    title: L("Төслийн эрсдэлийн удирдлага", "Project risk management"),
    kind: L("Эрсдэлийн шинжилгээ", "Risk analysis"),
    year: "2026",
    role: L("Семинарын илтгэл, кейс, дасгал", "Seminar talk, case and exercise"),
    status: L("Хамгаалсан", "Defended"),
    summary: L(
      "Эрсдэлийг олох, үнэлэх, мөнгөөр тооцох, хариу авах аргыг нэг кейс дээр үзүүлсэн вэб семинар. Үзэгчид утсаараа дасгал хийж, дүнгээ шууд харна.",
      "A web seminar that shows how to find, score, price and respond to risk on a single case. The audience does the exercise on their phones and sees their score right away.",
    ),
    stats: [
      { value: "11", label: L("онолын сэдэв", "theory topics") },
      { value: "6", label: L("процесс", "processes") },
      { value: "10", label: L("асуулт", "questions") },
    ],
    tools: ["ISO 31000", "PMBOK 8", "EMV", "BCR", "Google Sheets"],
    links: [
      { label: L("Илтгэл үзэх", "View the talk"), href: "/risk-seminar" },
      { label: L("Дасгал хийх", "Try the exercise"), href: "/risk-seminar/dasgal" },
    ],
    diagram: {
      kind: "matrix",
      title: L("Эрсдэлийн матриц", "Risk matrix"),
      hint: L("Нүд дээр дарж оноо, хариу арга хэмжээг үзээрэй", "Click a cell to see its score and response"),
    },
    sections: [
      {
        id: "problem",
        heading: L("Кейс", "The case"),
        body: [
          L(
            "Сургууль дээвэр дээрээ 50 кВт-ын нарны станц байгуулна. Ажлын зардал 200 сая ₮, угсралтыг зуны амралтаар амжуулах ёстой. Кейсийн тоо зохиомол.",
            "A school is putting a 50 kW solar plant on its roof. The work costs ₮200M and installation has to fit into the summer break. The case figures are fictional.",
          ),
          L(
            "Гурван аюул (дээвэр жинг даахгүй байх, бараа хоцрох, үнэ өсөх), нэг боломж (тэтгэлэг авах) дээр ажилласан.",
            "It works through three threats (the roof can't carry the load, late delivery, rising prices) and one opportunity (winning a grant).",
          ),
        ],
      },
      {
        id: "approach",
        heading: L("Арга", "Approach"),
        body: [
          L(
            "Эрсдэлийг шалтгаан, эрсдэл, үр дагавар гэж салгаж бичээд, магадлал, хохирлын оноогоор эрэмбэлнэ. Чухлыг нь дундаж алдагдлаар (EMV) мөнгөнд шилжүүлж, нөөц төсвийг тооцно.",
            "Each risk is written as cause, risk and effect, then ranked by probability and impact. The important ones are priced with expected monetary value (EMV), which sets the reserve.",
          ),
          L(
            "Хариу арга хэмжээг үр ашгийн харьцаагаар (BCR) сонгоно. Хүний аюулгүй байдлыг харьцаагаар шийдэхгүй.",
            "Responses are chosen by benefit-cost ratio (BCR). People's safety is never decided by a ratio.",
          ),
        ],
      },
      {
        id: "insight",
        heading: L("Гол санаа", "Key idea"),
        body: [
          L(
            "Эрсдэлийн удирдлага нь ирээдүйг таах ажил биш. Юу болж магадгүйг эрт харж, хэр чухлыг нь тооцож, болсон үед яахаа бэлдсэн байх ажил.",
            "Risk management isn't predicting the future. It is seeing early what might happen, working out how much it matters, and being ready if it does.",
          ),
        ],
      },
    ],
    outcome: [
      L("Онол, кейс, дүгнэлттэй вэб илтгэл", "A web talk with theory, case and conclusions"),
      L("Дүнг автоматаар бүртгэдэг 10 асуулттай дасгал", "A 10-question exercise that records scores automatically"),
    ],
    next: [],
  },
];

export const getStudy = (slug: string) => study.find((s) => s.slug === slug);
