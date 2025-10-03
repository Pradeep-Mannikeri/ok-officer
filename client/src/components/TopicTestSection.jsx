import { TopicTestSectionCard, TitleSection } from "../components";
import Wrapper from "../assets/wrapper/TopicTestSection";
import quantitative from "../assets/images/Test-Images/1.png";
import Reasoning from "../assets/images/Test-Images/2.png";
import English from "../assets/images/Test-Images/3.png";
import Computer from "../assets/images/Test-Images/4.png";

const TopicTestSection = () => {
  return (
    <Wrapper>
      <TitleSection titleText="Topic Test Series" />
      <div className="card-section">
        <div className="card-container">
          <TopicTestSectionCard
            headText={"Quantitative Aptitude"}
            paths={"quantitative-selection"}
            mainImg={quantitative}
            topicTestNumber={"10+ Questions Per Test "}
          />

          <TopicTestSectionCard
            headText={"Reasoning Ability"}
            paths={"reasoning-ability"}
            mainImg={Reasoning}
            topicTestNumber={"10+ Questions Per Test "}
          />

          <TopicTestSectionCard
            headText={"English Test Series"}
            paths={"english"}
            mainImg={English}
            topicTestNumber={"10+ Questions Per Test "}
          />

          <TopicTestSectionCard
            headText={"Computer Awareness"}
            paths={"computer-awareness"}
            mainImg={Computer}
            topicTestNumber={"10+ Questions Per Test "}
          />
        </div>
      </div>
    </Wrapper>
  );
};

export default TopicTestSection;
