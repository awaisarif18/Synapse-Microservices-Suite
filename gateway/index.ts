import express, { Request, Response } from "express";
import cors from "cors";
import multer from "multer";
import * as grpc from "@grpc/grpc-js";
import * as protoLoader from "@grpc/proto-loader";
import path from "path";
import axios from "axios";

// --- 1. SETUP ---
const app = express();
app.use(cors());
app.use(express.json());

// Setup Multer for Audio Uploads (Memory Storage)
const upload = multer({ storage: multer.memoryStorage() });

// Worker REST URL (for comparison)
const WORKER_REST_URL = "http://localhost:50052";

// --- 2. gRPC CLIENT SETUP ---
const PROTO_PATH = path.join(__dirname, "../protos/chat.proto");
const packageDef = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});
const chatProto = (grpc.loadPackageDefinition(packageDef) as any).chat;

// Connect to Worker via gRPC (Port 50051)
const translationClient = new chatProto.TranslationService(
  "localhost:50051",
  grpc.credentials.createInsecure()
);
const audioClient = new chatProto.AudioService(
  "localhost:50051",
  grpc.credentials.createInsecure()
);

// ==========================================
// ROUTE SET A: gRPC (The Fast Way)
// ==========================================

// 1. Text via gRPC
app.post("/api/chat/text", (req: Request, res: Response) => {
  const { text, language } = req.body;
  const start = performance.now();

  console.log(`[gRPC] Sending text: ${text}`);

  // No Artificial Delay - Real Processing Only
  translationClient.TranslateText(
    { text, targetLanguage: language },
    (err: any, response: any) => {
      if (err) return res.status(500).json(err);

      const end = performance.now();
      res.json({
        ...response,
        latency_ms: (end - start).toFixed(2),
        protocol: "REST -> gRPC (Protobuf)",
      });
    }
  );
});

// 2. Audio via gRPC
app.post(
  "/api/chat/audio",
  upload.single("audio"),
  (req: Request, res: Response) => {
    if (!req.file) {
      res.status(400).send("No audio file");
      return;
    }

    const start = performance.now();
    console.log(`[gRPC] Sending audio: ${req.file.originalname}`);

    const payload = {
      filename: req.file.originalname,
      audioData: req.file.buffer,
    };

    audioClient.ProcessAudio(payload, (err: any, response: any) => {
      if (err) return res.status(500).json(err);

      const end = performance.now();
      res.json({
        ...response,
        latency_ms: (end - start).toFixed(2),
        original_size: req.file?.size,
        protocol: "REST (Multipart) -> gRPC (Binary Stream)",
      });
    });
  }
);

// ==========================================
// ROUTE SET B: REST COMPARISON (The Slow Way)
// ==========================================

// 3. Text via REST (Comparison)
app.post("/api/benchmark/text-rest", async (req: Request, res: Response) => {
  const { text, language } = req.body;
  const start = performance.now();

  console.log(`[REST] Sending text comparison: ${text}`);

  try {
    // No Artificial Delay - Real Processing Only
    const response = await axios.post(`${WORKER_REST_URL}/translate`, {
      text,
      targetLanguage: language,
    });

    const end = performance.now();
    res.json({
      ...response.data,
      latency_ms: (end - start).toFixed(2),
      protocol: "REST -> REST (JSON Over HTTP)",
    });
  } catch (error) {
    console.error("Worker REST failed", error);
    res.status(500).json({ error: "Worker REST failed" });
  }
});

// 4. Audio via REST (Comparison)
app.post(
  "/api/benchmark/audio-rest",
  upload.single("audio"),
  async (req: Request, res: Response) => {
    if (!req.file) {
      res.status(400).send("No file");
      return;
    }
    const start = performance.now();
    console.log(`[REST] Sending audio comparison`);

    try {
      await axios.post(`${WORKER_REST_URL}/translate`, {
        text: "DUMMY_AUDIO_SIMULATION",
        targetLanguage: "en",
      });

      const end = performance.now();
      res.json({
        message: "Processed via REST",
        latency_ms: (end - start).toFixed(2),
        sizeBytes: req.file.size,
        protocol: "REST (Multipart/JSON) Overhead",
      });
    } catch (error) {
      console.error("Worker REST failed", error);
      res.status(500).json({ error: "Worker REST failed" });
    }
  }
);

// --- START SERVER ---
const PORT = 4000;
app.listen(PORT, () =>
  console.log(`🚀 Gateway API running on http://localhost:${PORT}`)
);
