import Wrapper from "../assets/wrapper/SectionalTestSection";
import TitleSection from "./TitleSection";
import SectionalTestSectionCard from "./SectionalTestSectionCard";
import quantitative from "../assets/images/Test-Images/1.png";
import Reasoning from "../assets/images/Test-Images/2.png";
import English from "../assets/images/Test-Images/3.png";
import Computer from "../assets/images/Test-Images/4.png";

const SectionalTestSection = () => {
  return (
    <Wrapper>
      <TitleSection titleText="Sectional Test Series" />
      <div className="card-section">
        <div className="card-container">
          <SectionalTestSectionCard
            headText={"Quantitative Aptitude"}
            paths={"sectional-quantitative-selection"}
            mainImg={quantitative}
            cardClass={"cardOne"}
            questionNumbers={"30+ Questions Per Test"}
          />

          <SectionalTestSectionCard
            headText={"Reasoning Ability"}
            paths={"sectional-reasoning-ability"}
            mainImg={Reasoning}
            cardClass={"cardTwo"}
            questionNumbers={"30+ Questions Per Test"}
          />

          <SectionalTestSectionCard
            headText={"English Test Series"}
            paths={"sectional-english"}
            mainImg={English}
            cardClass={"cardThree"}
            questionNumbers={"30+ Questions Per Test"}
          />

          <SectionalTestSectionCard
            headText={"Computer Awareness"}
            paths={"sectional-computer-awareness"}
            mainImg={Computer}
            cardClass={"cardFore"}
            questionNumbers={"30+ Questions Per Test"}
          />
        </div>
      </div>
    </Wrapper>
  );
};

export default SectionalTestSection;
