import TopicTest from "../models/TopicTestModels.js";
import { StatusCodes } from "http-status-codes";
import { uploadBuffer } from "../utils/cloudinary.js";

const LABELS = ["A", "B", "C", "D", "E"];

// Create a new topic test question
export const createTopicTest = async (req, res) => {
  try {
    const {
      category,
      topic,
      questionText_1,
      questionText_2,
      questionText_3,
      explanation1,
      explanation2,
      explanation3,
      explanation4,
      explanation5,
      explanation6,
      explanation7,
      explanation8,
      explanation9,
      explanation10,
      correctAnswer,
      mode,
    } = req.body;

    // Check question limit (10 questions per topic/mode combination)
    const existingCount = await TopicTest.countDocuments({ topic, mode });
    if (existingCount >= 10) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        msg: `Maximum 10 questions allowed per topic/mode. Current count: ${existingCount}`,
      });
    }

    // Process options
    const options = [];
    if (Array.isArray(req.body.options)) {
      req.body.options.forEach((option, index) => {
        options.push({
          label: LABELS[index],
          text: option.text || "",
        });
      });
    } else {
      for (let i = 0; i < 5; i++) {
        options.push({
          label: LABELS[i],
          text: "",
        });
      }
    }

    // Upload question images to Cloudinary
    const questionImages = [];

    if (req.files) {
      // Upload question images (image1, image2, image3)
      for (let i = 1; i <= 3; i++) {
        const imageFile = req.files[`image${i}`];
        if (imageFile && imageFile[0]) {
          try {
            console.log(`Uploading question image ${i}:`, {
              originalname: imageFile[0].originalname,
              mimetype: imageFile[0].mimetype,
              size: imageFile[0].size,
            });
            const result = await uploadBuffer(
              imageFile[0],
              "topic-tests/questions"
            );
            console.log(
              `Question image ${i} uploaded successfully:`,
              result.secure_url
            );
            questionImages.push(result.secure_url);
          } catch (uploadError) {
            console.error(`Error uploading question image ${i}:`, uploadError);
            // Continue with other images even if one fails
          }
        }
      }

      // Upload explanation images (image4 to image13)
      const explanationImages = [];
      for (let i = 4; i <= 13; i++) {
        const imageFile = req.files[`image${i}`];
        if (imageFile && imageFile[0]) {
          try {
            const result = await uploadBuffer(
              imageFile[0],
              "topic-tests/explanations"
            );
            explanationImages.push(result.secure_url);
          } catch (uploadError) {
            console.error(
              `Error uploading explanation image ${i}:`,
              uploadError
            );
            // Continue with other images even if one fails
          }
        }
      }

      // Create the question with uploaded image URLs
      const question = await TopicTest.create({
        category,
        topic,
        questionText_1,
        questionText_2,
        questionText_3,
        explanation1,
        explanation2,
        explanation3,
        explanation4,
        explanation5,
        explanation6,
        explanation7,
        explanation8,
        explanation9,
        explanation10,
        correctAnswer,
        options: options.map((opt) => ({
          label: opt.label,
          text: opt.text,
        })),
        explanation_image: explanationImages,
        question_image: questionImages,
        mode,
      });

      res.status(StatusCodes.CREATED).json({
        success: true,
        question,
        message: "Topic test question created successfully",
      });
    } else {
      // No images uploaded, create question without images
      const question = await TopicTest.create({
        category,
        topic,
        questionText_1,
        questionText_2,
        questionText_3,
        explanation1,
        explanation2,
        explanation3,
        explanation4,
        explanation5,
        explanation6,
        explanation7,
        explanation8,
        explanation9,
        explanation10,
        correctAnswer,
        options: options.map((opt) => ({
          label: opt.label,
          text: opt.text,
        })),
        explanation_image: [],
        question_image: [],
        mode,
      });

      res.status(StatusCodes.CREATED).json({
        success: true,
        question,
        message: "Topic test question created successfully",
      });
    }
  } catch (err) {
    console.error("createTopicTest error:", err);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      msg: err.message || "Failed to create topic test question",
    });
  }
};

// Get all topic test questions (with optional filters)
export const getAllTopicTests = async (req, res) => {
  try {
    const { category, topic } = req.query;
    const { id } = req.params; // Get topic from URL parameter
    const filter = {};

    // Use topic from URL parameter if available, otherwise from query
    const topicFilter = id !== "all" ? id : topic;

    if (category) filter.category = category;
    if (topicFilter) {
      // More flexible topic matching - match any part of the topic
      const topicWords = topicFilter.toLowerCase().split(/[\s&]+/);
      const regexPattern = topicWords.map((word) => `(?=.*${word})`).join("");
      filter.topic = { $regex: new RegExp(regexPattern, "i") };
    }

    const questions = await TopicTest.find(filter).sort({ createdAt: -1 });

    res.status(StatusCodes.OK).json({
      success: true,
      total: questions.length,
      questions,
    });
  } catch (err) {
    console.error("getAllTopicTests error:", err);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      msg: "Failed to fetch topic test questions",
    });
  }
};

// Get questions by IDs (for answers page)
export const getQuestionsByIds = async (req, res) => {
  try {
    const { questionIds } = req.query;
    if (!questionIds) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        msg: "questionIds is required",
      });
    }

    const ids = questionIds.split(",").map((id) => id.trim());
    const questions = await TopicTest.find({ _id: { $in: ids } }).select(
      "_id correctAnswer"
    );

    res.status(StatusCodes.OK).json({
      success: true,
      questions,
    });
  } catch (error) {
    console.error("getQuestionsByIds error:", error);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      msg: "Failed to fetch questions",
    });
  }
};

// Get a single topic test question by ID
export const getTopicTestById = async (req, res) => {
  try {
    const question = await TopicTest.findById(req.params.id);
    if (!question) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        error: "Question not found",
      });
    }
    res.status(StatusCodes.OK).json({
      success: true,
      question,
    });
  } catch (err) {
    console.error("getTopicTestById error:", err);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      msg: "Failed to fetch question",
    });
  }
};

// Update a topic test question by ID
export const updateTopicTest = async (req, res) => {
  try {
    const options = (req.body.options || []).map((opt, idx) => ({
      label: LABELS[idx],
      text: opt.text,
    }));

    const question = await TopicTest.findByIdAndUpdate(
      req.params.id,
      { ...req.body, options },
      { new: true, runValidators: true }
    );

    if (!question) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        error: "Question not found",
      });
    }

    res.status(StatusCodes.OK).json({
      success: true,
      question,
      message: "Question updated successfully",
    });
  } catch (err) {
    console.error("updateTopicTest error:", err);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      msg: "Failed to update question",
    });
  }
};

// Delete a topic test question by ID
export const deleteTopicTest = async (req, res) => {
  try {
    const question = await TopicTest.findByIdAndDelete(req.params.id);
    if (!question) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        error: "Question not found",
      });
    }

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Question deleted successfully",
    });
  } catch (err) {
    console.error("deleteTopicTest error:", err);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      msg: "Failed to delete question",
    });
  }
};
