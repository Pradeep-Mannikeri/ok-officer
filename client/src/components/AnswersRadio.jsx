import React from "react";

const AnswersRadio = ({ name, labelText, optionText, checked, onChange }) => {
  const handleCheckboxChange = () => {
    onChange(!checked); // Pass the toggled state to the parent
  };

  return (
    <div className="answer-section-with-form">
      <form className="chick-box-list">
        <div className="labels-section">
          <label htmlFor={`${name}-${labelText}`}>{labelText}</label>
        </div>
        <div className="input-section">
          <input
            type="checkbox"
            id={`${name}-${labelText}`}
            name={name}
            checked={checked}
            onChange={handleCheckboxChange}
          />
        </div>
        <div className="answers-list">
          <span>{optionText}</span>
        </div>
      </form>
    </div>
  );
};

export default AnswersRadio;
