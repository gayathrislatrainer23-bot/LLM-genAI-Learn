import { addDocument, getRagResponse } from "../services/rag.service.js";
import { addDocumentSchema, askQuestionSchema } from "../validators/rag.validator.js";

export async function addDocumentController(req, res, next) {
  try {
    const { text, source } = addDocumentSchema.parse(req.body);
    const doc = await addDocument(text, source);
    res.status(201).json({ success: true, data: doc });
  } catch (err) {
    next(err);
  }
}

export async function askQuestionController(req, res, next) {
  try {
    const { question } = askQuestionSchema.parse(req.body);
    const answer = await getRagResponse(question);
    res.status(200).json({ success: true, answer });
  } catch (err) {
    next(err);
  }
}