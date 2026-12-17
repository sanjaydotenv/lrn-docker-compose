import express from "express";
import { sendResponse } from "../utils/Response.utils.js";
import morgan from "morgan";
const app = express();
app.use(morgan("dev"));
app.get("/", (req, res) => {
    sendResponse(res, 200, "running");
});
export default app;
//# sourceMappingURL=app.js.map