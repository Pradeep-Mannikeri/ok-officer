import Wrapper from "../assets/wrapper/TitleSection";

const TitleSection = ({ titleText }) => {
  return (
    <Wrapper>
      <div className="topic-text-section">
        <div className="topic-test-heading">
          <div></div>
          <h1>{titleText}</h1>
        </div>
      </div>
    </Wrapper>
  );
};

export default TitleSection;
