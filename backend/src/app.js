import express from "express";
import cors from "cors";
import { errorHandler } from "./middlewares/errorHandler.js";
import chatRoutes from "./routes/chat.routes.js";
import ragRoutes from "./routes/rag.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", chatRoutes);
app.use("/api/rag", ragRoutes);


app.use(errorHandler); // always LAST

export default app;