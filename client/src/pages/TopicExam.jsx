import React, { useState, useRef } from "react";
import { SectionTitle } from "../components";
import Wrapper from "../assets/wrapper/QuizBuilder";
import { Form } from "react-router-dom";
import customFetch from "../utils/customFetch";
import { toast } from "react-toastify";
import { BsDot } from "react-icons/bs";

const optionLabels = ["A", "B", "C", "D", "E"];

export const topicAction = async ({ request }) => {
  const formData = await request.formData();

  try {
    await customFetch.post("/topic-test", formData);
    return toast.success("Topic test uploaded");
  } catch (error) {
    toast.error(error?.response?.data?.msg || "Error uploading topic test");
    return console.log("Error uploading topic test:", error);
  }
};

const TopicExam = () => {
  const getInitialState = () => ({
    category: "",
    topic: "",
    questionText_1: "",
    questionText_2: "",
    questionText_3: "",
    options: optionLabels.map((label) => ({
      label,
      text: "",
    })),
    correctAnswer: "",
    explanation1: "",
    explanation2: "",
    explanation3: "",
    explanation4: "",
    explanation5: "",
    explanation6: "",
    explanation7: "",
    explanation8: "",
    explanation9: "",
    explanation10: "",
    image1: null,
    image2: null,
    image3: null,
    image4: null,
    image5: null,
    image6: null,
    image7: null,
    image8: null,
    image9: null,
    image10: null,
    image11: null,
    image12: null,
    image13: null,
    mode: "",
  });

  const formRef = useRef(null);
  const [question, setQuestion] = useState(getInitialState());

  const clearForm = () => {
    setQuestion(getInitialState());
    formRef.current?.reset();
  };

  const handleChange = (field, value) => {
    setQuestion((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleOptionChange = (index, value) => {
    setQuestion((prev) => {
      const updated = [...prev.options];
      updated[index].text = value;
      return { ...prev, options: updated };
    });
  };

  const handleCorrectAnswerChange = (label) => {
    setQuestion((prev) => ({
      ...prev,
      correctAnswer: label,
    }));
  };

  const uploadImage = (e) => {
    const { name, files } = e.target;
    if (files.length > 0) {
      const file = files[0];
      const maxSize = 20 * 1024 * 1024; // 20MB in bytes

      if (file.size > maxSize) {
        toast.error(`File ${name} is too large. Maximum size is 20MB.`);
        e.target.value = ""; // Clear the input
        return;
      }

      if (!file.type.startsWith("image/")) {
        toast.error(
          `File ${name} is not an image. Please select an image file.`
        );
        e.target.value = ""; // Clear the input
        return;
      }

      setQuestion((prev) => ({
        ...prev,
        [name]: file, // only the first image for each input
      }));
    }
  };

  return (
    <div>
      <SectionTitle titleHere={"Topic Test Section"} />
      <Wrapper>
        <Form method="post" encType="multipart/form-data" ref={formRef}>
          <div className="image-condition-container">
            <ol className="image-condition-list">
              <span className="image-condition-item">
                <BsDot /> Only images allowed: PNG, JPG, JPEG
              </span>
              <span className="image-condition-item">
                <BsDot /> Dimensions: w 761 px × h 318 px
              </span>
              <span className="image-condition-item">
                <BsDot /> Max file size: 20MB per image
              </span>
              <span className="image-condition-item">
                <BsDot /> One image per field
              </span>
              <span className="image-condition-item">
                <BsDot /> Add all text in small letters
              </span>
            </ol>
          </div>
          <div className="category-section">
            <label>
              Category:
              <input
                type="text"
                name="category"
                value={question.category}
                onChange={(e) => handleChange("category", e.target.value)}
                required
              />
            </label>
          </div>

          <div className="category-section">
            <label>
              Topic:
              <input
                type="text"
                name="topic"
                value={question.topic}
                onChange={(e) => handleChange("topic", e.target.value)}
                required
              />
            </label>
          </div>

          <div className="category-section">
            <label>
              Mode:
              <select
                name="mode"
                value={question.mode}
                onChange={(e) => handleChange("mode", e.target.value)}
                required
              >
                <option value="">select mode</option>
                <option value="Easy">Easy</option>
                <option value="Moderate">Moderate</option>
                <option value="Hard">Hard</option>
              </select>
            </label>
          </div>

          {/* 1st Question Section */}
          <div className="category-section">
            <label>
              Question Text:
              <textarea
                name="questionText_1"
                value={question.questionText_1}
                onChange={(e) => handleChange("questionText_1", e.target.value)}
                required
              />
            </label>
          </div>

          <div>
            <h4 className="image-option">Question Image-1 (Optional):</h4>
            <input
              className="file-input"
              type="file"
              name="image1"
              accept="image/*"
              onChange={uploadImage}
            />
          </div>

          {/* 2nd Question Section */}
          <div className="category-section">
            <label>
              Question Text:
              <textarea
                name="questionText_2"
                value={question.questionText_2}
                onChange={(e) => handleChange("questionText_2", e.target.value)}
              />
            </label>
          </div>

          <div>
            <h4 className="image-option">Question Image-2 (Optional):</h4>
            <input
              className="file-input"
              type="file"
              name="image2"
              accept="image/*"
              onChange={uploadImage}
            />
          </div>

          {/* 3rd Question Section */}
          <div className="category-section">
            <label>
              Question Text:
              <textarea
                name="questionText_3"
                value={question.questionText_3}
                onChange={(e) => handleChange("questionText_3", e.target.value)}
              />
            </label>
          </div>

          <div>
            <h4 className="image-option">Question Image-3 (Optional):</h4>
            <input
              className="file-input"
              type="file"
              name="image3"
              accept="image/*"
              onChange={uploadImage}
            />
          </div>

          <div>
            <h3 className="options-title">Options:</h3>
            {question.options.map((opt, i) => (
              <div key={opt.label} className="option-item">
                <input
                  type="radio"
                  name="correctAnswer"
                  value={opt.label}
                  checked={question.correctAnswer === opt.label}
                  onChange={() => handleCorrectAnswerChange(opt.label)}
                  required
                />
                <span style={{ marginRight: 8 }}>{opt.label}.</span>
                <input
                  className="option-input"
                  type="text"
                  name={`options[${i}][label]`}
                  value={opt.label}
                  readOnly
                  style={{ display: "none" }}
                />
                <input
                  className="option-input"
                  type="text"
                  name={`options[${i}][text]`}
                  placeholder={`Option ${opt.label}`}
                  value={opt.text}
                  onChange={(e) => handleOptionChange(i, e.target.value)}
                  required
                />
              </div>
            ))}
          </div>

          {/* Explanation Test - 1 */}
          <div className="category-section explanation-section">
            <label>
              Explanation:
              <textarea
                name="explanation1"
                value={question.explanation1}
                onChange={(e) => handleChange("explanation1", e.target.value)}
              />
            </label>
          </div>

          <div>
            <h4 className="image-option">Explanation Image-1 (Optional):</h4>
            <input
              className="file-input"
              type="file"
              name="image4"
              accept="image/*"
              onChange={uploadImage}
            />
          </div>

          {/* Explanation Test - 2 */}

          <div className="category-section explanation-section">
            <label>
              Explanation:
              <textarea
                name="explanation2"
                value={question.explanation2}
                onChange={(e) => handleChange("explanation2", e.target.value)}
              />
            </label>
          </div>

          <div>
            <h4 className="image-option">Explanation Image-2 (Optional):</h4>
            <input
              className="file-input"
              type="file"
              name="image5"
              accept="image/*"
              onChange={uploadImage}
            />
          </div>

          {/* Explanation Test - 3 */}

          <div className="category-section explanation-section">
            <label>
              Explanation:
              <textarea
                name="explanation3"
                value={question.explanation3}
                onChange={(e) => handleChange("explanation3", e.target.value)}
              />
            </label>
          </div>

          <div>
            <h4 className="image-option">Explanation Image-3 (Optional):</h4>
            <input
              className="file-input"
              type="file"
              name="image6"
              accept="image/*"
              onChange={uploadImage}
            />
          </div>

          {/* Explanation Test - 4 */}
          <div className="category-section explanation-section">
            <label>
              Explanation:
              <textarea
                name="explanation4"
                value={question.explanation4}
                onChange={(e) => handleChange("explanation4", e.target.value)}
              />
            </label>
          </div>

          <div>
            <h4 className="image-option">Explanation Image-4 (Optional):</h4>
            <input
              className="file-input"
              type="file"
              name="image7"
              accept="image/*"
              onChange={uploadImage}
            />
          </div>

          {/* Explanation Test - 5 */}
          <div className="category-section explanation-section">
            <label>
              Explanation:
              <textarea
                name="explanation5"
                value={question.explanation5}
                onChange={(e) => handleChange("explanation5", e.target.value)}
              />
            </label>
          </div>

          <div>
            <h4 className="image-option">Explanation Image-5 (Optional):</h4>
            <input
              className="file-input"
              type="file"
              name="image8"
              accept="image/*"
              onChange={uploadImage}
            />
          </div>

          {/* Explanation Test - 6 */}
          <div className="category-section explanation-section">
            <label>
              Explanation:
              <textarea
                name="explanation6"
                value={question.explanation6}
                onChange={(e) => handleChange("explanation6", e.target.value)}
              />
            </label>
          </div>

          <div>
            <h4 className="image-option">Explanation Image-6 (Optional):</h4>
            <input
              className="file-input"
              type="file"
              name="image9"
              accept="image/*"
              onChange={uploadImage}
            />
          </div>

          {/* Explanation Test - 7 */}
          <div className="category-section explanation-section">
            <label>
              Explanation:
              <textarea
                name="explanation7"
                value={question.explanation7}
                onChange={(e) => handleChange("explanation7", e.target.value)}
              />
            </label>
          </div>

          <div>
            <h4 className="image-option">Explanation Image-7 (Optional):</h4>
            <input
              className="file-input"
              type="file"
              name="image10"
              accept="image/*"
              onChange={uploadImage}
            />
          </div>

          {/* Explanation Test - 8 */}
          <div className="category-section explanation-section">
            <label>
              Explanation:
              <textarea
                name="explanation8"
                value={question.explanation8}
                onChange={(e) => handleChange("explanation8", e.target.value)}
              />
            </label>
          </div>

          <div>
            <h4 className="image-option">Explanation Image-8 (Optional):</h4>
            <input
              className="file-input"
              type="file"
              name="image11"
              accept="image/*"
              onChange={uploadImage}
            />
          </div>

          {/* Explanation Test - 9 */}
          <div className="category-section explanation-section">
            <label>
              Explanation:
              <textarea
                name="explanation9"
                value={question.explanation9}
                onChange={(e) => handleChange("explanation9", e.target.value)}
              />
            </label>
          </div>

          <div>
            <h4 className="image-option">Explanation Image-9 (Optional):</h4>
            <input
              className="file-input"
              type="file"
              name="image12"
              accept="image/*"
              onChange={uploadImage}
            />
          </div>

          {/* Explanation Test - 10 */}
          <div className="category-section explanation-section">
            <label>
              Explanation:
              <textarea
                name="explanation10"
                value={question.explanation10}
                onChange={(e) => handleChange("explanation10", e.target.value)}
              />
            </label>
          </div>

          <div>
            <h4 className="image-option">Explanation Image-10 (Optional):</h4>
            <input
              className="file-input"
              type="file"
              name="image13"
              accept="image/*"
              onChange={uploadImage}
            />
          </div>

          <div className="button-list">
            <button
              className="btn"
              type="submit"
              style={{ marginTop: 20, padding: "8px 24px", fontSize: 16 }}
            >
              Submit
            </button>

            <button
              type="button"
              className="btn clear-btn"
              onClick={clearForm}
              style={{ marginTop: 20, padding: "8px 24px", fontSize: 16 }}
            >
              clear
            </button>
          </div>
        </Form>
      </Wrapper>
    </div>
  );
};

export default TopicExam;
