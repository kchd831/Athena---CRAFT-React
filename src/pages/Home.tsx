import { useEffect, useMemo, useRef, useState } from "react";
import { useCraftStore, getContentType, getModelConfig } from "@/store/useCraftStore";
import { Sidebar } from "@/components/craft/Sidebar";
import { Topbar } from "@/components/craft/Topbar";
import { Footer } from "@/components/craft/Footer";
import { OutputPanel } from "@/components/craft/OutputPanel";
import { HiddenFileInputs } from "@/components/craft/HiddenFileInputs";
import { ComparePanel } from "@/components/craft/ComparePanel";
import { WriteForm } from "@/components/craft/WriteForm";
import { PolishForm } from "@/components/craft/PolishForm";
import { TranslateForm } from "@/components/craft/TranslateForm";
import { extractFromFiles } from "@/utils/fileExtract";
import { streamChatCompletion } from "@/utils/streamChat";
import { exportDocx } from "@/utils/wordExport";
import { buildPolishPrompt, buildTranslatePrompt, buildWriteOutlinePrompt, buildWritePrompt } from "@/utils/prompts";

export default function Home() {
  const {
    modelVendor,
    apiKey,
    mode,
    contentTypeId,
    write,
    polish,
    translate,
    outlineDraft,
    output,
    error,
    streaming,
    clearApiKeyIfExpired,
    touchActive,
    setWrite,
    setPolish,
    setTranslate,
    setOutlineDraft,
    appendOutput,
    setError,
    setStreaming,
    resetOutput,
  } = useCraftStore();

  const modelCfg = useMemo(() => getModelConfig(modelVendor), [modelVendor]);
  const contentType = useMemo(() => getContentType(contentTypeId), [contentTypeId]);

  const writeFileRef = useRef<HTMLInputElement | null>(null);
  const polishRefsRef = useRef<HTMLInputElement | null>(null);
  const polishOriginalRef = useRef<HTMLInputElement | null>(null);
  const translateOriginalRef = useRef<HTMLInputElement | null>(null);

  const [filesLoading, setFilesLoading] = useState(false);

  useEffect(() => {
    const t = window.setInterval(() => clearApiKeyIfExpired(), 15_000);
    return () => window.clearInterval(t);
  }, [clearApiKeyIfExpired]);

  const canRun = useMemo(() => {
    if (!apiKey) return false;
    if (mode === "write") return Boolean(write.topic.trim());
    if (mode === "polish") return Boolean(polish.original.trim());
    return Boolean(translate.original.trim());
  }, [apiKey, mode, write.topic, polish.original, translate.original]);

  const actionLabel = useMemo(() => {
    if (streaming) return "生成中...";
    if (mode === "write") {
      if (!write.outlineMode) return "生成内容";
      if (!outlineDraft) return "生成提纲";
      if (outlineDraft && !output) return "确认生成正文";
      return "重新生成";
    }
    if (mode === "polish") return "开始润色";
    return "开始翻译";
  }, [mode, write.outlineMode, outlineDraft, output, streaming]);

  const withStream = async (prompt: string, onDelta: (d: string) => void) => {
    setError("");
    setStreaming(true);
    try {
      await streamChatCompletion({
        baseUrl: modelCfg.baseUrl,
        apiKey,
        model: modelCfg.model,
        prompt,
        onDelta,
      });
    } catch (e: any) {
      setError(e?.message || "生成失败，请重试");
    } finally {
      setStreaming(false);
      touchActive();
    }
  };

  const run = async () => {
    if (!canRun || streaming) return;
    resetOutput();

    if (mode === "write") {
      if (write.outlineMode && !outlineDraft) {
        setOutlineDraft("");
        await withStream(
          buildWriteOutlinePrompt({
            contentType: contentType.label,
            refsText: write.refsText,
            refsNote: write.refsNote,
            audience: write.audience,
            styles: write.styles,
            topic: write.topic,
            depth: write.depth,
            outputLang: write.outputLang,
          }),
          (d) => setOutlineDraft(useCraftStore.getState().outlineDraft + d)
        );
        return;
      }

      await withStream(
        buildWritePrompt({
          contentType: contentType.label,
          refsText: write.refsText,
          refsNote: write.refsNote,
          audience: write.audience,
          styles: write.styles,
          topic: write.topic,
          depth: write.depth,
          outputLang: write.outputLang,
          outline: write.outlineMode ? outlineDraft : "",
        }),
        (d) => appendOutput(d)
      );
      return;
    }

    if (mode === "polish") {
      await withStream(
        buildPolishPrompt({
          contentType: contentType.label,
          original: polish.original,
          refsText: polish.refsText,
          directions: polish.directions,
          audience: polish.audience,
          styles: polish.styles,
          outputLang: polish.outputLang,
        }),
        (d) => appendOutput(d)
      );
      return;
    }

    await withStream(
      buildTranslatePrompt({
        original: translate.original,
        direction: translate.direction,
        style: translate.style,
      }),
      (d) => appendOutput(d)
    );
  };

  const uploadRefs = async (files: FileList | null, target: "write" | "polish") => {
    const arr = files ? Array.from(files) : [];
    if (!arr.length) return;
    setFilesLoading(true);
    setError("");
    try {
      const text = await extractFromFiles(arr);
      if (target === "write") setWrite({ refsText: write.refsText ? write.refsText + "\n\n" + text : text });
      else setPolish({ refsText: polish.refsText ? polish.refsText + "\n\n" + text : text });
    } catch (e: any) {
      setError(e?.message || "文件解析失败");
    } finally {
      setFilesLoading(false);
      touchActive();
    }
  };

  const uploadOriginal = async (files: FileList | null, target: "polish" | "translate") => {
    const f = files?.[0];
    if (!f) return;
    setFilesLoading(true);
    setError("");
    try {
      const text = await extractFromFiles([f]);
      if (target === "polish") setPolish({ original: text });
      else setTranslate({ original: text });
    } catch (e: any) {
      setError(e?.message || "文件解析失败");
    } finally {
      setFilesLoading(false);
      touchActive();
    }
  };

  const exportTitle =
    mode === "write"
      ? `${contentType.label} - CRAFT`
      : mode === "polish"
      ? `${contentType.label} - 润色结果 - CRAFT`
      : `翻译结果 - CRAFT`;

  return (
    <div className="min-h-full">
      <div className="grid min-h-[100vh] grid-cols-[340px_1fr]">
        <Sidebar />
        <main className="relative">
          <Topbar />

          <HiddenFileInputs
            writeFileRef={writeFileRef}
            polishRefsRef={polishRefsRef}
            polishOriginalRef={polishOriginalRef}
            translateOriginalRef={translateOriginalRef}
            onWriteRefs={(files) => uploadRefs(files, "write")}
            onPolishRefs={(files) => uploadRefs(files, "polish")}
            onPolishOriginal={(files) => uploadOriginal(files, "polish")}
            onTranslateOriginal={(files) => uploadOriginal(files, "translate")}
          />

          <div className="mx-auto grid max-w-6xl grid-cols-[1fr_420px] gap-5 px-8 py-6">
            <div className="space-y-5">
              {error ? (
                <div className="rounded-2xl border border-red-500/25 bg-red-500/10 px-5 py-4 text-sm text-red-200">
                  {error}
                </div>
              ) : null}

              {mode === "write" ? (
                <WriteForm
                  value={write}
                  outlineDraft={outlineDraft}
                  onChange={setWrite}
                  onUploadRefs={() => writeFileRef.current?.click()}
                  onToggleOutlineMode={() => {
                    setWrite({ outlineMode: !write.outlineMode });
                    setOutlineDraft("");
                    resetOutput();
                  }}
                  onOutlineChange={(v) => setOutlineDraft(v)}
                  filesLoading={filesLoading}
                />
              ) : null}

              {mode === "polish" ? (
                <PolishForm
                  value={polish}
                  onChange={setPolish}
                  onUploadOriginal={() => polishOriginalRef.current?.click()}
                  onUploadRefs={() => polishRefsRef.current?.click()}
                  filesLoading={filesLoading}
                />
              ) : null}

              {mode === "translate" ? (
                <TranslateForm
                  value={translate}
                  onChange={setTranslate}
                  onUploadOriginal={() => translateOriginalRef.current?.click()}
                  filesLoading={filesLoading}
                />
              ) : null}
            </div>

            <div className="space-y-5">
              <OutputPanel
                streaming={streaming}
                output={output}
                actionLabel={actionLabel}
                canRun={canRun}
                onGenerate={run}
                onExport={() => exportDocx(exportTitle, output)}
                childrenBottom={
                  mode === "polish" || mode === "translate" ? (
                    <ComparePanel
                      leftTitle="原文"
                      rightTitle="结果"
                      left={mode === "polish" ? polish.original : translate.original}
                      right={output || (streaming ? "..." : "—")}
                    />
                  ) : write.outlineMode && outlineDraft && !output ? (
                    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-xs text-slate-400">
                      提纲已生成，点击“确认生成正文”继续。
                    </div>
                  ) : null
                }
              />

              <Footer />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
