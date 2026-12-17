import express from "express";
import { sendResponse } from "../utils/Response.utils.js";

const app = express();

app.get("/", (req, res) => {
  sendResponse(res, 200, "running");
});


app.get("/api/health", (req, res) => {
  sendResponse(res, 200, "ok");
});


app.get("/api/update" , (req,res) => {
  sendResponse(res, 200, "update");
})

export default app;
