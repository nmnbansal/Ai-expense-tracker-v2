import cors from "cors";
import express from "express";
import { env, envDebug } from "./config/env";
import { initDatabase } from "./database/db";
import expenseRoutes from "./routes/expenseRoutes";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend is healthy",
    aiKeyLoaded: envDebug.aiKeyLoaded,
    envPath: envDebug.envPath
  });
});

app.use("/api/expenses", expenseRoutes);

initDatabase();

app.listen(env.port, () => {
  // eslint-disable-next-line no-console
  console.log(`Backend running on http://localhost:${env.port}`);
});
