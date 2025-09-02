import SectionalTest from "../models/SectionalTestModels.js";
import { StatusCodes } from "http-status-codes";
import { uploadBuffer } from "../utils/cloudinary.js";

const LABELS = ["A", "B", "C", "D", "E"];

// Create a new sectional test question
export const createSectionalTest = async (req, res) => {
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

    // Check question limit (30 questions per topic/mode combination)
    const existingCount = await SectionalTest.countDocuments({ topic, mode });
    if (existingCount >= 30) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        msg: `Maximum 30 questions allowed per topic/mode. Current count: ${existingCount}`,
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
            const result = await uploadBuffer(
              imageFile[0],
              "sectional-tests/questions"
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
              "sectional-tests/explanations"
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
      const question = await SectionalTest.create({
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
        message: "Sectional test question created successfully",
      });
    } else {
      // No images uploaded, create question without images
      const question = await SectionalTest.create({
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
        message: "Sectional test question created successfully",
      });
    }
  } catch (err) {
    console.error("createSectionalTest error:", err);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      msg: err.message || "Failed to create sectional test question",
    });
  }
};

// Get all sectional test questions (with optional filters)
export const getAllSectionalTests = async (req, res) => {
  try {
    const { category, topic } = req.query;
    const { id } = req.params; // Get topic from URL parameter
    const filter = {};

    // Use topic from URL parameter if available, otherwise from query
    const topicFilter = id && id !== "all" ? id : topic;

    if (category) filter.category = category;
    if (topicFilter) {
      // More flexible topic matching - match any part of the topic
      const topicWords = topicFilter.toLowerCase().split(/[\s&]+/);
      const regexPattern = topicWords.map((word) => `(?=.*${word})`).join("");
      filter.topic = { $regex: new RegExp(regexPattern, "i") };
    }

    const questions = await SectionalTest.find(filter).sort({ createdAt: -1 });
    console.log(
      `Found ${questions.length} sectional questions with filter:`,
      filter
    );

    // If no questions found with strict filter, try broader search
    if (questions.length === 0 && topicFilter) {
      console.log(
        "No sectional questions found with strict filter, trying broader search..."
      );
      const broadFilter = { ...filter };
      delete broadFilter.topic;
      const allQuestions = await SectionalTest.find(broadFilter);
      console.log("All available sectional topics:", [
        ...new Set(allQuestions.map((q) => q.topic)),
      ]);
      console.log("All available sectional categories:", [
        ...new Set(allQuestions.map((q) => q.category)),
      ]);
    }

    // Log first few questions for debugging
    if (questions.length > 0) {
      console.log(
        "Sample sectional questions:",
        questions.slice(0, 2).map((q) => ({
          category: q.category,
          topic: q.topic,
          mode: q.mode,
        }))
      );
    }

    res.status(StatusCodes.OK).json({
      success: true,
      total: questions.length,
      questions,
    });
  } catch (err) {
    console.error("getAllSectionalTests error:", err);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      msg: "Failed to fetch sectional test questions",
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
    const questions = await SectionalTest.find({ _id: { $in: ids } }).select(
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

// Get a single sectional test question by ID
export const getSectionalTestById = async (req, res) => {
  try {
    const question = await SectionalTest.findById(req.params.id);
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
    console.error("getSectionalTestById error:", err);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      msg: "Failed to fetch question",
    });
  }
};

// Update a sectional test question by ID
export const updateSectionalTest = async (req, res) => {
  try {
    const options = (req.body.options || []).map((opt, idx) => ({
      label: LABELS[idx],
      text: opt.text,
    }));

    const question = await SectionalTest.findByIdAndUpdate(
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
    console.error("updateSectionalTest error:", err);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      msg: "Failed to update question",
    });
  }
};

// Delete a sectional test question by ID
export const deleteSectionalTest = async (req, res) => {
  try {
    const question = await SectionalTest.findByIdAndDelete(req.params.id);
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
    console.error("deleteSectionalTest error:", err);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      msg: "Failed to delete question",
    });
  }
};
