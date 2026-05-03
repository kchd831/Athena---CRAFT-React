import { AnimatePresence, motion } from "framer-motion";
import { BookText, Check, ChevronDown, Key, PencilLine, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { clsx } from "clsx";
import { MODELS, getModelConfig, useCraftStore } from "@/store/useCraftStore";
import { Field, Panel } from "./atoms";

export const Sidebar = () => {
  const {
    modelVendor,
    apiKey,
    mode,
    setModelVendor,
    setApiKey,
    setMode,
    touchActive,
  } = useCraftStore();

  const modelCfg = useMemo(() => getModelConfig(modelVendor), [modelVendor]);
  const [openModel, setOpenModel] = useState(false);

  return (
    <aside className="relative border-r border-white/5 bg-black/20 p-5">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(500px 300px at 20% 15%, rgba(124,110,245,0.20), transparent 60%), radial-gradient(420px 260px at 80% 35%, rgba(236,72,153,0.12), transparent 60%)",
        }}
      />
      <div className="relative space-y-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] shadow-[0_0_18px_rgba(124,110,245,0.35)]">
            <Sparkles className="text-white" size={18} />
          </div>
          <div>
            <div className="text-sm font-semibold tracking-tight text-slate-100">CRAFT · 御用文书</div>
            <div className="text-[11px] font-medium text-slate-500">Content & Response AI Fine-Tuning</div>
          </div>
        </div>

        <Panel
          title="模型设置"
          icon={
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
              <BookText size={16} className="text-slate-300" />
            </div>
          }
          right={<div className="text-[11px] font-mono text-slate-500">TTL 30m</div>}
        >
          <div className="space-y-4">
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenModel(!openModel)}
                className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-black/20 px-4 py-2.5 text-sm text-slate-100 hover:border-[#7c6ef5]/40"
              >
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: modelCfg.accent }} />
                  {MODELS.find((m) => m.id === modelVendor)?.label}
                </span>
                <ChevronDown size={14} className={clsx("text-slate-500 transition-transform", openModel && "rotate-180")} />
              </button>
              <AnimatePresence>
                {openModel && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setOpenModel(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-xl border border-white/10 bg-[#0f0f1a] shadow-2xl"
                    >
                      {MODELS.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => {
                            setModelVendor(m.id);
                            setOpenModel(false);
                          }}
                          className={clsx(
                            "flex w-full items-center justify-between px-4 py-3 text-left text-sm transition-colors",
                            modelVendor === m.id ? "bg-white/[0.05] text-white" : "text-slate-300 hover:bg-white/[0.04]"
                          )}
                        >
                          <span className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: m.accent }} />
                            {m.label}
                          </span>
                          {modelVendor === m.id ? <Check size={14} className="text-[#a78bfa]" /> : null}
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            <Field label="API Key" hint="30 分钟无操作自动清除">
              <div className="relative">
                <Key size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600" />
                <input
                  type="password"
                  name="api-key-field"
                  autoComplete="new-password"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                  data-lpignore="true"
                  data-1p-ignore="true"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  onKeyDown={() => touchActive()}
                  className="w-full rounded-xl border border-white/10 bg-black/20 pl-9 pr-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-[#7c6ef5]/50 focus:outline-none"
                  placeholder="sk-..."
                />
              </div>
            </Field>
          </div>
        </Panel>

        <Panel
          title="功能模块"
          icon={
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
              <PencilLine size={16} className="text-slate-300" />
            </div>
          }
        >
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setMode("write")}
              className={clsx(
                "rounded-xl border px-3 py-2 text-xs font-semibold transition-colors",
                mode === "write"
                  ? "border-[#7c6ef5]/50 bg-[#7c6ef5]/15 text-white"
                  : "border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.05]"
              )}
            >
              原创撰写
            </button>
            <button
              type="button"
              onClick={() => setMode("polish")}
              className={clsx(
                "rounded-xl border px-3 py-2 text-xs font-semibold transition-colors",
                mode === "polish"
                  ? "border-[#7c6ef5]/50 bg-[#7c6ef5]/15 text-white"
                  : "border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.05]"
              )}
            >
              润色改写
            </button>
            <button
              type="button"
              onClick={() => setMode("translate")}
              className={clsx(
                "rounded-xl border px-3 py-2 text-xs font-semibold transition-colors",
                mode === "translate"
                  ? "border-[#7c6ef5]/50 bg-[#7c6ef5]/15 text-white"
                  : "border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.05]"
              )}
            >
              中英互译
            </button>
          </div>
        </Panel>
      </div>
    </aside>
  );
};
