export type SupportedFileType = "pdf" | "docx" | "txt" | "md";

export interface ParsedDocument {
  fileName: string;
  fileType: SupportedFileType;
  content: string;
  metadata?: DocumentMetadata;
}
export interface DocumentMetadata {
  title?: string;
  controlled_document?: boolean;
}