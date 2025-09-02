import React, { useState, useRef } from "react";
import { SectionTitle } from "../components";
import Wrapper from "../assets/wrapper/QuizBuilder";
import { Form, useSubmit } from "react-router-dom";
import customFetch from "../utils/customFetch";
import { toast } from "react-toastify";
import { BsDot } from "react-icons/bs";

const optionLabels = ["A", "B", "C", "D", "E"];

export const sectionalAction = async ({ request }) => {
  const formData = await request.formData();

  try {
    await customFetch.post("/sectional-test", formData);
    return toast.success("Sectional test uploaded");
  } catch (error) {
    return console.log("Error uploading topic test:", error);
  }
};

const SectionalExam = () => {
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

  const submit = useSubmit();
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

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();

    formData.append("category", question.category);
    formData.append("topic", question.topic);
    formData.append("questionText_1", question.questionText_1);
    formData.append("questionText_2", question.questionText_2);
    formData.append("questionText_3", question.questionText_3);
    formData.append("explanation1", question.explanation1);
    formData.append("explanation2", question.explanation2);
    formData.append("explanation3", question.explanation3);
    formData.append("explanation4", question.explanation4);
    formData.append("explanation5", question.explanation5);
    formData.append("explanation6", question.explanation6);
    formData.append("explanation7", question.explanation7);
    formData.append("explanation8", question.explanation8);
    formData.append("explanation9", question.explanation9);
    formData.append("explanation10", question.explanation10);
    formData.append("correctAnswer", question.correctAnswer);
    formData.append("mode", question.mode);

    question.options.forEach((opt, i) => {
      formData.append(`options[${i}][label]`, opt.label);
      formData.append(`options[${i}][text]`, opt.text);
    });

    if (question.image1) {
      formData.append("image1", question.image1);
    }
    if (question.image2) {
      formData.append("image2", question.image2);
    }
    if (question.image3) {
      formData.append("image3", question.image3);
    }
    if (question.image4) {
      formData.append("image4", question.image4);
    }

    if (question.image5) {
      formData.append("image5", question.image5);
    }
    if (question.image6) {
      formData.append("image6", question.image6);
    }
    if (question.image7) {
      formData.append("image7", question.image7);
    }
    if (question.image8) {
      formData.append("image8", question.image8);
    }
    if (question.image9) {
      formData.append("image9", question.image9);
    }
    if (question.image10) {
      formData.append("image10", question.image10);
    }
    if (question.image11) {
      formData.append("image11", question.image11);
    }
    if (question.image12) {
      formData.append("image12", question.image12);
    }
    if (question.image13) {
      formData.append("image13", question.image13);
    }

    submit(formData, {
      method: "POST",
      encType: "multipart/form-data",
    });
  };

  return (
    <div>
      <SectionTitle titleHere={"Sectional Test Section"} />
      <Wrapper>
        <Form
          method="post"
          encType="multipart/form-data"
          ref={formRef}
          onSubmit={handleSubmit}
        >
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
                  name="correct"
                  checked={question.correctAnswer === opt.label}
                  onChange={() => handleCorrectAnswerChange(opt.label)}
                  required
                />
                <span style={{ marginRight: 8 }}>{opt.label}.</span>
                <input
                  className="option-input"
                  type="text"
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
export default SectionalExam;
