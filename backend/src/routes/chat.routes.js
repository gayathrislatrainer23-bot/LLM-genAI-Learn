import express from "express";
import { chatController, chatStreamController } from "../controllers/chat.controller.js";

const router = express.Router();

router.post("/chat", chatController);
router.post("/chats/stream", chatStreamController);

export default router;

