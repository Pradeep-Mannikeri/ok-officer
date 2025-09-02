import { Link } from "react-router-dom";
import { BiSolidPhoneCall } from "react-icons/bi";
import { PiInstagramLogoFill } from "react-icons/pi";
import { FaFacebook } from "react-icons/fa6";
import { FaTelegram } from "react-icons/fa";
import { SiYoutubemusic } from "react-icons/si";
import Wrapper from "../assets/wrapper/Footer";

const Footer = () => {
  return (
    <Wrapper>
      <div className="footer-section">
        <footer className="footer-context">
          <div className="call-section">
            <BiSolidPhoneCall />
            <span>+91-8310643443</span>
          </div>
          <div className="social-media">
            <Link
              to="https://www.instagram.com/ok_officer/?igsh=a2k5MDc2dTU1dXll#"
              className="social-icons instagram"
            >
              <PiInstagramLogoFill />
            </Link>
            <Link
              to="https://www.facebook.com/people/OK-Officer/61572941964016/#"
              className="social-icons"
            >
              <FaFacebook />
            </Link>
            <Link
              to="https://t.me/okofficer999"
              className="social-icons linked-in"
            >
              <FaTelegram />
            </Link>
            <Link
              to="https://www.youtube.com/@okofficer"
              className="social-icons"
            >
              <SiYoutubemusic />
            </Link>
          </div>
        </footer>
      </div>
    </Wrapper>
  );
};

export default Footer;
