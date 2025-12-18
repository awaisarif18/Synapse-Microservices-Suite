const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");
const path = require("path");
const express = require("express"); // NEW: Express for REST comparison
const bodyParser = require("body-parser");
const multer = require("multer"); // NEW: For handling audio uploads via REST

// --- CONFIGURATION ---
const PROTO_PATH = path.join(__dirname, "../protos/chat.proto");
const GRPC_PORT = "0.0.0.0:50051";
const REST_PORT = 50052; // Worker will listen for REST here

// --- SHARED LOGIC (The "Business Logic") ---
// We use the same logic for both protocols to make the comparison fair.
const logic = {
  translate: (text, lang) => {
    if (lang.toLowerCase() === "spanish") return "HOLA: " + text;
    if (lang.toLowerCase() === "french") return "BONJOUR: " + text;
    return "UNKNOWN: " + text;
  },
  processAudio: (size) => {
    return `Processed ${size} bytes of Audio`;
  },
};

// ===========================
// 1. gRPC SERVER SETUP
// ===========================
const packageDef = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});
const chatProto = grpc.loadPackageDefinition(packageDef).chat;

function translateTextGrpc(call, callback) {
  const { text, targetLanguage } = call.request;
  const translated = logic.translate(text, targetLanguage);
  callback(null, {
    originalText: text,
    translatedText: translated,
    language: targetLanguage,
  });
}

function processAudioGrpc(call, callback) {
  const { filename, audioData } = call.request;
  // gRPC receives raw bytes directly
  const msg = logic.processAudio(audioData.length);
  callback(null, {
    message: msg,
    sizeBytes: audioData.length,
    processedAudioData: audioData,
  });
}

const grpcServer = new grpc.Server();
grpcServer.addService(chatProto.TranslationService.service, {
  TranslateText: translateTextGrpc,
});
grpcServer.addService(chatProto.AudioService.service, {
  ProcessAudio: processAudioGrpc,
});
grpcServer.bindAsync(GRPC_PORT, grpc.ServerCredentials.createInsecure(), () => {
  console.log(`✅ Worker gRPC listening on ${GRPC_PORT}`);
});

// ===========================
// 2. REST SERVER SETUP (For Comparison)
// ===========================
const app = express();
app.use(bodyParser.json());
const upload = multer({ storage: multer.memoryStorage() }); // Handle binary uploads

// REST Endpoint: Text
app.post("/translate", (req, res) => {
  const { text, targetLanguage } = req.body;
  const translated = logic.translate(text, targetLanguage);
  res.json({
    originalText: text,
    translatedText: translated,
    language: targetLanguage,
  });
});

// REST Endpoint: Audio
app.post("/audio", upload.single("audio"), (req, res) => {
  if (!req.file) return res.status(400).send("No file");
  // REST receives file via Multipart Form Data
  const msg = logic.processAudio(req.file.size);

  // In REST, we usually send back JSON. Sending back raw binary mixed with JSON is hard.
  // This is one reason why gRPC is better!
  // We will just send metadata back for the benchmark.
  res.json({
    message: msg,
    sizeBytes: req.file.size,
    note: "Binary data echo skipped in REST response (inefficient)",
  });
});

app.listen(REST_PORT, () => {
  console.log(
    `⚖️  Worker REST listening on port ${REST_PORT} (for Comparison)`
  );
});
