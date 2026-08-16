import express from "express";
import env from "./config/env.js";
import upload from "./services/upload.js";
import fs from "fs/promises";
import { ingestDocument } from "./services/fileIngester.js";
import { answerQuestion } from "./services/ragOrchestor.js";

await fs.mkdir(env.ragDataDir, {
  recursive: true,
});

const app = express();

app.use(express.json());
app.use(
  express.urlencoded({
    extended: true,
  }),
);

app.post(
  "/upload",
  upload.single("file"),

  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          error: "No file uploaded",
        });
      }

      const result = await ingestDocument(req.file.path, req.file.originalname);

      return res.status(200).json({
        message: "Document uploaded and indexed successfully",

        ...result,
      });
    } catch (error) {
      console.error("Upload error:", error);

      return res.status(500).json({
        error: error.message,
      });
    }
  },
);

app.post("/prompt", async (req, res) => {
  try {
    const { query } = req.body;

    if (!query || typeof query !== "string" || !query.trim()) {
      return res.status(400).json({
        error: "query is required",
      });
    }

    const result = await answerQuestion(query);

    return res.status(200).json(result);
  } catch (error) {
    console.error("Prompt error:", error);

    return res.status(500).json({
      error: error.message,
    });
  }
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
  });
});

app.listen(env.serverPort, () => {
  console.log(`Server running on port ${env.serverPort}`);
});
