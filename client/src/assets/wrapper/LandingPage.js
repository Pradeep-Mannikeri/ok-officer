import styled from "styled-components";

const Wrapper = styled.section`
  .hero-section {
    width: 100%;
    margin: 15px 0;
  }
  .hero-container {
    max-width: 1300px;
    height: 78vh;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .navbar-hero {
    padding: 15px 0;
  }

  @media screen and (max-width: 768px) {
    .hero-container {
      flex-direction: column;
      height: 98vh;
      max-width: 673px;
      padding: 20px;
    }
  }

  .hero-image-section img {
    width: 750px;
    margin-top: 55px;
    margin-bottom: 10px;
  }
  .hero-text h2 {
    font-size: 54px;
    letter-spacing: 1px;
    font-weight: 700;
    padding: 5px;
    margin-top: 15px;
  }
  .hero-text h2 span {
    color: var(--primary-37);
  }
  .hero-text p {
    width: 606px;
    padding: 5px;
    font-size: 13px;
    line-height: 22px;
    letter-spacing: 1px;
  }

  .form-box {
    padding: 25px;
    width: 22rem;
    background-color: aqua;
    border-radius: 5px;
    box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
    background-color: var(--primary-100);
  }
  .form-box h3 {
    font-size: 1.3rem;
    font-weight: 700;
    letter-spacing: 0.8px;
    padding: 20px 0;
    color: var(--primary-37);
    margin: 10px 0;
  }

  .form-context {
    display: grid;
    max-width: 100vw;
    margin-bottom: 19px;
  }

  .text-context p {
    line-height: 1.375rem;
  }

  .form-label {
    padding-bottom: 10px;
    text-transform: capitalize;
  }
  .form-input {
    padding: 8px 10px;
    border-radius: 5px;
    border: 1px solid var(--small-text-color);
    font-size: 17px;
    letter-spacing: 1px;
    font-family: var(--roboto);
  }

  @media screen and (max-width: 768px) {
    .nav-container {
      max-width: 673px;
    }
    .hero-image-section img {
      display: none;
    }
    .hero-text {
      text-align: center;
    }
  }
  @media screen and (max-width: 425px) {
    .nav-container {
      max-width: 395px;
    }
    .logo {
      width: 150px;
    }
    .hero-section {
      max-width: 425px;
    }
    .hero-image-section img {
      display: none;
    }
    .hero-text {
      text-align: center;
    }
    .hero-text h2 {
      font-size: 31px;
      letter-spacing: 1px;
      font-weight: 700;
      padding: 5px;
      margin-top: 15px;
    }
    .hero-text p {
      width: 379px;
      padding: 5px;
      font-size: 13px;
      line-height: 22px;
      letter-spacing: 1px;
    }
    .form-box {
      width: 19rem;
    }
  }
  @media screen and (max-width: 375px) {
    .nav-container {
      max-width: 350px;
    }
    .logo {
      width: 150px;
    }
    .hero-text p {
      width: 374px;
      font-size: 12px;
    }
    .hero-text h2 {
      font-size: 29px;
    }
    .form-box {
      width: 16rem;
    }
  }
  @media screen and (max-width: 320px) {
    .nav-container {
      max-width: 300px;
    }
    .logo {
      width: 150px;
    }
    .hero-text p {
      width: 320px;
      font-size: 13px;
    }
    .hero-text h2 {
      font-size: 26px;
    }
  }
`;

export default Wrapper;
