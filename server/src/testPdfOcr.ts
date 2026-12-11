import { readFile } from "node:fs/promises";
import { PDFParse } from "pdf-parse";
import { recognizeImage } from "./services/ocr/ocr.service.js";
import { writeFile } from "node:fs/promises";
async function testPdfOcr() {
    const filePath =
        "knowledge/questionPapers/Mathematics/30_2_1_Mathematics Std._cl.10.pdf";

    const buffer = await readFile(filePath);

    const parser = new PDFParse({ data: buffer });

    try {
        // Render only the first PDF page as a PNG image.
        const screenshot = await parser.getScreenshot({
            partial: [3],
            scale: 2.5
        });

        const firstPage = screenshot.pages[0];
        await writeFile("first-page.png", Buffer.from(firstPage.data));
        if (!firstPage) {
            throw new Error("Could not render the first PDF page");
        }

        // Send the page image to our OCR service.
        const extractedText = await recognizeImage(
            Buffer.from(firstPage.data)
        );

        console.log("\nOCR TEXT LENGTH:", extractedText.length);
        console.log("\nFIRST 2000 CHARACTERS:\n");
        console.log(extractedText.substring(0, 2000));

    } finally {
        await parser.destroy();
    }
}

testPdfOcr().catch(console.error);