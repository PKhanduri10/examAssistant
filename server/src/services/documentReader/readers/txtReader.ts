import { readFile } from "node:fs/promises";
import { basename } from "node:path";
import { ParsedDocument } from "../types.js";

export async function readTxtFile(
  filePath: string
): Promise<ParsedDocument> {

  const content = await readFile(filePath, "utf-8");

  return {
    fileName: basename(filePath),
    fileType: "txt",
    content
  };
}