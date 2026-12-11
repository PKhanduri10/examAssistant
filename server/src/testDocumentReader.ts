import { readDocument } from "./services/documentReader/documentReader.js";

const testFiles = [
  "knowledge/questionPapers/Mathematics/30_2_1_Mathematics Std._cl.10.pdf",
];

async function testDocumentReader() {
  for (const filePath of testFiles) {
    try {
      const document = await readDocument(filePath);
      console.log(`Document successfully read: ${filePath}`);
      console.log(document);
    } catch (error) {
      console.error(`Failed to read document: ${filePath}`, error);
    }
  }
}
testDocumentReader();