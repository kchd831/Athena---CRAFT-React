export const ComparePanel = ({
  leftTitle,
  rightTitle,
  left,
  right,
}: {
  leftTitle: string;
  rightTitle: string;
  left: string;
  right: string;
}) => (
  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
    <div className="mb-3 text-xs font-semibold text-slate-200">对比视图</div>
    <div className="grid grid-cols-2 gap-3">
      <div className="rounded-xl border border-white/10 bg-black/25 p-3">
        <div className="mb-2 text-[11px] font-semibold text-slate-500">{leftTitle}</div>
        <div className="whitespace-pre-wrap text-xs leading-relaxed text-slate-200">{left}</div>
      </div>
      <div className="rounded-xl border border-white/10 bg-black/25 p-3">
        <div className="mb-2 text-[11px] font-semibold text-slate-500">{rightTitle}</div>
        <div className="whitespace-pre-wrap text-xs leading-relaxed text-slate-200">{right}</div>
      </div>
    </div>
  </div>
);

