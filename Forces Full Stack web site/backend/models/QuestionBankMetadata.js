import mongoose from "mongoose";

const questionBankMetadataSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  seededAt: { type: Date, default: Date.now },
});

export default mongoose.model("QuestionBankMetadata", questionBankMetadataSchema);
