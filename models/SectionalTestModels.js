import mongoose from "mongoose";

const optionSchema = new mongoose.Schema({
  label: String,
  text: String,
});

const sectionalTestSchema = new mongoose.Schema(
  {
    category: { type: String, required: true, trim: true },
    topic: { type: String, required: true, trim: true },
    questionText_1: { type: String, required: true, trim: true },
    questionText_2: { type: String, trim: true },
    questionText_3: { type: String, trim: true },
    options: [optionSchema],
    mode: { type: String },
    correctAnswer: { type: String, required: true },
    explanation1: { type: String, required: false },
    explanation2: { type: String, required: false },
    explanation3: { type: String, required: false },
    explanation4: { type: String, required: false },
    explanation5: { type: String, required: false },
    explanation6: { type: String, required: false },
    explanation7: { type: String, required: false },
    explanation8: { type: String, required: false },
    explanation9: { type: String, required: false },
    explanation10: { type: String, required: false },
    explanation_image: [String],
    question_image: [String],
  },
  { timestamps: true }
);

export default mongoose.model("SectionalTest", sectionalTestSchema);
