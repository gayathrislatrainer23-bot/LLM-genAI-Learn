
import { getChatStream } from "../services/ai.service.js";
import { chatSchema } from "../validators/chat.validator.js";
import { getChatResponse } from "../services/ai.service.js";


export async function chatController(req, res, next) {
  try {
    console.log('chat')

    const { message } = chatSchema.parse(req.body); // validates + extracts safely

    const reply = await getChatResponse(message);

    res.status(200).json({
      success: true,
      message: reply,
    });
  } catch (err) {
    next(err); // pass to centralized error handler
  }
}
// import SSE from "express-sse";

// const sse = new SSE();

export async function chatStreamController(req, res, next) {
  try {
    const { message } = chatSchema.parse(req.body);
    console.log('msg',message)
    // SSE headers
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    // Get Gemini/LangChain stream
    const stream = await getChatStream(message);

    // Send chunks to client
    for await (const chunk of stream) {
      res.write(
        `data: ${JSON.stringify({
          content: chunk.content,
        })}\n\n`
      );
    }

    // Tell frontend that streaming is complete
    res.write(
      `data: ${JSON.stringify({
        done: true,
      })}\n\n`
    );

    res.end();

  } catch (err) {
    next(err);
  }
}
