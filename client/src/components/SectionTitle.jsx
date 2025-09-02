import React from "react";
import Wrapper from "../assets/wrapper/SectionTitle";

const SectionTitle = ({ titleHere }) => {
  return (
    <Wrapper>
      <div className="titleSection">
        <div className="title-container">
          <span></span>
          <h1>{titleHere}</h1>
        </div>
      </div>
    </Wrapper>
  );
};

export default SectionTitle;
