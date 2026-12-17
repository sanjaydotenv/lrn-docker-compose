import express from "express";
import { sendResponse } from "../utils/Response.utils.js";
import morgan from "morgan";

const app = express();
app.use(morgan("dev"));

app.get("/", (req, res) => {
  sendResponse(res, 200, "running");
});

app.get("/api/health", (req, res) => {
  sendResponse(res, 200, "ok");
});

app.get("/api/update", (req, res) => {
  sendResponse(res, 200, "update");
});

app.get("/api/v1", (req, res) => {
  sendResponse(res, 200, "New endpoint");
});

export default app;
