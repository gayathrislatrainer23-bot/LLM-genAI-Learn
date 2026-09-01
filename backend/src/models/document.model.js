import mongoose from "mongoose";

const documentSchema = new mongoose.Schema({
  text: { type: String, required: true },
  source: { type: String, required: true },
  embedding: { type: [Number], required: true }, // array of numbers (the vector)
});

export default mongoose.model("Document", documentSchema);