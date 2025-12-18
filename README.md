# Synapse Microservices Suite: Distributed Protocol Benchmark

**Course:** Parallel and Distributed Computing (CSC334)  
**Exam Date:** 18/11/2025  
**Developer:** Muhammad Awais Arif

## 📖 Project Overview
Synapse is a **Distributed Chat System** engineered to benchmark and visualize the performance differences between **REST (JSON over HTTP/1.1)** and **gRPC (Protocol Buffers over HTTP/2)**.

The system mimics a real-world microservices architecture where a client communicates with a central Gateway, which then offloads heavy computational tasks (Text Translation & Audio Processing) to backend Workers using different communication protocols.

### 🎯 Key Objectives
* **Compare Latency:** Real-time measurement of request/response time.
* **Analyze Payload Efficiency:** Contrast Binary Protobufs vs Base64-encoded JSON.
* **Demonstrate Scalability:** Visualize Head-of-Line Blocking (REST) vs Multiplexing (gRPC).

---

## 🏗️ System Architecture

This project implements a hybrid microservices pattern.

```mermaid
graph TD
    subgraph Client_Side [Frontend (Next.js)]
        UI[User Interface]
        LoadTest[Visual Stress Tester]
    end

    subgraph Middleware [API Gateway (Express)]
        GW[Gateway Server]
        Router[Protocol Router]
    end

    subgraph Backend [Microservice Worker]
        gRPC_Svc[gRPC Service :50051]
        REST_Svc[REST Service :50052]
    end

    %% Flows
    UI -- "REST (JSON)" --> GW
    GW -- "gRPC (Protobuf)" --> gRPC_Svc
    GW -- "HTTP (JSON)" --> REST_Svc

    %% Styling
    style gRPC_Svc fill:#e1f5fe,stroke:#01579b,stroke-width:2px
    style REST_Svc fill:#ffebee,stroke:#b71c1c,stroke-width:2px
    style GW fill:#fff3e0,stroke:#e65100,stroke-width:2px
    
    
```

🚀 Installation & Setup
Prerequisites
Node.js (v18 or higher)

npm (Node Package Manager)

Step 1: Install Dependencies
Open three separate terminals for each service to install required packages.

1. Worker Service (Backend)

Bash

cd worker
npm install

2. API Gateway (Middleware)

Bash

cd gateway
npm install

3. Client (Frontend)

Bash

cd client
npm install

⚡ How to Run

You must run all three services simultaneously in separate terminals.

Terminal 1: Start the Worker
This service handles the actual translation and audio processing logic.

Bash

cd worker
node server.js

# Output:
# ✅ Worker gRPC listening on 0.0.0.0:50051
# ⚖️ Worker REST listening on port 50052

Terminal 2: Start the Gateway
This acts as the bridge between the frontend and the worker.

Bash

cd gateway
npx ts-node index.ts

# Output:
# 🚀 Gateway API running on http://localhost:4000

Terminal 3: Start the Client
This launches the Dashboard UI.

Bash

cd client
npm run dev

# Output:
# Ready in ... http://localhost:3000

ACCESS THE APP: Open your browser to http://localhost:3000

📊 Analysis Report (Step 6)
Answers to the specific analysis questions required for the Final Lab Exam.

Q1: Why is REST suitable for client communication but not ideal for microservices?
Answer: REST is excellent for clients (browsers) because it is universally supported and human-readable (JSON). However, for internal microservice communication, it is inefficient because:

Serialization Overhead: Parsing text-based JSON is CPU-intensive compared to unpacking binary data.

Verbosity: It sends field names (e.g., "name": "value") in every message, wasting bandwidth.

No Multiplexing: HTTP/1.1 suffers from Head-of-Line blocking, meaning request #2 must wait for request #1 to finish.

Q2: Why does gRPC perform better for binary data like audio?
Answer:

REST: To send binary audio in JSON, we must encode it into Base64. This increases the file size by approximately 33% (4 ASCII characters for every 3 bytes of data).

gRPC: Uses Protocol Buffers which support a native bytes data type. The audio is sent as a raw binary stream with zero encoding overhead, saving bandwidth and processing time.

Q3: How do Protocol Buffers reduce payload size?
Answer: unlike JSON, Protocol Buffers do not send field names over the wire. Instead, they use numeric tags defined in the .proto file (e.g., field 1 = "text"). The receiver has the schema and knows that "field 1" maps to the "text" variable. This removes the massive textual overhead found in JSON keys.

Q4: How would this system scale horizontally?
Answer:

Stateless Workers: We can spin up multiple instances of the Worker service (e.g., Worker A, Worker B).

Load Balancing: A Load Balancer (like NGINX) can sit between the Gateway and the Workers.

gRPC Multiplexing: Since gRPC uses HTTP/2, a single TCP connection can handle thousands of concurrent requests in parallel streams, preventing the connection exhaustion issues seen in REST.

📂 Project Structure
Plaintext

PDC-Exam-Prep/
├── client/                 # Next.js Frontend
│   ├── app/page.tsx        # Main Dashboard & Logic
│   └── package.json
├── gateway/                # Express API Gateway
│   ├── index.ts            # Routes & Protocol Logic
│   └── tsconfig.json
├── worker/                 # Backend Microservice
│   └── server.js           # Hybrid gRPC + REST Server
└── protos/
    └── chat.proto          # Protocol Buffer Definitions
🧪 Features Implemented
Hybrid Gateway: Translates HTTP/1.1 requests to gRPC calls.

Visual Stress Tester: Simulates 50 concurrent users to visualize Head-of-Line blocking vs. Multiplexing.

Live Benchmarks: Real-time latency graphs comparing REST vs gRPC.

Dual-Protocol Worker: A single Node.js service listening on both HTTP and TCP (gRPC) ports for fair comparison.