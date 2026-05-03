import { useMemo, useState } from "react";
import { clsx } from "clsx";
import { CONTENT_TYPES, getContentType, useCraftStore } from "@/store/useCraftStore";
import { Badge } from "./atoms";

export const Topbar = () => {
  const { contentTypeId, mode, setContentTypeId } = useCraftStore();
  const contentType = useMemo(() => getContentType(contentTypeId), [contentTypeId]);

  const groupedTypes = useMemo(() => {
    const groups: Record<string, typeof CONTENT_TYPES> = {};
    for (const t of CONTENT_TYPES) {
      if (!groups[t.group]) groups[t.group] = [];
      groups[t.group].push(t);
    }
    return groups;
  }, []);

  const GROUPS = ["通用内容类", "高管内容类", "日常沟通类", "其他内容类"] as const;
  const [activeGroup, setActiveGroup] = useState<(typeof GROUPS)[number]>(
    (contentType.group as any) || "通用内容类"
  );

  return (
    <div className="sticky top-0 z-30 border-b border-white/5 bg-[#07070f]/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-8 py-4">
        <div className="flex items-center gap-3">
          <a
            href="https://athena-pr.com"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-semibold text-slate-300 hover:border-[#7c6ef5]/35 hover:bg-white/[0.05]"
          >
            ← 返回导航页
          </a>
          <div className="h-5 w-px bg-white/10" />
          <div>
            <div className="text-sm font-semibold text-slate-100">CRAFT · 御用文书</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Badge text={`内容类型：${contentType.label}`} />
          <Badge text={`模式：${mode === "write" ? "原创" : mode === "polish" ? "润色" : "翻译"}`} />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-8 pb-4">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3">
          <div className="grid grid-cols-4 gap-2">
            {GROUPS.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setActiveGroup(g)}
                className={clsx(
                  "rounded-xl border px-3 py-2 text-xs font-semibold transition-colors",
                  activeGroup === g
                    ? "border-[#7c6ef5]/55 bg-[#7c6ef5]/15 text-white"
                    : "border-white/10 bg-white/[0.02] text-slate-300 hover:bg-white/[0.04]"
                )}
              >
                {g}
              </button>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {(groupedTypes[activeGroup] || []).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setContentTypeId(t.id)}
                className={clsx(
                  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
                  contentTypeId === t.id
                    ? "border-[#7c6ef5]/55 bg-[#7c6ef5]/15 text-white"
                    : "border-white/10 bg-white/[0.02] text-slate-300 hover:bg-white/[0.04]"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
