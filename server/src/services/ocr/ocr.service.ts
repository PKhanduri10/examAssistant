
import { createWorker } from "tesseract.js";

export async function recognizeImage(
  imageBuffer: Buffer
): Promise<string> {

const worker = await createWorker("eng+hin");

  try {
    const result = await worker.recognize(imageBuffer);

    return result.data.text;
  } finally {
    await worker.terminate();
  }
}