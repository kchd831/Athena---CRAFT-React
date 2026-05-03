import { Sparkles } from "lucide-react";
import { Button, Panel } from "./atoms";

export const OutputPanel = ({
  streaming,
  output,
  actionLabel,
  canRun,
  onGenerate,
  onExport,
  headerRightExtra,
  childrenBottom,
}: {
  streaming: boolean;
  output: string;
  actionLabel: string;
  canRun: boolean;
  onGenerate: () => void;
  onExport: () => void;
  headerRightExtra?: React.ReactNode;
  childrenBottom?: React.ReactNode;
}) => (
  <Panel
    title="生成与结果"
    icon={
      <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
        <Sparkles size={16} className="text-slate-300" />
      </div>
    }
    right={
      <div className="flex items-center gap-2">
        {output ? (
          <Button variant="ghost" onClick={onExport}>
            导出 Word
          </Button>
        ) : null}
        {headerRightExtra}
        <Button onClick={onGenerate} disabled={!canRun || streaming}>
          {actionLabel}
        </Button>
      </div>
    }
  >
    <div className="space-y-3">
      <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
        <div className="flex items-center justify-between">
          <div className="text-xs font-semibold text-slate-200">流式输出</div>
          <div className="text-[11px] font-mono text-slate-500">
            {streaming ? "streaming" : output ? `${output.length} chars` : "idle"}
          </div>
        </div>
        <div className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-100">
          {output ? output : streaming ? <span className="animate-pulse text-slate-500">...</span> : <span className="text-slate-600">等待输入与生成</span>}
        </div>
      </div>
      {childrenBottom}
    </div>
  </Panel>
);

