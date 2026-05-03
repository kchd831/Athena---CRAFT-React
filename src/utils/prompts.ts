import type { Depth, OutputLang } from "@/store/useCraftStore";

const langHint = (lang: OutputLang) => {
  if (lang === "zh") return "仅输出中文。";
  if (lang === "en") return "Only output English.";
  return "请输出双语：先中文后英文，使用清晰小标题分隔。";
};

const depthHint = (d: Depth) => {
  if (d === "Light") return "篇幅偏短，信息密度高，避免冗长。";
  if (d === "Deep") return "篇幅较长，结构完整，提供更多论据与细节。";
  return "篇幅中等，结构清晰，重点突出。";
};

export const buildWriteOutlinePrompt = (p: {
  contentType: string;
  refsText: string;
  refsNote: string;
  audience: string;
  styles: string[];
  topic: string;
  depth: Depth;
  outputLang: OutputLang;
}) => {
  const style = p.styles.length ? `风格：${p.styles.join(" / ")}` : "";
  return [
    "你是资深 PR 文案总监。",
    `任务：为「${p.contentType}」生成提纲（仅提纲，不要正文）。`,
    `主题：${p.topic}`,
    p.audience ? `目标受众：${p.audience}` : "",
    style,
    depthHint(p.depth),
    langHint(p.outputLang),
    p.refsNote ? `补充要求：${p.refsNote}` : "",
    p.refsText ? `参考资料（已提取文本）：\n${p.refsText}` : "",
    "输出要求：使用分级标题（1/1.1/1.1.1），列出关键要点与信息顺序。",
  ]
    .filter(Boolean)
    .join("\n\n");
};

export const buildWritePrompt = (p: {
  contentType: string;
  refsText: string;
  refsNote: string;
  audience: string;
  styles: string[];
  topic: string;
  depth: Depth;
  outputLang: OutputLang;
  outline: string;
}) => {
  const style = p.styles.length ? `风格：${p.styles.join(" / ")}` : "";
  return [
    "你是资深 PR 文案总监。",
    `任务：撰写一篇高质量「${p.contentType}」。`,
    `主题：${p.topic}`,
    p.audience ? `目标受众：${p.audience}` : "",
    style,
    depthHint(p.depth),
    langHint(p.outputLang),
    p.refsNote ? `补充要求：${p.refsNote}` : "",
    p.outline ? `请严格按照以下提纲写作：\n${p.outline}` : "",
    p.refsText ? `参考资料（已提取文本）：\n${p.refsText}` : "",
    "写作要求：结构清晰，逻辑自洽，避免空话套话；如果信息不足，保持审慎措辞，不编造具体事实或数字。",
  ]
    .filter(Boolean)
    .join("\n\n");
};

export const buildPolishPrompt = (p: {
  contentType: string;
  original: string;
  refsText: string;
  directions: string[];
  audience: string;
  styles: string[];
  outputLang: OutputLang;
}) => {
  const style = p.styles.length ? `风格：${p.styles.join(" / ")}` : "";
  const dirs = p.directions.length ? `润色方向：${p.directions.join(" / ")}` : "";
  return [
    "你是资深 PR 文案编辑。",
    `任务：对「${p.contentType}」进行润色改写。`,
    dirs,
    p.audience ? `目标受众：${p.audience}` : "",
    style,
    langHint(p.outputLang),
    p.refsText ? `参考资料（可用来补足语境与口径）：\n${p.refsText}` : "",
    `原稿：\n${p.original}`,
    "输出要求：直接输出润色后的完整版本，不要解释改动。",
  ]
    .filter(Boolean)
    .join("\n\n");
};

export const buildTranslatePrompt = (p: {
  original: string;
  direction: "zh2en" | "en2zh";
  style: "literal" | "free" | "local";
}) => {
  const dir = p.direction === "zh2en" ? "将中文翻译成英文" : "将英文翻译成中文";
  const style =
    p.style === "literal" ? "直译，尽量保留句式与信息结构" : p.style === "free" ? "意译，优先表达自然流畅" : "本地化，符合目标语言的传播语感与行业表达";
  return [
    "你是双语 PR 文案翻译。",
    `任务：${dir}。`,
    `翻译风格：${style}。`,
    "输出要求：只输出译文，不要解释。",
    `原文：\n${p.original}`,
  ]
    .filter(Boolean)
    .join("\n\n");
};

