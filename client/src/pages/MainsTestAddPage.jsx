import React, { useRef, useState } from "react";
import Wrapper from "../assets/wrapper/QuizBuilder";
import { SectionTitle } from "../components";
import { useSubmit, Form } from "react-router-dom";
import { BsDot } from "react-icons/bs";
import { useLocation } from "react-router-dom";

const optionLabels = ["A", "B", "C", "D", "E"];

const MainsTestAddPage = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const type = params.get("type");
  const title =
    type === "mains" ? "Add Mains Questions" : "Add Prelims Questions";
  const getInitialState = () => ({
    question: "",
    options: optionLabels.map((label) => ({
      label,
      text: "",
    })),
    correctAnswer: "",
    explanation: "",
    image1: null,
    image2: null,
    image3: null,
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

    formData.append("question", question.question);
    formData.append("explanation", question.explanation);
    formData.append("correctAnswer", question.correctAnswer);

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

    submit(formData, {
      method: "POST",
      encType: "multipart/form-data",
    });
  };

  return (
    <div>
      <SectionTitle titleHere={title} />
      <Wrapper>
        <Form
          method="post"
          encType="multipart/form-data"
          ref={formRef}
          onSubmit={handleSubmit}
        >
          <div className="category-section">
            <label>
              Question Text:
              <textarea
                value={question.question}
                onChange={(e) => handleChange("question", e.target.value)}
                required
              />
            </label>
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

          <div className="category-section explanation-section">
            <label>
              Explanation:
              <textarea
                value={question.explanation}
                onChange={(e) => handleChange("explanation", e.target.value)}
                required
              />
            </label>
          </div>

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
            </ol>
          </div>

          <div>
            <h4 className="image-option">Upload Image-1 (Optional):</h4>
            <input
              className="file-input"
              type="file"
              name="image1"
              accept="image/*"
              onChange={uploadImage}
            />
          </div>
          <div>
            <h4 className="image-option">Upload Image-2 (Optional):</h4>
            <input
              className="file-input"
              type="file"
              name="image2"
              accept="image/*"
              onChange={uploadImage}
            />
          </div>
          <div>
            <h4 className="image-option">Upload Image-3 (Optional):</h4>
            <input
              className="file-input"
              type="file"
              name="image3"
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

export default MainsTestAddPage;
