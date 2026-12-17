import express from "express";
import { sendResponse } from "../utils/Response.utils.js";
const app = express();
app.get("/", (req, res) => {
    sendResponse(res, 200, "running");
});
app.get("/api/health", (req, res) => {
    sendResponse(res, 200, "ok");
});
export default app;
//# sourceMappingURL=app.js.map