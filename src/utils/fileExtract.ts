export const extractFromTxt = async (file: File): Promise<string> => {
  const text = await file.text();
  return text.trim().slice(0, 8000);
};

export const extractFromPDF = async (file: File): Promise<string> => {
  const pdfjsLib: any = await import("pdfjs-dist");
  pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

  let text = "";
  for (let i = 1; i <= Math.min(pdf.numPages, 20); i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const pageText = content.items.map((item: any) => item.str).join(" ");
    text += pageText + "\n";
  }
  return text.trim().slice(0, 8000);
};

export const extractFromWord = async (file: File): Promise<string> => {
  const mammoth: any = await import("mammoth");
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  return String(result.value || "").trim().slice(0, 8000);
};

export const extractFromFile = async (file: File): Promise<string> => {
  const ext = file.name.split(".").pop()?.toLowerCase();
  if (ext === "txt") return extractFromTxt(file);
  if (ext === "pdf") return extractFromPDF(file);
  if (ext === "docx" || ext === "doc") return extractFromWord(file);
  throw new Error("不支持的文件格式，请上传 TXT / PDF / Word 文件");
};

export const extractFromFiles = async (files: File[]): Promise<string> => {
  let text = "";
  for (const f of files) {
    const t = await extractFromFile(f);
    if (!t) continue;
    text += `\n\n【${f.name}】\n` + t;
    if (text.length > 12000) break;
  }
  return text.trim().slice(0, 12000);
};

