import { basename } from "node:path";
import mammoth from "mammoth";
import { ParsedDocument } from "../types.js";

export async function readDocxFile(
  filePath: string
): Promise<ParsedDocument> {

  const result = await mammoth.extractRawText({
    path: filePath
  });

  return {
    fileName: basename(filePath),
    fileType: "docx",
    content: result.value
  };
}
