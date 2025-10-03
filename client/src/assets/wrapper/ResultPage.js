import styled from "styled-components";

const Wrapper = styled.section`
  margin-bottom: 40px;
  .result-section {
    width: 100%;
  }
  .result-container {
    max-width: 1300px;
    margin: 0 auto;
    align-items: center;
    justify-content: center;
    padding: 10px 0;
    p {
      padding: 10px 0;
      letter-spacing: 1px;
      margin: 10px 0;
      font-size: 17px;
      margin-left: 15px;
    }

    .red {
      color: var(--primary-37);
    }
    .green {
      color: var(--green-500, #16a34a);
    }

    .rank-score-cut-btn {
      width: 100%;
    }
    .rank-score-cut-btn-container {
      width: 850px;
      height: auto;
      display: flex;
      align-items: center;
    }
    .ranks {
      width: 145px;
      height: 72px;
      display: flex;
      flex-direction: column;
      padding: 25px 30px;
      border: 1px solid black;
      margin: 10px;
      border-radius: 8px;
      span {
        text-align: center;
        letter-spacing: 1px;
        padding: 8px 0;
      }
    }
    .red-color-text {
      font-size: 25px;
      font-weight: 700;
      color: var(--primary-37);
    }
    .number-text {
      font-family: var(--roboto);
      font-size: 25px;
      font-weight: 900;
      letter-spacing: 1px;
    }
    .ranks-button {
      display: flex;
      flex-direction: column;
      align-content: center;
      justify-content: center;
      text-align: center;
      margin-left: 5px;
    }

    .btn {
      width: 145px;
      height: 45px;
      /* background-color: blue; */
    }
    .second-box {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      border: 1px solid black;
      width: 171px;
      height: 60px;
      padding: 10px;
      margin: 10px;
      border-radius: 8px;
    }
    .second-box2 {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      border: 1px solid black;
      width: 171px;
      height: 60px;
      padding: 10px;
      margin: 10px;
      border-radius: 8px;
    }
    .box-title {
      font-size: 19px;
      margin-bottom: 10px;
      font-weight: 600;
      letter-spacing: 1px;
    }
    .box-num {
      font-family: var(--roboto);
      font-size: 21px;
      letter-spacing: 1px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 10px;
      width: 171px;
    }
    th {
      border: 1px solid black;
      padding: 10px 39.3px;
      letter-spacing: 1px;
      font-size: 18px;
    }
    td {
      border: 1px solid black;
      padding: 10px;
      text-align: center;
      font-size: 18px;
      font-family: var(--roboto);
    }
  }

  @media screen and (max-width: 768px) {
    .result-container .rank-score-cut-btn-container {
      width: 681px;
      display: flex;
      flex-wrap: wrap;
      align-content: center;
      justify-content: center;
      align-items: center;
    }

    .topic-test-heading {
      margin-bottom: 0px;
    }

    .result-container .green {
      text-align: center;
    }
    .result-container .ranks {
      width: 69px;
      height: 38px;
      padding: 8px 14px;
    }
    .result-container .btn {
      width: 112px;
      height: 39px;
      font-size: 13px;
    }

    .red-color-text {
      font-size: 17px !important;
    }

    .number-text {
      font-size: 17px !important;
    }

    .result-container {
      max-width: 660px;
    }

    .result-container .ranks {
      width: 106px;
      height: 60px;
    }
    .result-container .second-box {
      width: 109px;
      height: 60px;
    }
    .result-container th {
      padding: 10px 30.3px;
    }
    .result-container p {
      font-size: 15px;
    }
    .result-container .box-title {
      font-size: 15px;
    }
    .result-container .box-num {
      font-size: 15px;
    }
    .second-box2 {
      width: 134px;
      height: 60px;
    }
    .result-container p {
      margin-top: 0px;
    }
  }

  @media screen and (max-width: 425px) {
    width: auto;
    .result-container {
      max-width: 351px;
    }

    .rank-score-cut-btn {
      flex-wrap: wrap;
    }
    .result-container .rank-score-cut-btn-container {
      width: 350px;
      align-items: center;
      justify-content: space-between;
    }
    .result-container .ranks {
      width: 106px;
      height: 60px;
    }
    .result-container .second-box2 {
      width: 110px;
      height: 60px;
    }
    .rank-score-cut-btn {
      margin: 30px 0;
    }
    .result-container p {
      font-size: 15px;
      line-height: 20px;
    }
  }
  @media screen and (max-width: 375px) {
    .result-container .rank-score-cut-btn-container {
      width: 320px;
      flex-wrap: wrap;
      justify-content: flex-start;
      align-items: center;
      justify-content: space-between;
    }
    .result-container {
      max-width: 325px;
    }
    .result-container p {
      font-size: 15px;
      line-height: 20px;
    }
    .result-container .rank-score-cut-btn-container {
    }
  }
`;

export default Wrapper;
