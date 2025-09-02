import Wrapper from "../assets/wrapper/TopicTestSectionCard";
import { Link } from "react-router-dom";

const TopicTestSectionCard = ({
  headText,
  paths,
  mainImg,
  topicTestNumber,
}) => {
  return (
    <Wrapper>
      <Link to={paths} className="card-link">
        <div className="image-section">
          <img src={mainImg} alt="" />
        </div>
        <div className="card-text-btn">
          <h2>{headText}</h2>
          <p>{topicTestNumber}</p>
          <button className="btn-block">click me</button>
        </div>
      </Link>
    </Wrapper>
  );
};

export default TopicTestSectionCard;
