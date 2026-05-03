import { Check } from "lucide-react";
import { clsx } from "clsx";
import { Button, Field, Input, Panel, Textarea } from "./atoms";
import type { OutputLang } from "@/store/useCraftStore";

const STYLE_TAGS = ["专业", "轻松", "正式", "幽默", "权威", "温情"];
const POLISH_DIRECTIONS = ["提升专业度", "精简压缩", "扩充内容", "调整语气", "本地化优化"];

export type PolishFormValue = {
  original: string;
  refsText: string;
  directions: string[];
  audience: string;
  styles: string[];
  outputLang: OutputLang;
};

export const PolishForm = ({
  value,
  onChange,
  onUploadOriginal,
  onUploadRefs,
  filesLoading,
}: {
  value: PolishFormValue;
  onChange: (patch: Partial<PolishFormValue>) => void;
  onUploadOriginal: () => void;
  onUploadRefs: () => void;
  filesLoading: boolean;
}) => (
  <Panel
    title="润色改写"
    icon={<span className="text-[#a78bfa]">✦</span>}
    right={
      <div className="flex items-center gap-2">
        <Button variant="ghost" onClick={onUploadOriginal} disabled={filesLoading}>
          上传原稿
        </Button>
        <Button variant="ghost" onClick={onUploadRefs} disabled={filesLoading}>
          上传参考资料
        </Button>
      </div>
    }
  >
    <div className="space-y-4">
      <Field label="原稿（可粘贴或上传）" hint="必填">
        <Textarea value={value.original} onChange={(v) => onChange({ original: v })} rows={7} />
      </Field>
      <Field label="参考资料（可选）">
        <Textarea value={value.refsText} onChange={(v) => onChange({ refsText: v })} rows={5} />
      </Field>

      <Field label="润色方向（可多选）">
        <div className="flex flex-wrap gap-2">
          {POLISH_DIRECTIONS.map((t) => {
            const active = value.directions.includes(t);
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
                  const next = active ? value.directions.filter((x) => x !== t) : [...value.directions, t];
                  onChange({ directions: next.length ? next : ["提升专业度"] });
                }}
              >
                {active ? <Check size={12} /> : null}
                {t}
              </button>
            );
          })}
        </div>
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field label="目标受众">
          <Input value={value.audience} onChange={(v) => onChange({ audience: v })} placeholder="可选" />
        </Field>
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
    </div>
  </Panel>
);

