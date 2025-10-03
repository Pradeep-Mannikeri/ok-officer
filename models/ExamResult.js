import mongoose from "mongoose";

const answerSchema = new mongoose.Schema(
  {
    questionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "TopicTest",
      required: false,
    },
    selectedLabel: { type: String, default: null },
    selectedText: { type: String, default: null },
    timeSpentSeconds: { type: Number, default: 0 },
  },
  { _id: false }
);

const examResultSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    topic: { type: String, required: true },
    mode: { type: String, required: true },
    answers: { type: [answerSchema], default: [] },
    duration: { type: Number, default: 0 },
    // added
    totalTimeSeconds: { type: Number, default: 0 },
    timeLeftSeconds: { type: Number, default: 0 },
    fullTimerFormatted: { type: String, default: null }, // e.g. "09:51"
    perQuestionTimers: { type: [String], default: [] }, // e.g. ["00:45","01:15"]
    submittedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model("ExamResult", examResultSchema);
