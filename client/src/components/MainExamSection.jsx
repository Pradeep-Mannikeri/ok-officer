import Wrapper from "../assets/wrapper/MainExamSection";
import { TitleSection, MainExamCard } from "../components";
import { Link } from "react-router-dom";

const MainExamSection = () => {
  return (
    <Wrapper>
      <div className="button-and-title">
        <TitleSection titleText={"full length mock test series"} />
        <Link to="#" className="btn-block">
          more
        </Link>
      </div>
      <div className="main-exam-section">
        <div className="main-exam-container">
          <MainExamCard />
          <MainExamCard />
          <MainExamCard />
          <MainExamCard />
        </div>
      </div>
    </Wrapper>
  );
};

export default MainExamSection;
