import fs from "fs/promises";
import * as pdfParse from "pdf-parse";

export async function loadText(path) {
  return await fs.readFile(path, "utf8");
}

export async function loadPDF(path) {
  const buffer = await fs.readFile(path);

  const parser = new pdfParse.PDFParse({
    data: buffer,
  });

  const result = await parser.getText();

  await parser.destroy();

  return result.text;
}

export async function loadDocument(filePath) {
  if (filePath.endsWith(".txt")) {
    return loadText(filePath);
  }

  if (filePath.endsWith(".pdf")) {
    return loadPDF(filePath);
  }

  throw new Error("Unsupported file type");
}
