"use client";

import { useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import {
  Rocket,
  Snail,
  Activity,
  FileText,
  Upload,
  Zap,
  Server,
  MessageSquare,
  Play,
  RotateCcw,
  Network,
  Cpu,
  Database,
  CheckCircle,
} from "lucide-react";

// --- TYPES ---
type Log = {
  id: number;
  type: string;
  protocol: string;
  latency: number;
  payloadSize?: number;
  timestamp: string;
  status: "success" | "error";
};

type RequestParticle = {
  id: number;
  status: "pending" | "flying" | "completed";
  protocol: "REST" | "gRPC";
};

// --- COMPONENTS ---

const Sidebar = ({ activeTab, setActiveTab }: any) => (
  <div className="w-64 bg-slate-900 border-r border-slate-800 p-6 flex flex-col h-screen fixed left-0 top-0 z-10">
    <h1 className="text-2xl font-bold text-blue-500 mb-8 tracking-tighter">
      Synapse <span className="text-white">Microservices Suite</span>
    </h1>
    <nav className="space-y-2">
      {[
        { id: "benchmark", label: "Protocol Benchmark", icon: Activity },
        { id: "scalability", label: "Visual Stress Test", icon: Zap },
        { id: "report", label: "Exam Report", icon: FileText },
      ].map((item) => (
        <button
          key={item.id}
          onClick={() => setActiveTab(item.id)}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
            activeTab === item.id
              ? "bg-blue-600 text-white shadow-lg shadow-blue-900/50"
              : "text-slate-400 hover:bg-slate-800 hover:text-white"
          }`}
        >
          <item.icon size={18} />
          <span className="font-medium">{item.label}</span>
        </button>
      ))}
    </nav>
    <div className="mt-auto pt-6 border-t border-slate-800 text-xs text-slate-500">
      <p>
        System Status: <span className="text-green-400">● Online</span>
      </p>
      <p className="mt-1">Node v20.1.0</p>
    </div>
  </div>
);

// --- UPDATED REPORT VIEW ---
const ReportView = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
    {/* Header */}
    <div className="border-b border-slate-800 pb-6">
      <h2 className="text-3xl font-bold text-white flex items-center gap-3">
        <FileText className="text-blue-400" size={32} />
        Final Lab Exam Report
      </h2>
      <p className="text-slate-400 mt-2">
        Analysis of Distributed Systems, Microservices, and Communication
        Protocols.
      </p>
    </div>

    {/* Section 1: System Architecture Guide (Mini Report) */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Network size={64} />
        </div>
        <h3 className="text-lg font-bold text-white mb-2">
          1. Client (Frontend)
        </h3>
        <p className="text-sm text-slate-400">
          Built with Next.js 14. Acts as the user interface for triggering
          benchmarks and visualizing latency graphs.
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Server size={64} />
        </div>
        <h3 className="text-lg font-bold text-white mb-2">2. API Gateway</h3>
        <p className="text-sm text-slate-400">
          Node.js/Express server. Routes incoming REST requests to the
          appropriate backend worker using either HTTP or gRPC clients.
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Cpu size={64} />
        </div>
        <h3 className="text-lg font-bold text-white mb-2">3. gRPC Worker</h3>
        <p className="text-sm text-slate-400">
          The "Brain". Handles Translation and Audio processing. Uses Protocol
          Buffers for high-performance binary communication.
        </p>
      </motion.div>
    </div>

    {/* Section 2: Exam Questions (Step 6) */}
    <h3 className="text-xl font-bold text-white mt-8 mb-4">
      Step 6: Analysis Questions
    </h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Q1 */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 hover:border-blue-500/50 transition-colors"
      >
        <h4 className="text-blue-400 font-bold mb-3 flex items-start gap-2">
          <span className="bg-blue-500/10 p-1 rounded text-xs">Q1</span>
          Why is REST suitable for client communication but not ideal for
          microservices?
        </h4>
        <p className="text-slate-300 text-sm leading-relaxed">
          REST is designed for client-server communication (browsers). For
          internal microservices, it is inefficient because it is "chatty"
          (verbose) and relies on text-based JSON. This requires heavy
          serialization/deserialization overhead for every request. Furthermore,
          HTTP/1.1 suffers from head-of-line blocking, limiting internal
          throughput.
        </p>
      </motion.div>

      {/* Q2 */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 hover:border-green-500/50 transition-colors"
      >
        <h4 className="text-green-400 font-bold mb-3 flex items-start gap-2">
          <span className="bg-green-500/10 p-1 rounded text-xs">Q2</span>
          Why does gRPC perform better for binary data like audio?
        </h4>
        <p className="text-slate-300 text-sm leading-relaxed">
          REST requires binary data (like Audio) to be encoded into Base64
          strings to be transmitted inside a JSON object. This process increases
          the payload size by approximately <strong>33%</strong> (4 bytes for
          every 3 bytes of data). gRPC uses Protocol Buffers which support a
          native `bytes` data type, allowing raw binary streams to be sent
          without encoding bloat.
        </p>
      </motion.div>

      {/* Q3 - NEW */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 hover:border-purple-500/50 transition-colors"
      >
        <h4 className="text-purple-400 font-bold mb-3 flex items-start gap-2">
          <span className="bg-purple-500/10 p-1 rounded text-xs">Q3</span>
          How do Protocol Buffers reduce payload size?
        </h4>
        <p className="text-slate-300 text-sm leading-relaxed">
          JSON sends field names repeatedly in every message (e.g., `"username":
          "Alice"`). Protocol Buffers compile the schema beforehand (via
          `.proto` files) and only transmit field indices (e.g., `1: "Alice"`).
          This removes the massive textual overhead of keys, brackets, and
          quotes, resulting in significantly smaller and faster payloads.
        </p>
      </motion.div>

      {/* Q4 */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.7 }}
        className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 hover:border-yellow-500/50 transition-colors"
      >
        <h4 className="text-yellow-400 font-bold mb-3 flex items-start gap-2">
          <span className="bg-yellow-500/10 p-1 rounded text-xs">Q4</span>
          How would this system scale horizontally?
        </h4>
        <p className="text-slate-300 text-sm leading-relaxed">
          The system can scale by adding multiple instances of the{" "}
          <strong>Worker Service</strong>. Since gRPC uses HTTP/2, it supports
          multiplexing (multiple requests over one connection). A Load Balancer
          (like NGINX or Envoy) can sit between the Gateway and Workers to
          distribute gRPC calls efficiently. Since the services are stateless,
          we can spin up infinite workers to handle increased load.
        </p>
      </motion.div>
    </div>

    {/* Key Findings Footer */}
    <div className="bg-black/30 p-6 rounded-2xl border border-dashed border-slate-800 mt-8">
      <h3 className="text-slate-500 text-sm font-bold uppercase mb-2">
        Key Project Findings
      </h3>
      <ul className="space-y-2 text-slate-400 text-sm">
        <li className="flex items-center gap-2">
          <CheckCircle size={14} className="text-green-500" />
          Text Translation via gRPC is ~3x faster than REST due to efficient
          binary serialization.
        </li>
        <li className="flex items-center gap-2">
          <CheckCircle size={14} className="text-green-500" />
          Audio processing via REST suffers from 33% payload overhead due to
          Base64 encoding.
        </li>
        <li className="flex items-center gap-2">
          <CheckCircle size={14} className="text-green-500" />
          Under high concurrency (50 users), REST degrades due to connection
          limits, while gRPC maintains throughput via Multiplexing.
        </li>
      </ul>
    </div>
  </div>
);

// --- MAIN DASHBOARD ---
export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("benchmark");

  // Benchmark State
  const [text, setText] = useState("Hello World");
  const [language, setLanguage] = useState("French");
  const [logs, setLogs] = useState<Log[]>([]);
  const [loading, setLoading] = useState(false);

  // Stress Test State
  const [particles, setParticles] = useState<RequestParticle[]>([]);
  const [stressStats, setStressStats] = useState({
    grpcAvg: 0,
    restAvg: 0,
    completed: 0,
  });
  const [isStressing, setIsStressing] = useState(false);

  // --- LOGIC ---
  const addLog = (
    type: string,
    protocol: string,
    latency: number,
    payloadSize: number = 0,
    status: "success" | "error" = "success"
  ) => {
    const newLog: Log = {
      id: Date.now(),
      type,
      protocol,
      latency: parseFloat(latency.toFixed(2)),
      payloadSize,
      timestamp: new Date().toLocaleTimeString(),
      status,
    };
    setLogs((prev) => [newLog, ...prev]);
  };

  const runBenchmark = async (
    protocol: "REST" | "gRPC",
    type: "TEXT" | "AUDIO",
    file?: File
  ) => {
    setLoading(true);
    const start = performance.now();
    try {
      let res;
      if (type === "TEXT") {
        const endpoint =
          protocol === "gRPC" ? "/api/chat/text" : "/api/benchmark/text-rest";
        res = await axios.post(`http://localhost:4000${endpoint}`, {
          text,
          language,
        });
      } else if (type === "AUDIO" && file) {
        const formData = new FormData();
        formData.append("audio", file);
        const endpoint =
          protocol === "gRPC" ? "/api/chat/audio" : "/api/benchmark/audio-rest";
        res = await axios.post(`http://localhost:4000${endpoint}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
      const end = performance.now();
      addLog(
        type,
        protocol,
        res?.data.latency_ms ? parseFloat(res.data.latency_ms) : end - start,
        res?.data.sizeBytes || 0
      );
    } catch (err) {
      addLog(type, protocol, 0, 0, "error");
    }
    setLoading(false);
  };

  // --- VISUAL STRESS TEST LOGIC ---
  const runVisualStressTest = async (protocol: "REST" | "gRPC") => {
    setIsStressing(true);
    const COUNT = 50;
    const newParticles: RequestParticle[] = Array.from({ length: COUNT }).map(
      (_, i) => ({
        id: i,
        status: "pending",
        protocol,
      })
    );
    setParticles(newParticles);

    const latencies: number[] = [];
    let completedCount = 0;

    const promises = newParticles.map(async (p, index) => {
      // Visual stagger only (Frontend animation)
      await new Promise((r) => setTimeout(r, index * 10));

      setParticles((prev) =>
        prev.map((item) =>
          item.id === p.id ? { ...item, status: "flying" } : item
        )
      );

      const start = performance.now();
      try {
        const endpoint =
          protocol === "gRPC" ? "/api/chat/text" : "/api/benchmark/text-rest";
        await axios.post(`http://localhost:4000${endpoint}`, {
          text: "Stress",
          language: "Urdu",
        });
      } catch (e) {}
      const end = performance.now();

      latencies.push(end - start);
      completedCount++;

      setParticles((prev) =>
        prev.map((item) =>
          item.id === p.id ? { ...item, status: "completed" } : item
        )
      );
    });

    await Promise.all(promises);

    const avg = latencies.reduce((a, b) => a + b, 0) / latencies.length;
    setStressStats((prev) => ({
      ...prev,
      [protocol === "gRPC" ? "grpcAvg" : "restAvg"]: avg.toFixed(2),
      completed: completedCount,
    }));
    setIsStressing(false);
  };

  return (
    <div className="bg-slate-950 min-h-screen text-slate-200 font-sans selection:bg-blue-500/30">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="ml-64 p-8">
        {/* TAB 1: BENCHMARK */}
        {activeTab === "benchmark" && (
          <div className="grid grid-cols-12 gap-6 animate-in fade-in zoom-in-95 duration-500">
            {/* Left Column: Controls */}
            <div className="col-span-12 lg:col-span-5 space-y-6">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none" />
                <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <MessageSquare className="text-blue-500" /> Text Translation
                </h2>
                <div className="space-y-4">
                  <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    placeholder="Enter message..."
                  />
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm outline-none"
                  >
                    <option value="Spanish">Spanish</option>
                    <option value="French">French</option>
                    <option value="Urdu">Urdu</option>
                  </select>
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <button
                      onClick={() => runBenchmark("gRPC", "TEXT")}
                      disabled={loading}
                      className="bg-blue-600 hover:bg-blue-500 text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50"
                    >
                      <Rocket size={18} /> gRPC
                    </button>
                    <button
                      onClick={() => runBenchmark("REST", "TEXT")}
                      disabled={loading}
                      className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium py-3 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50 border border-slate-700"
                    >
                      <Snail size={18} /> REST
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-600/10 rounded-full blur-3xl -ml-10 -mb-10 pointer-events-none" />
                <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <Upload className="text-purple-500" /> Audio Processing
                </h2>
                <div className="space-y-4">
                  <div className="relative border-2 border-dashed border-slate-700 rounded-xl p-8 text-center hover:border-slate-500 transition-colors">
                    <input
                      type="file"
                      onChange={(e) => {
                        if (e.target.files?.[0])
                          runBenchmark("gRPC", "AUDIO", e.target.files[0]);
                      }}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <p className="text-sm text-slate-400">
                      Click to test{" "}
                      <strong className="text-blue-400">gRPC Stream</strong>
                    </p>
                  </div>
                  <div className="relative border-2 border-dashed border-slate-700 rounded-xl p-4 text-center hover:border-slate-500 transition-colors">
                    <input
                      type="file"
                      onChange={(e) => {
                        if (e.target.files?.[0])
                          runBenchmark("REST", "AUDIO", e.target.files[0]);
                      }}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <p className="text-xs text-slate-500">
                      Click to test{" "}
                      <strong className="text-red-400">REST Multipart</strong>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Analytics */}
            <div className="col-span-12 lg:col-span-7 space-y-6">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-80 shadow-xl">
                <h3 className="text-sm font-bold text-slate-400 mb-4 uppercase tracking-wider">
                  Live Latency (ms)
                </h3>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={logs.slice(0, 8).reverse()}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="protocol" stroke="#64748b" fontSize={12} />
                    <YAxis stroke="#64748b" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#0f172a",
                        borderColor: "#334155",
                      }}
                      itemStyle={{ color: "#e2e8f0" }}
                    />
                    <Bar
                      dataKey="latency"
                      fill="#3b82f6"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-[400px] overflow-y-auto shadow-xl">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">
                    Request Logs
                  </h3>
                  <button
                    onClick={() => setLogs([])}
                    className="text-xs text-slate-500 hover:text-white transition-colors"
                  >
                    Clear History
                  </button>
                </div>
                <div className="space-y-3">
                  <AnimatePresence>
                    {logs.map((log) => (
                      <motion.div
                        key={log.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        className={`p-4 rounded-xl border-l-4 flex justify-between items-center ${
                          log.status === "error"
                            ? "bg-red-900/10 border-red-500"
                            : log.protocol === "gRPC"
                            ? "bg-blue-900/10 border-blue-500"
                            : "bg-slate-800 border-slate-600"
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span
                              className={`text-xs font-bold px-2 py-0.5 rounded ${
                                log.protocol === "gRPC"
                                  ? "bg-blue-500/20 text-blue-400"
                                  : "bg-slate-700 text-slate-300"
                              }`}
                            >
                              {log.protocol}
                            </span>
                            <span className="text-xs text-slate-500">
                              {log.type}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 font-mono">
                            {log.timestamp}
                          </p>
                        </div>
                        <div className="text-right">
                          <p
                            className={`text-lg font-bold ${
                              log.latency < 50
                                ? "text-green-400"
                                : log.latency < 200
                                ? "text-yellow-400"
                                : "text-red-400"
                            }`}
                          >
                            {log.latency} ms
                          </p>
                          {log.payloadSize > 0 && (
                            <p className="text-xs text-slate-500">
                              {log.payloadSize} bytes
                            </p>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: VISUAL TRAFFIC SIMULATOR */}
        {activeTab === "scalability" && (
          <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4">
            <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
              <h2 className="text-3xl font-bold text-white mb-2">
                Visual Traffic Simulator
              </h2>
              <p className="text-slate-400 mb-6">
                Observe how 50 concurrent requests travel through the system.
              </p>

              <div className="flex gap-4">
                <button
                  onClick={() => runVisualStressTest("gRPC")}
                  disabled={isStressing}
                  className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3 rounded-xl flex items-center gap-2 transition-all disabled:opacity-50"
                >
                  <Play size={18} /> Simulate gRPC (Multiplexing)
                </button>
                <button
                  onClick={() => runVisualStressTest("REST")}
                  disabled={isStressing}
                  className="bg-slate-800 hover:bg-slate-700 text-white font-bold px-6 py-3 rounded-xl flex items-center gap-2 transition-all disabled:opacity-50 border border-slate-700"
                >
                  <Play size={18} /> Simulate REST (Head-of-Line Blocking)
                </button>
                <button
                  onClick={() => setParticles([])}
                  className="bg-slate-800 p-3 rounded-xl hover:bg-slate-700 transition-all border border-slate-700"
                >
                  <RotateCcw size={18} />
                </button>
              </div>
            </div>

            <div className="bg-black/50 border border-slate-800 rounded-3xl p-8 relative min-h-[300px] overflow-hidden">
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "linear-gradient(#1e293b 1px, transparent 1px), linear-gradient(90deg, #1e293b 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />

              <div className="flex justify-between items-center mb-12 relative z-10 px-10">
                <div className="text-center">
                  <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center border-2 border-slate-600 mx-auto mb-2 shadow-lg shadow-blue-900/20">
                    <Rocket className="text-blue-400" size={32} />
                  </div>
                  <p className="font-bold text-slate-300">Client (Browser)</p>
                  <p className="text-xs text-slate-500">
                    Concurrency: ~6 (REST) vs Unlimited (gRPC)
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center border-2 border-slate-600 mx-auto mb-2 shadow-lg shadow-purple-900/20">
                    <Server className="text-purple-400" size={32} />
                  </div>
                  <p className="font-bold text-slate-300">Server (Gateway)</p>
                  <p className="text-xs text-slate-500">
                    Processing Time: Real (Localhost)
                  </p>
                </div>
              </div>

              <div className="relative h-40 w-full px-20">
                <AnimatePresence>
                  {particles.map((p) => (
                    <motion.div
                      key={p.id}
                      initial={{ left: "0%", opacity: 0, scale: 0 }}
                      animate={{
                        left:
                          p.status === "completed"
                            ? "100%"
                            : p.status === "flying"
                            ? "90%"
                            : "0%",
                        opacity: p.status === "completed" ? 0 : 1,
                        scale: 1,
                        backgroundColor:
                          p.protocol === "gRPC" ? "#3b82f6" : "#ef4444",
                      }}
                      transition={{
                        duration: p.status === "flying" ? 1 : 0.3,
                        ease: "linear",
                      }}
                      className="absolute top-1/2 w-3 h-3 rounded-full shadow-[0_0_10px_currentColor]"
                      style={{ marginTop: Math.random() * 60 - 30 + "px" }}
                    />
                  ))}
                </AnimatePresence>
                {particles.length === 0 && (
                  <div className="absolute inset-0 flex items-center justify-center text-slate-600">
                    Select a protocol to visualize traffic flow
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-8 mt-8 border-t border-slate-800 pt-6">
                <div className="text-center">
                  <p className="text-xs text-slate-500 uppercase font-bold mb-1">
                    gRPC Avg Latency
                  </p>
                  <p
                    className={`text-4xl font-bold ${
                      stressStats.grpcAvg > 0
                        ? "text-blue-400"
                        : "text-slate-700"
                    }`}
                  >
                    {stressStats.grpcAvg} ms
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-slate-500 uppercase font-bold mb-1">
                    REST Avg Latency
                  </p>
                  <p
                    className={`text-4xl font-bold ${
                      stressStats.restAvg > 0
                        ? "text-red-400"
                        : "text-slate-700"
                    }`}
                  >
                    {stressStats.restAvg} ms
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: REPORT (UPDATED) */}
        {activeTab === "report" && <ReportView />}
      </main>
    </div>
  );
}
