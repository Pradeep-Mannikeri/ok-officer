import Wrapper from "../assets/wrapper/SectionalTestSectionCard";
import { Link } from "react-router-dom";

const SectionalTestSectionCard = ({
  questionNumbers,
  cardClass,
  paths,
  mainImg,
  headText,
}) => {
  return (
    <Wrapper className={`${cardClass} `}>
      <Link to={paths} className="card-link">
        <div className="image-section">
          <img src={mainImg} alt="" />
        </div>
        <div className="card-text-btn">
          <h2>{headText}</h2>
          <p>{questionNumbers}</p>
          <button className="btn-block">click me</button>
        </div>
      </Link>
    </Wrapper>
  );
};

export default SectionalTestSectionCard;
