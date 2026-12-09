
import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

import catalogueRoutes from "./routes/catalogueRoutes.js";
import enquiryRoutes from "./routes/enquiryRoutes.js";

const dist = fileURLToPath(
  new URL("../../client/dist/", import.meta.url)
);

const app = express();

app.disable("x-powered-by");

// ----------------------------------
// CORS CONFIGURATION
// ----------------------------------

const allowedOrigins = (
  process.env.CORS_ORIGINS ||
  "http://localhost:5173,http://127.0.0.1:5173"
)
  .split(",")
  .map((origin) => origin.trim().replace(/\/$/, ""))
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests without an Origin header,
      // such as server-to-server requests.
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(
        new Error("Origin not allowed by CORS")
      );
    },

    methods: [
      "GET",
      "POST",
      "PUT",
      "PATCH",
      "DELETE",
      "OPTIONS",
    ],

    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "Accept",
    ],

    optionsSuccessStatus: 204,
  })
);

// ----------------------------------
// BODY PARSING
// ----------------------------------

app.use(express.json({ limit: "16kb" }));

// ----------------------------------
// SECURITY HEADERS
// ----------------------------------

app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");

  res.setHeader(
    "Referrer-Policy",
    "strict-origin-when-cross-origin"
  );

  res.setHeader("X-Frame-Options", "DENY");

  next();
});

// ----------------------------------
// HEALTH CHECK
// ----------------------------------

app.get("/api/health", (req, res) => {
  const ready = mongoose.connection.readyState === 1;

  res.status(ready ? 200 : 503).json({
    ok: ready,
    database: ready ? "connected" : "disconnected",
  });
});

// ----------------------------------
// API ROUTES
// ----------------------------------

app.use("/api", catalogueRoutes, enquiryRoutes);

// API fallback
app.use("/api", (req, res) => {
  res.status(404).json({
    message: "API route not found.",
  });
});

// ----------------------------------
// SERVE REACT PRODUCTION BUILD
// ----------------------------------

if (existsSync(path.join(dist, "index.html"))) {
  app.use(express.static(dist));

  app.use((req, res, next) => {
    if (
      req.method === "GET" &&
      req.accepts("html") &&
      !path.extname(req.path)
    ) {
      return res.sendFile(
        path.join(dist, "index.html")
      );
    }

    next();
  });
}

// ----------------------------------
// GENERAL 404
// ----------------------------------

app.use((req, res) => {
  res.status(404).json({
    message:
      "Not found. In development open http://localhost:5173.",
  });
});

// ----------------------------------
// ERROR HANDLING
// ----------------------------------

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error.type === "entity.parse.failed") {
    return res.status(400).json({
      message: "Invalid JSON.",
    });
  }

  if (error.type === "entity.too.large") {
    return res.status(413).json({
      message: "Request too large.",
    });
  }

  if (error.message === "Origin not allowed by CORS") {
    return res.status(403).json({
      message: "This origin is not allowed.",
    });
  }

  console.error("Request failed:", error.name);

  res.status(500).json({
    message: "Something went wrong. Please try again.",
  });
});

export default app;
