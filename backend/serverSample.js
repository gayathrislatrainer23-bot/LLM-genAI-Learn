import express from "express";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";
import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
// =========================
// GEMINI
// =========================

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// const geminiResponse = await ai.models.generateContent({
//   model: "gemini-3-flash-preview",
//   contents: "Explain JavaScript closures in simple terms",
// });

// console.log("----- GEMINI RESPONSE -----");
// console.log(geminiResponse.text);


app.post('/api/chat', async(req,res)=>{
            const    { message} = req.body
try{

  const geminiRes= await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: message,
    })
    console.log(geminiRes)
    res.status(201).json({
      message : geminiRes.text
    })
}catch(err){
console.error(err);

    res.status(500).json({
      message: "AI request failed",
    });
}
}
)


app.listen(5000, () => {
  console.log("Server running on sample port 5000");
});

























// =========================
// OPENAI
// =========================

// const client = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// const openaiResponse = await client.responses.create({
//   model: "gpt-5.6-luna",
//   input: "Explain JavaScript closures in simple terms",
// });

// console.log("----- OPENAI RESPONSE -----");
// console.log(openaiResponse.output_text);
