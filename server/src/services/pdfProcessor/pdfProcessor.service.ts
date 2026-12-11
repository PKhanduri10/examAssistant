import { readFile } from "node:fs/promises";
import { PDFParse } from "pdf-parse";
import { createWorker } from "tesseract.js";
import sharp from "sharp";

import {
  detectPageLanguage,
  type PageLanguage
} from "../ocr/languageDetection.service.js";

export interface ProcessedPage {
  pageNumber: number;
  language: PageLanguage;
  text: string;
}

export interface ProcessedQuestionPaper {
  totalPages: number;
  englishPages: ProcessedPage[];
  fullEnglishText: string;
}

export class PdfProcessorService {
  private async preprocessImage(
    imageBuffer: Buffer
  ): Promise<Buffer> {
    return sharp(imageBuffer)
      .rotate()
      .resize({
        width: 2550,
        withoutEnlargement: false
      })
      .grayscale()
      .normalize()
      .sharpen()
      .png()
      .toBuffer();
  }

  async processQuestionPaper(
    filePath: string
  ): Promise<ProcessedQuestionPaper> {
    const buffer = await readFile(filePath);
    const parser = new PDFParse({ data: buffer });

    let bilingualWorker;
    let englishWorker;

    try {
      const info = await parser.getInfo();
      const totalPages = info.total;

      console.log(`Processing ${totalPages} pages...`);

      bilingualWorker = await createWorker("eng+hin");
      englishWorker = await createWorker("eng");

      console.log(
        "Bilingual and English-only OCR workers initialized."
      );

      const englishPages: ProcessedPage[] = [];

      for (
        let pageNumber = 1;
        pageNumber <= totalPages;
        pageNumber++
      ) {
        console.log(`Processing page ${pageNumber}/${totalPages}`);

        const screenshot = await parser.getScreenshot({
          partial: [pageNumber],
          scale: 3
        });

        const pageImage = screenshot.pages[0];
        const originalImage = Buffer.from(pageImage.data);

        // Improve image quality before OCR
        const processedImage =
          await this.preprocessImage(originalImage);

        // Pass 1: Detect page language
        const firstResult =
          await bilingualWorker.recognize(processedImage);

        const language = detectPageLanguage(
          firstResult.data.text
        );

        if (language !== "english") {
          continue;
        }

        // Pass 2: English-only OCR
        const englishResult =
          await englishWorker.recognize(processedImage);

        englishPages.push({
          pageNumber,
          language,
          text: englishResult.data.text
        });
      }

      const fullEnglishText = englishPages
        .map((page) => page.text)
        .join("\n\n");

      console.log("\nPROCESSING SUMMARY");
      console.log("Total pages:", totalPages);
      console.log("English pages:", englishPages.length);
      console.log("English text characters:", fullEnglishText.length);

      return {
        totalPages,
        englishPages,
        fullEnglishText
      };
    } finally {
      if (bilingualWorker) {
        await bilingualWorker.terminate();
      }

      if (englishWorker) {
        await englishWorker.terminate();
      }

      await parser.destroy();
    }
  }
}

const pdfProcessorService = new PdfProcessorService();

export const processQuestionPaper =
  pdfProcessorService.processQuestionPaper.bind(
    pdfProcessorService
  );