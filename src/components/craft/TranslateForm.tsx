import { clsx } from "clsx";
import { Button, Field, Panel, Textarea } from "./atoms";

export type TranslateFormValue = {
  original: string;
  direction: "zh2en" | "en2zh";
  style: "literal" | "free" | "local";
};

export const TranslateForm = ({
  value,
  onChange,
  onUploadOriginal,
  filesLoading,
}: {
  value: TranslateFormValue;
  onChange: (patch: Partial<TranslateFormValue>) => void;
  onUploadOriginal: () => void;
  filesLoading: boolean;
}) => (
  <Panel
    title="中英互译"
    icon={<span className="text-[#a78bfa]">✦</span>}
    right={
      <Button variant="ghost" onClick={onUploadOriginal} disabled={filesLoading}>
        上传原文
      </Button>
    }
  >
    <div className="space-y-4">
      <Field label="原文（可粘贴或上传）" hint="必填">
        <Textarea value={value.original} onChange={(v) => onChange({ original: v })} rows={10} />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <Field label="翻译方向">
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: "zh2en", label: "中译英" },
                { id: "en2zh", label: "英译中" },
              ] as const
            ).map((x) => (
              <button
                key={x.id}
                type="button"
                onClick={() => onChange({ direction: x.id })}
                className={clsx(
                  "rounded-xl border px-3 py-2 text-xs font-semibold transition-colors",
                  value.direction === x.id
                    ? "border-[#7c6ef5]/55 bg-[#7c6ef5]/15 text-white"
                    : "border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.05]"
                )}
              >
                {x.label}
              </button>
            ))}
          </div>
        </Field>
        <Field label="翻译风格">
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: "literal", label: "直译" },
                { id: "free", label: "意译" },
                { id: "local", label: "本地化" },
              ] as const
            ).map((x) => (
              <button
                key={x.id}
                type="button"
                onClick={() => onChange({ style: x.id })}
                className={clsx(
                  "rounded-xl border px-3 py-2 text-xs font-semibold transition-colors",
                  value.style === x.id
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
    </div>
  </Panel>
);
