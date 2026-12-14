// HOME AS A PROCESS MODEL. The desktop home is a BPMN-style pool on an
// infinite canvas: four lanes, sequence flows, gateways, a token that walks
// the main path. All geometry lives here in world pixels so nodes, edges and
// the camera agree. On small screens the same DOM falls back to a vertical
// flow (positions are only applied at lg:).
import type { Bi } from "./site";

export type Rect = { x: number; y: number; w: number; h: number };

export const WORLD = { w: 2520, h: 2600 };
export const LANE_HEADER = 80; // width of the vertical lane-title band

export const LANES: { id: string; label: Bi; y: number; h: number }[] = [
  { id: "me", label: { mn: "Би", en: "Me" }, y: 0, h: 740 },
  { id: "method", label: { mn: "Арга барил", en: "Method" }, y: 740, h: 520 },
  { id: "work", label: { mn: "Ажлууд", en: "Work" }, y: 1260, h: 820 },
  { id: "contact", label: { mn: "Холбоо", en: "Contact" }, y: 2080, h: 520 },
];

export const NODES = {
  start: { x: 112, y: 302, w: 56, h: 56 },
  intro: { x: 240, y: 60, w: 720, h: 620 },
  intake: { x: 1020, y: 60, w: 460, h: 620 },
  portrait: { x: 1540, y: 60, w: 420, h: 300 },
  now: { x: 1540, y: 380, w: 420, h: 300 },
  req: { x: 240, y: 820, w: 380, h: 340 },
  ana: { x: 700, y: 820, w: 380, h: 340 },
  mod: { x: 1160, y: 820, w: 380, h: 340 },
  sys: { x: 1620, y: 820, w: 380, h: 340 },
  stack: { x: 2080, y: 820, w: 400, h: 340 },
  gateway: { x: 260, y: 1620, w: 80, h: 80 },
  survey: { x: 460, y: 1300, w: 560, h: 220 },
  clinic: { x: 460, y: 1550, w: 560, h: 220 },
  uae: { x: 460, y: 1800, w: 560, h: 220 },
  merge: { x: 1100, y: 1620, w: 80, h: 80 },
  insight: { x: 1300, y: 1300, w: 420, h: 460 },
  journey: { x: 1800, y: 1300, w: 600, h: 380 },
  contact: { x: 930, y: 2140, w: 420, h: 400 },
  end: { x: 1452, y: 2312, w: 56, h: 56 },
} satisfies Record<string, Rect>;

export type NodeId = keyof typeof NODES;

export const NODE_LABEL: Partial<Record<NodeId, Bi>> = {
  intro: { mn: "Танилцуулга", en: "Intro" },
  intake: { mn: "Таны spec", en: "Your spec" },
  portrait: { mn: "Зураг", en: "Photo" },
  now: { mn: "Одоо", en: "Now" },
  req: { mn: "Шаардлага", en: "Requirements" },
  ana: { mn: "Шинжилгээ", en: "Analysis" },
  mod: { mn: "Загвар", en: "Model" },
  sys: { mn: "Систем", en: "System" },
  stack: { mn: "Хэрэгслүүд", en: "Toolbox" },
  survey: { mn: "Судалгаа", en: "Survey" },
  clinic: { mn: "Эмнэлгийн систем", en: "Clinic system" },
  uae: { mn: "UAE Motivation", en: "UAE Motivation" },
  insight: { mn: "Судалгааны үр дүн", en: "Survey results" },
  journey: { mn: "Замнал", en: "Journey" },
  contact: { mn: "Холбоо барих", en: "Contact" },
};

// union of node rects
export const bounds = (ids: NodeId[]): Rect => {
  const rs = ids.map((id) => NODES[id]);
  const x = Math.min(...rs.map((r) => r.x));
  const y = Math.min(...rs.map((r) => r.y));
  return {
    x,
    y,
    w: Math.max(...rs.map((r) => r.x + r.w)) - x,
    h: Math.max(...rs.map((r) => r.y + r.h)) - y,
  };
};

// where in-page anchors (#top, #work…) send the camera
export const ANCHORS: Record<string, Rect> = {
  top: bounds(["intro", "intake", "portrait", "now"]),
  work: bounds(["gateway", "survey", "uae", "merge", "insight"]),
  journey: NODES.journey,
  contact: bounds(["merge", "contact", "end"]),
};

// sequence flows (solid, arrowed) and associations (dotted)
export const FLOWS: string[] = [
  "M168 330 H240",
  "M960 330 H1020",
  "M1250 680 V750 H430 V820",
  "M620 990 H700",
  "M1080 990 H1160",
  "M1540 990 H1620",
  "M1810 1160 V1220 H300 V1620",
  "M340 1660 H400 V1410 H460",
  "M340 1660 H460",
  "M340 1660 H400 V1910 H460",
  "M1020 1410 H1060 V1660 H1100",
  "M1020 1660 H1100",
  "M1020 1910 H1060 V1660 H1100",
  "M1140 1700 V2140",
  "M1350 2340 H1452",
];
export const ASSOCIATIONS: string[] = [
  "M1480 210 H1540",
  "M1480 530 H1540",
  "M2000 990 H2080",
  "M1020 1330 H1300",
];

// the token's loop: through the middle of each task on the main path
export const TOKEN_PATH = "M140 330 H1250 V750 H430 V990 H1810 V1220 H300 V1660 H1140 V2340 H1480";

// labels on the BPMN events/gateways
export const EVENTS = {
  start: { mn: "Эхлэл", en: "Start" },
  gateway: { mn: "Аль ажил?", en: "Which project?" },
  end: { mn: "Хамтран ажиллах", en: "Let's work" },
} satisfies Record<string, Bi>;

// ---------------------------------------------------------------- intake
// Requirements elicitation as the first thing a visitor does: three
// questions → a one-page spec and a guided route through the model.

export type Who = "recruiter" | "client" | "peer";
export type Want = "data" | "systems" | "web";
export type Time = "quick" | "deep";
export type Answers = { who?: Who; want?: Want; time?: Time };

export const INTAKE = {
  title: { mn: "Шаардлага цуглуулах", en: "Requirements intake" },
  intro: {
    mn: "Энэ хуудсыг танд тааруулъя. 3 асуулт, 10 секунд.",
    en: "Let me tailor this page to you. 3 questions, 10 seconds.",
  },
  skip: { mn: "Алгасах", en: "Skip" },
  restart: { mn: "Дахин эхлэх", en: "Start over" },
  tour: { mn: "Аялал эхлүүлэх", en: "Start the tour" },
  route: { mn: "Санал болгох зам", en: "Suggested route" },
  questions: [
    {
      key: "who",
      q: { mn: "Та хэн бэ?", en: "Who are you?" },
      options: [
        { v: "recruiter", l: { mn: "Ажилд авагч · HR", en: "Recruiter · HR" } },
        { v: "client", l: { mn: "Төсөл захиалагч", en: "Potential client" } },
        { v: "peer", l: { mn: "Оюутан · найз", en: "Student · friend" } },
      ],
    },
    {
      key: "want",
      q: { mn: "Юу сонирхож байна?", en: "What are you curious about?" },
      options: [
        { v: "data", l: { mn: "Өгөгдлийн шинжилгээ", en: "Data analysis" } },
        { v: "systems", l: { mn: "Процесс ба систем", en: "Processes & systems" } },
        { v: "web", l: { mn: "Шаардлага ба вэб", en: "Requirements & web" } },
      ],
    },
    {
      key: "time",
      q: { mn: "Хэр их цаг байна?", en: "How much time do you have?" },
      options: [
        { v: "quick", l: { mn: "1 минут", en: "1 minute" } },
        { v: "deep", l: { mn: "5 минут+", en: "5 minutes+" } },
      ],
    },
  ],
  who: {
    recruiter: { mn: "Ажилд авагч", en: "Recruiter" },
    client: { mn: "Захиалагч", en: "Client" },
    peer: { mn: "Оюутан · найз", en: "Peer" },
  },
  // the "user story" line of the spec
  // the spec's user story, BA-style: "As a …, I want … so that …"
  need: {
    recruiter: {
      mn: "Ажилд авагчийн хувьд бодит шинжилгээний ажлыг харж, ур чадварыг үнэлмээр байна.",
      en: "As a recruiter, I want to see real analysis work so that I can judge the skills.",
    },
    client: {
      mn: "Захиалагчийн хувьд миний асуудлыг ажилладаг систем болгож чадах эсэхийг мэдмээр байна.",
      en: "As a client, I want to know my problem can become a working system.",
    },
    peer: {
      mn: "Оюутны хувьд ажлын арга, сурч буй зүйлсийг харж санаа авмаар байна.",
      en: "As a student, I want to see the method and what's being learned, to borrow ideas.",
    },
  },
} as const;

const PROJECT: Record<Want, NodeId> = { data: "survey", systems: "clinic", web: "uae" };
const STEP: Record<Want, NodeId> = { data: "ana", systems: "mod", web: "req" };
const EVIDENCE: Record<Want, NodeId> = { data: "insight", systems: "sys", web: "journey" };

export function routeFor(a: Required<Answers>): NodeId[] {
  const project = PROJECT[a.want];
  if (a.time === "quick") return ["intro", project, "contact"];
  const extra: NodeId[] = a.who === "recruiter" ? ["stack", "journey"] : a.who === "client" ? ["sys"] : ["now"];
  const seq: NodeId[] = ["intro", STEP[a.want], project, EVIDENCE[a.want], ...extra, "contact"];
  return seq.filter((id, i) => seq.indexOf(id) === i);
}
