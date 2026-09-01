import express from "express";
import { addDocumentController, askQuestionController } from "../controllers/rag.controller.js";

const router = express.Router();

router.post("/documents", addDocumentController);   // add a doc
router.post("/support-chat", askQuestionController); // ask a question (RAG)

export default router;