import { readFile } from "node:fs/promises";
import { basename } from "node:path";
import { ParsedDocument, DocumentMetadata } from "../types.js";

export async function readMarkdownFile(
  filePath: string
): Promise<ParsedDocument> {
  const rawContent = await readFile(filePath, "utf-8");

  let content = rawContent;
  let metadata: DocumentMetadata = {};

  const frontmatterMatch = rawContent.match(
    /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/
  );

  if (frontmatterMatch) {
    const frontmatter = frontmatterMatch[1];

    for (const line of frontmatter.split(/\r?\n/)) {
      const separatorIndex = line.indexOf(":");

      if (separatorIndex === -1) continue;

      const key = line.slice(0, separatorIndex).trim();
      const value = line.slice(separatorIndex + 1).trim();

      if (key === "title") {
        metadata.title = value;
      }

      if (key === "controlled_document") {
        metadata.controlled_document = value === "true";
      }
    }

    content = rawContent.slice(frontmatterMatch[0].length);
  }

  return {
    fileName: basename(filePath),
    fileType: "md",
    content,
    metadata
  };
}