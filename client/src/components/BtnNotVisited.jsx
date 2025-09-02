import React from "react";

const BtnNotVisited = ({ numbers, onClick, className = "", active }) => {
  return (
    <button
      type="button"
      className={`exam-btn ${className} ${active ? "active" : ""}`} // Dynamically apply className
      onClick={onClick}
    >
      {numbers}
    </button>
  );
};

export default BtnNotVisited;
