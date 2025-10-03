import { Link } from "react-router-dom";

const MainExamCard = () => {
  return (
    <Link to="#" className="main-card-links">
      <div className="img-text">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/1/1b/Seal_of_the_Reserve_Bank_of_India.svg"
          alt=""
          width={43}
        />
        <p>Full Length Test</p>
      </div>
      <div className="button-context">
        <p>Coming Soon</p>
        <p>Click Here </p>
      </div>
    </Link>
  );
};

export default MainExamCard;
