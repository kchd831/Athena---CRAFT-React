import type React from "react";

export const HiddenFileInputs = ({
  writeFileRef,
  polishRefsRef,
  polishOriginalRef,
  translateOriginalRef,
  onWriteRefs,
  onPolishRefs,
  onPolishOriginal,
  onTranslateOriginal,
}: {
  writeFileRef: React.RefObject<HTMLInputElement | null>;
  polishRefsRef: React.RefObject<HTMLInputElement | null>;
  polishOriginalRef: React.RefObject<HTMLInputElement | null>;
  translateOriginalRef: React.RefObject<HTMLInputElement | null>;
  onWriteRefs: (files: FileList | null) => Promise<void>;
  onPolishRefs: (files: FileList | null) => Promise<void>;
  onPolishOriginal: (files: FileList | null) => Promise<void>;
  onTranslateOriginal: (files: FileList | null) => Promise<void>;
}) => (
  <>
    <input
      ref={writeFileRef}
      type="file"
      multiple
      accept=".txt,.pdf,.doc,.docx"
      className="hidden"
      onChange={async (e) => {
        await onWriteRefs(e.target.files);
        if (writeFileRef.current) writeFileRef.current.value = "";
      }}
    />
    <input
      ref={polishRefsRef}
      type="file"
      multiple
      accept=".txt,.pdf,.doc,.docx"
      className="hidden"
      onChange={async (e) => {
        await onPolishRefs(e.target.files);
        if (polishRefsRef.current) polishRefsRef.current.value = "";
      }}
    />
    <input
      ref={polishOriginalRef}
      type="file"
      accept=".txt,.pdf,.doc,.docx"
      className="hidden"
      onChange={async (e) => {
        await onPolishOriginal(e.target.files);
        if (polishOriginalRef.current) polishOriginalRef.current.value = "";
      }}
    />
    <input
      ref={translateOriginalRef}
      type="file"
      accept=".txt,.pdf,.doc,.docx"
      className="hidden"
      onChange={async (e) => {
        await onTranslateOriginal(e.target.files);
        if (translateOriginalRef.current) translateOriginalRef.current.value = "";
      }}
    />
  </>
);

