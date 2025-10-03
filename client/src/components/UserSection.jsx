import Wrapper from "../assets/wrapper/UserSection";
import { FaUserCircle } from "react-icons/fa";
import { MdVerifiedUser } from "react-icons/md";

const UserSection = ({ userName }) => {
  return (
    <Wrapper>
      <div className="user-profile-section">
        <div className="user-profile">
          <div className="user-context">
            <FaUserCircle />
            <p>{userName}</p>
            <MdVerifiedUser />
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

export default UserSection;
