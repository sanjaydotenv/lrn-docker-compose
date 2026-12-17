import express from "express";
import { sendResponse } from "../utils/Response.utils.js";
const app = express();
app.get("/api/health", (req, res) => {
    sendResponse(res, 200, "ok");
});
export default app;
//# sourceMappingURL=app.js.map