import styled from "styled-components";

const Wrapper = styled.section`
  .main-exam-section {
    width: 100%;
    margin: 64px 0;
    margin-top: 4px;
  }
  .main-exam-container {
    max-width: 1300px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .main-exam-container a {
    width: 248px;
    height: 115px;
    padding: 25px 26px;
    background-color: var(--primary-100);
    border: none;
    border-radius: 8px;
    box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;
    transition: 0.3s ease-in-out;
    text-align: left;
    cursor: pointer;
  }
  .img-text {
    display: flex;
    align-items: center;
    p {
      margin-left: 10px;
      font-size: 20px;
      font-weight: 800;
      letter-spacing: 1px;
      color: #1166dd;
    }
    margin-bottom: 19px;
  }

  .btn-block {
    padding: 10px 15px;
    font-size: 12px;
  }

  .button-context p:nth-child(1) {
    font-size: 16px;
    font-weight: 400;
    letter-spacing: 1px;
    color: rgb(71, 71, 71);
    margin-bottom: 5px;
    line-height: 20px;
  }
  .button-context p:nth-child(2) {
    color: var(--primary-37);
    letter-spacing: 1px;
    line-height: 25px;
  }

  .main-exam-container a:hover {
    transform: scale(1.06);
  }
  .button-and-title {
    max-width: 1300px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .btn-blue {
    position: absolute;
    top: 982px;
    right: 352px;
    font-size: 15px !important;
    padding: 5px 10px !important;
    background-color: rgb(0, 0, 0);
  }

  .btn-blue:hover {
    transform: none;
  }

  @media screen and (max-width: 768px) {
    .main-exam-container {
      max-width: 768px;
      margin: 0px auto;
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
    }
    .main-exam-container a {
      width: 259px;
      height: 106px;
      border-radius: 12px;
      text-align: left;
      padding: 25px 26px;
      margin: 20px;
      border: none;
      border-radius: 8px;
      box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;
      transition: 0.3s ease-in-out;
      color: rgb(71, 71, 71);
      cursor: pointer;
    }
    .button-and-title {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      a {
        margin-right: 50px;
      }
      .topic-test-heading {
        margin: 30px 0px 0px 34px;
      }
    }
    .btn-block {
      margin-top: 30px;
    }
  }
  @media screen and (max-width: 425px) {
    .main-exam-container a {
      width: 290px;
      height: auto;
      text-align: left;
      padding: 25px 26px;
      margin: 20px;
      border: none;
      border-radius: 8px;
      box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;
      transition: 0.3s ease-in-out;
      color: rgb(71, 71, 71);
      cursor: pointer;
    }
    .btn-block {
      margin-top: 30px;
    }
    .button-and-title a {
      margin-right: 29px;
      font-size: 12px;
    }
  }
`;

export default Wrapper;
