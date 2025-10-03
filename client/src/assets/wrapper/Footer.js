import styled from "styled-components";

const Wrapper = styled.footer`
  .footer-section {
    width: 100%;
  }
  .footer-context {
    max-width: 1300px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    padding: 15px;
    margin: 0 auto;
  }

  .call-section {
    color: var(--primary-37);
    display: flex;
    font-size: 22px;
    letter-spacing: 1px;
    font-weight: 600;
    padding-bottom: 10px;
  }

  .call-section span {
    font-size: 18px;
    margin-left: 10px;
    font-weight: 500;
    color: var(--primary-37);
  }

  .social-media {
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
  }

  .social-media a {
    font-size: 20px;
    padding: 0 3px;
    color: var(--primary-37);
  }

  .social-icons:nth-child(1) {
    font-size: 23px;
  }
  .social-icons:nth-child(3) {
    font-size: 22px;
  }
  .social-icons:nth-child(4) {
    font-size: 22px;
  }

  @media screen and (max-width: 768px) {
    .footer-context {
      height: 60px;
      justify-content: center;
      flex-direction: column;
      padding: 15px;
    }
  }

  /* Footer Section Ends */

  @media screen and (max-width: 768px) {
    .logo {
      width: 180px;
    }
  }
`;

export default Wrapper;
