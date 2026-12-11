import { extname } from "node:path";
import { ParsedDocument } from "./types.js";
import { readPdfFile } from "./readers/pdfReader.js";
import { readDocxFile } from "./readers/docxReader.js";
import { readTxtFile } from "./readers/txtReader.js";
import { readMarkdownFile } from "./readers/mdReader.js";



export async function readDocument(
  filePath: string
): Promise<ParsedDocument> {

  const extension = extname(filePath).toLowerCase();

  switch (extension) {
    case ".pdf":
      return readPdfFile(filePath);

    case ".docx":
      return readDocxFile(filePath);

    case ".txt":
      return readTxtFile(filePath);

    case ".md":
      return readMarkdownFile(filePath);

    default:
      throw new Error(`Unsupported file format: ${extension}`);
  }
}