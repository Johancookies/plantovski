import express, { Express, Request, Response } from "express";
import dotenv from "dotenv";
import cors from "cors";
import { WasteController } from "./controllers/WasteController";

// Load environment variables
dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Controllers
const wasteController = new WasteController();

// Routes
app.post("/api/classify", wasteController.classify);

// Status check endpoint
app.get("/status", (req: Request, res: Response) => {
  res
    .status(200)
    .json({ status: "OK", message: "Plantovski AI Backend is running" });
});

// Start server
app.listen(port, () => {
  console.log(`[server]: Server is running at http://localhost:${port}`);
});
