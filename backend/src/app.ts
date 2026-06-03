import cors from "cors";
import express from "express";

import { errorMiddleware } from "./middlewares/error.middleware.js";
import { adminRouter } from "./routes/admin.routes.js";
import { contactRouter } from "./routes/contact.routes.js";
import { organizationRouter } from "./routes/organization.routes.js";
import { statsRouter } from "./routes/stats.routes.js";

export const app = express();

app.use(
  cors({
    origin: ["http://localhost:5174", "http://127.0.0.1:5174"],
    credentials: false,
  }),
);
app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/stats", statsRouter);
app.use("/api/organizations", organizationRouter);
app.use("/api/admins", adminRouter);
app.use("/api/contacts", contactRouter);

app.use(errorMiddleware);
