const net = require("net");
const path = require("path");
const fs = require("fs");
const { spawn } = require("child_process");
const mongoose = require("mongoose");

let mongodProcess = null;

function isPortOpen(port, host = "127.0.0.1", timeout = 1000) {
  return new Promise((resolve) => {
    const socket = new net.Socket();
    socket.setTimeout(timeout);
    socket.once("connect", () => {
      socket.destroy();
      resolve(true);
    });
    socket.once("timeout", () => {
      socket.destroy();
      resolve(false);
    });
    socket.once("error", () => {
      resolve(false);
    });
    socket.connect(port, host);
  });
}

async function waitForPort(port, host = "127.0.0.1", maxWaitMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < maxWaitMs) {
    if (await isPortOpen(port, host)) return true;
    await new Promise((r) => setTimeout(r, 400));
  }
  return false;
}

function findMongodBinary() {
  const possiblePaths = [
    path.resolve(__dirname, "../mongodb_bin/MongoDB/Server/8.3/bin/mongod.exe"),
    "C:\\Program Files\\MongoDB\\Server\\8.3\\bin\\mongod.exe",
    "C:\\Program Files\\MongoDB\\Server\\7.0\\bin\\mongod.exe",
    "C:\\Program Files\\MongoDB\\Server\\6.0\\bin\\mongod.exe",
  ];

  for (const p of possiblePaths) {
    if (fs.existsSync(p)) return p;
  }
  return null;
}

async function ensureLocalMongo() {
  const isOpen = await isPortOpen(27017);
  if (isOpen) {
    console.log("[MongoDB] Existing MongoDB instance detected on port 27017.");
    return;
  }

  const binary = findMongodBinary();
  if (!binary) {
    console.warn("[MongoDB] Port 27017 is not open and mongod.exe was not found. Attempting direct connection...");
    return;
  }

  const dataDir = path.resolve(__dirname, "data");
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  console.log(`[MongoDB] Starting local MongoDB server from: ${binary}`);
  mongodProcess = spawn(binary, ["--dbpath", dataDir, "--port", "27017", "--bind_ip", "127.0.0.1"], {
    stdio: "ignore",
    detached: false,
  });

  mongodProcess.on("error", (err) => {
    console.error("[MongoDB] Process error:", err);
  });

  const ready = await waitForPort(27017);
  if (ready) {
    console.log("[MongoDB] Local MongoDB server is up and listening on port 27017.");
  } else {
    console.warn("[MongoDB] Timed out waiting for MongoDB to listen on port 27017.");
  }
}

function cleanupMongod() {
  if (mongodProcess) {
    try {
      console.log("[MongoDB] Stopping local MongoDB process...");
      mongodProcess.kill();
      mongodProcess = null;
    } catch (e) {
      // ignore
    }
  }
}

// Clean shutdown hooks
process.on("SIGINT", () => {
  cleanupMongod();
  process.exit(0);
});
process.on("SIGTERM", () => {
  cleanupMongod();
  process.exit(0);
});
process.on("exit", () => {
  cleanupMongod();
});

async function connectDB() {
  const mongoURI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/car_rental";

  // If local URI, try to ensure MongoDB is running
  if (mongoURI.includes("127.0.0.1") || mongoURI.includes("localhost")) {
    await ensureLocalMongo();
  }

  try {
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`[MongoDB] Connected successfully to database: ${mongoose.connection.name}`);
    return mongoose.connection;
  } catch (err) {
    console.error("[MongoDB] Connection error:", err.message);
    throw err;
  }
}

module.exports = { connectDB, cleanupMongod };

