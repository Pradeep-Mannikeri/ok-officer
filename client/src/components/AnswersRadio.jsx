import React from "react";
import { MathRenderer } from "./index";

const AnswersRadio = ({ name, labelText, optionText, checked, onChange }) => {
  const handleCheckboxChange = () => {
    onChange(!checked); // Pass the toggled state to the parent
  };

  return (
    <div className="answer-section-with-form" style={{ marginBottom: "8px" }}>
      <form
        className="chick-box-list"
        style={{ display: "flex", alignItems: "center", gap: "8px", margin: 0 }}
      >
        <div className="labels-section">
          <label htmlFor={`${name}-${labelText}`} style={{ margin: 0 }}>
            {labelText}
          </label>
        </div>
        <div className="input-section">
          <input
            type="checkbox"
            id={`${name}-${labelText}`}
            name={name}
            checked={checked}
            onChange={handleCheckboxChange}
            style={{ margin: 0 }}
          />
        </div>
        <div className="answers-list" style={{ margin: 0 }}>
          <MathRenderer className="all-span">{optionText}</MathRenderer>
        </div>
      </form>
    </div>
  );
};

export default AnswersRadio;
