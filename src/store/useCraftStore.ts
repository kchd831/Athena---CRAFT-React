import { create } from "zustand";

export type ModelVendor = "deepseek" | "qwen" | "kimi";
export type Mode = "write" | "polish" | "translate";
export type OutputLang = "zh" | "en" | "bi";
export type Depth = "Light" | "Medium" | "Deep";

export type ContentTypeGroup =
  | "通用内容类"
  | "高管内容类"
  | "日常沟通类"
  | "其他内容类";

export type ContentType = {
  id: string;
  label: string;
  group: ContentTypeGroup;
};

export const CONTENT_TYPES: ContentType[] = [
  { id: "news_release", label: "新闻稿", group: "通用内容类" },
  { id: "feature_article", label: "专题文章", group: "通用内容类" },
  { id: "blog_article", label: "博客文章", group: "通用内容类" },
  { id: "case_study", label: "成功案例", group: "通用内容类" },
  { id: "corp_statement", label: "企业声明", group: "通用内容类" },
  { id: "media_qa", label: "媒体Q&A", group: "通用内容类" },
  { id: "interview_brief", label: "采访简报", group: "通用内容类" },
  { id: "internal_bulletin", label: "企业内部简讯", group: "通用内容类" },
  { id: "gov_letter", label: "政府公函", group: "通用内容类" },
  { id: "legal_doc", label: "法律文书", group: "通用内容类" },
  { id: "invitation", label: "邀请函", group: "通用内容类" },

  { id: "byline", label: "署名文章", group: "高管内容类" },
  { id: "speech", label: "演讲稿", group: "高管内容类" },
  { id: "letter_staff", label: "致员工信", group: "高管内容类" },
  { id: "letter_partner", label: "致合作伙伴信", group: "高管内容类" },
  { id: "opinion", label: "观点", group: "高管内容类" },
  { id: "quote", label: "金句", group: "高管内容类" },

  { id: "business_email", label: "商务邮件", group: "日常沟通类" },

  { id: "key_message", label: "关键信息", group: "其他内容类" },
  { id: "corp_narrative", label: "企业叙事", group: "其他内容类" },
  { id: "brand_story", label: "品牌故事", group: "其他内容类" },
  { id: "ad_copy", label: "广告文案", group: "其他内容类" },
  { id: "video_script", label: "视频脚本", group: "其他内容类" },
  { id: "short_drama_script", label: "短剧脚本", group: "其他内容类" },
];

type ModelConfig = {
  id: ModelVendor;
  label: string;
  model: string;
  baseUrl: string;
  accent: string;
};

export const MODELS: ModelConfig[] = [
  {
    id: "deepseek",
    label: "DeepSeek",
    model: "deepseek-chat",
    baseUrl: "https://api.deepseek.com",
    accent: "#7c6ef5",
  },
  {
    id: "qwen",
    label: "通义千问",
    model: "qwen-plus",
    baseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1",
    accent: "#f97316",
  },
  {
    id: "kimi",
    label: "Kimi",
    model: "moonshot-v1-8k",
    baseUrl: "https://api.moonshot.cn/v1",
    accent: "#22c55e",
  },
];

type WriteForm = {
  refsText: string;
  refsNote: string;
  audience: string;
  styles: string[];
  topic: string;
  depth: Depth;
  outlineMode: boolean;
  outputLang: OutputLang;
};

type PolishForm = {
  original: string;
  refsText: string;
  directions: string[];
  audience: string;
  styles: string[];
  outputLang: OutputLang;
};

type TranslateForm = {
  original: string;
  direction: "zh2en" | "en2zh";
  style: "literal" | "free" | "local";
};

type CraftState = {
  modelVendor: ModelVendor;
  apiKey: string;
  lastActiveAt: number;
  mode: Mode;
  contentTypeId: string;

  write: WriteForm;
  polish: PolishForm;
  translate: TranslateForm;

  outlineDraft: string;
  output: string;
  error: string;
  streaming: boolean;

  setModelVendor: (v: ModelVendor) => void;
  setApiKey: (k: string) => void;
  touchActive: () => void;
  clearApiKeyIfExpired: () => void;
  setMode: (m: Mode) => void;
  setContentTypeId: (id: string) => void;

  setWrite: (patch: Partial<WriteForm>) => void;
  setPolish: (patch: Partial<PolishForm>) => void;
  setTranslate: (patch: Partial<TranslateForm>) => void;

  setOutlineDraft: (v: string) => void;
  setOutput: (v: string) => void;
  appendOutput: (delta: string) => void;
  setError: (v: string) => void;
  setStreaming: (v: boolean) => void;
  resetOutput: () => void;
};

const API_KEY_TTL_MS = 30 * 60 * 1000;

const getNow = () => Date.now();

export const useCraftStore = create<CraftState>((set, get) => ({
  modelVendor: "deepseek",
  apiKey: import.meta.env.VITE_DEEPSEEK_API_KEY || "",
  lastActiveAt: getNow(),
  mode: "write",
  contentTypeId: "news_release",

  write: {
    refsText: "",
    refsNote: "",
    audience: "",
    styles: ["专业"],
    topic: "",
    depth: "Medium",
    outlineMode: false,
    outputLang: "zh",
  },
  polish: {
    original: "",
    refsText: "",
    directions: ["提升专业度"],
    audience: "",
    styles: ["专业"],
    outputLang: "zh",
  },
  translate: {
    original: "",
    direction: "zh2en",
    style: "local",
  },

  outlineDraft: "",
  output: "",
  error: "",
  streaming: false,

  setModelVendor: (v) => set({ modelVendor: v }),
  setApiKey: (k) => set({ apiKey: k, lastActiveAt: getNow() }),
  touchActive: () => set({ lastActiveAt: getNow() }),
  clearApiKeyIfExpired: () => {
    const { lastActiveAt } = get();
    if (getNow() - lastActiveAt > API_KEY_TTL_MS) {
      set({ apiKey: "" });
    }
  },
  setMode: (m) => set({ mode: m, outlineDraft: "", output: "", error: "" }),
  setContentTypeId: (id) => set({ contentTypeId: id }),

  setWrite: (patch) => set({ write: { ...get().write, ...patch }, lastActiveAt: getNow() }),
  setPolish: (patch) => set({ polish: { ...get().polish, ...patch }, lastActiveAt: getNow() }),
  setTranslate: (patch) =>
    set({ translate: { ...get().translate, ...patch }, lastActiveAt: getNow() }),

  setOutlineDraft: (v) => set({ outlineDraft: v }),
  setOutput: (v) => set({ output: v }),
  appendOutput: (delta) => set({ output: get().output + delta }),
  setError: (v) => set({ error: v }),
  setStreaming: (v) => set({ streaming: v }),
  resetOutput: () => set({ outlineDraft: "", output: "", error: "", streaming: false }),
}));

export const getModelConfig = (vendor: ModelVendor) =>
  MODELS.find((m) => m.id === vendor) || MODELS[0];

export const getContentType = (id: string) =>
  CONTENT_TYPES.find((t) => t.id === id) || CONTENT_TYPES[0];

