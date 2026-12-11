import { readFile } from "node:fs/promises";
import { basename } from "node:path";
import { PDFParse } from "pdf-parse";
import { ParsedDocument } from "../types.js";

export async function readPdfFile(
  filePath: string
): Promise<ParsedDocument> {

  const buffer = await readFile(filePath);

  const parser = new PDFParse({ data: buffer });

  try {
    const result = await parser.getText();

    return {
      fileName: basename(filePath),
      fileType: "pdf",
      content: result.text
    };
  } finally {
    await parser.destroy();
  }
}