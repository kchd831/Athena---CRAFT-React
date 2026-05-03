import { Check } from "lucide-react";
import { clsx } from "clsx";
import { Button, Divider, Field, Input, Panel, Textarea } from "./atoms";
import type { Depth, OutputLang } from "@/store/useCraftStore";

const STYLE_TAGS = ["专业", "轻松", "正式", "幽默", "权威", "温情"];

export type WriteFormValue = {
  refsText: string;
  refsNote: string;
  audience: string;
  styles: string[];
  topic: string;
  depth: Depth;
  outlineMode: boolean;
  outputLang: OutputLang;
};

export const WriteForm = ({
  value,
  outlineDraft,
  onChange,
  onUploadRefs,
  onToggleOutlineMode,
  onOutlineChange,
  filesLoading,
}: {
  value: WriteFormValue;
  outlineDraft: string;
  onChange: (patch: Partial<WriteFormValue>) => void;
  onUploadRefs: () => void;
  onToggleOutlineMode: () => void;
  onOutlineChange: (v: string) => void;
  filesLoading: boolean;
}) => (
  <Panel
    title="原创撰写"
    icon={<span className="text-[#a78bfa]">✦</span>}
    right={
      <Button variant="ghost" onClick={onUploadRefs} disabled={filesLoading}>
        上传参考资料
      </Button>
    }
  >
    <div className="space-y-4">
      <Field label="参考资料（已解析文本）" hint="TXT / DOCX / PDF，多文件合并">
        <Textarea
          value={value.refsText}
          onChange={(v) => onChange({ refsText: v })}
          rows={6}
          placeholder="上传文件后会自动提取文本；也可以直接粘贴..."
        />
      </Field>
      <Field label="补充参考说明">
        <Textarea
          value={value.refsNote}
          onChange={(v) => onChange({ refsNote: v })}
          rows={3}
          placeholder="例如：强调数据来源、必须保留的信息、禁用表述..."
        />
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field label="目标受众">
          <Input
            value={value.audience}
            onChange={(v) => onChange({ audience: v })}
            placeholder="如：财经媒体 / B 端客户 / 内部员工"
          />
        </Field>
        <Field label="内容深度">
          <div className="grid grid-cols-3 gap-2">
            {(["Light", "Medium", "Deep"] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => onChange({ depth: d })}
                className={clsx(
                  "rounded-xl border px-3 py-2 text-xs font-semibold transition-colors",
                  value.depth === d
                    ? "border-[#7c6ef5]/55 bg-[#7c6ef5]/15 text-white"
                    : "border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.05]"
                )}
              >
                {d}
              </button>
            ))}
          </div>
        </Field>
      </div>

      <Field label="风格标签（可多选）">
        <div className="flex flex-wrap gap-2">
          {STYLE_TAGS.map((t) => {
            const active = value.styles.includes(t);
            return (
              <button
                key={t}
                type="button"
                className={clsx(
                  "inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs transition-colors",
                  active
                    ? "border-[#7c6ef5]/45 bg-[#7c6ef5]/15 text-slate-100"
                    : "border-white/10 bg-white/[0.02] text-slate-400 hover:bg-white/[0.04]"
                )}
                onClick={() => {
                  const next = active ? value.styles.filter((x) => x !== t) : [...value.styles, t];
                  onChange({ styles: next.length ? next : ["专业"] });
                }}
              >
                {active ? <Check size={12} /> : null}
                {t}
              </button>
            );
          })}
        </div>
      </Field>

      <Field label="写作主题" hint="必填">
        <Textarea
          value={value.topic}
          onChange={(v) => onChange({ topic: v })}
          rows={3}
          placeholder="一句话说明你要写什么，以及必须包含的要点..."
        />
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field label="输出语言">
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: "zh", label: "中文" },
                { id: "en", label: "英文" },
                { id: "bi", label: "双语" },
              ] as const
            ).map((x) => (
              <button
                key={x.id}
                type="button"
                onClick={() => onChange({ outputLang: x.id })}
                className={clsx(
                  "rounded-xl border px-3 py-2 text-xs font-semibold transition-colors",
                  value.outputLang === x.id
                    ? "border-[#7c6ef5]/55 bg-[#7c6ef5]/15 text-white"
                    : "border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.05]"
                )}
              >
                {x.label}
              </button>
            ))}
          </div>
        </Field>
        <Field label="提纲模式">
          <button
            type="button"
            onClick={onToggleOutlineMode}
            className={clsx(
              "flex w-full items-center justify-between rounded-xl border px-4 py-2.5 text-sm",
              value.outlineMode
                ? "border-[#7c6ef5]/55 bg-[#7c6ef5]/15 text-white"
                : "border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.05]"
            )}
          >
            <span className="text-xs font-semibold">先生成提纲 → 再生成正文</span>
            <span className={clsx("text-[11px] font-mono", value.outlineMode ? "text-[#a78bfa]" : "text-slate-500")}>
              {value.outlineMode ? "ON" : "OFF"}
            </span>
          </button>
        </Field>
      </div>

      {value.outlineMode && outlineDraft ? (
        <>
          <Divider />
          <Field label="提纲预览" hint="可编辑后再生成正文">
            <Textarea value={outlineDraft} onChange={onOutlineChange} rows={8} />
          </Field>
        </>
      ) : null}
    </div>
  </Panel>
);

