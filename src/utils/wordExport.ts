import { Document, Packer, Paragraph, TextRun } from "docx";
import { saveAs } from "file-saver";

const normalizeLines = (text: string) =>
  text
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((l) => l.replace(/\s+$/g, ""));

export const exportDocx = async (title: string, content: string) => {
  const lines = normalizeLines(content);
  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          new Paragraph({
            children: [new TextRun({ text: title, bold: true, size: 32 })],
            spacing: { after: 240 },
          }),
          ...lines.map(
            (l) =>
              new Paragraph({
                children: [new TextRun({ text: l || " ", size: 22 })],
                spacing: { after: 120 },
              })
          ),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const safe = title.replace(/[\\/:*?"<>|]/g, "_");
  saveAs(blob, `${safe}.docx`);
};

