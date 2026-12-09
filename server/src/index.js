
import "./config/env.js";

import mongoose from "mongoose";
import app from "./app.js";
import { connectDB } from "./config/db.js";
import { seedCatalogue } from "./services/seedCatalogue.js";

const port = Number(process.env.PORT || 5000);

try {
  await connectDB();

  if (process.env.AUTO_SEED !== "false") {
    await seedCatalogue();
  }

  const server = app.listen(port, "0.0.0.0", () => {
    console.log(`API listening on port ${port}`);
    console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
  });

  server.on("error", async (error) => {
    console.error("Server failed:", error.message);
    await mongoose.disconnect();
    process.exit(1);
  });

  const shutdown = () => {
    console.log("Shutting down server...");

    server.close(async () => {
      await mongoose.disconnect();
      console.log("MongoDB disconnected.");
      process.exit(0);
    });
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);

} catch (error) {
  console.error(
    "Startup failed:",
    error.message,
    "\nCheck MongoDB connectivity and the server environment variables."
  );

  await mongoose.disconnect();
  process.exitCode = 1;
}
