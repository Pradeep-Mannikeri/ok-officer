import styled from "styled-components";

const Wrapper = styled.section`
  margin-top: 50px;
  .topic-text-section {
    width: 100%;
  }
  .topic-test-heading {
    max-width: 1300px;
    display: flex;
    align-items: center;
    margin: 30px auto;
  }
  .topic-test-heading div {
    width: 9px;
    height: 35px;
    background-color: var(--primary-37);
    margin-right: 20px;
  }

  .topic-test-heading h1 {
    font-size: 30px;
    letter-spacing: 1px;
    text-transform: capitalize;
  }

  @media screen and (max-width: 768px) {
    .topic-test-heading {
      margin-top: 15px;
      margin-left: 34px;
    }
    .topic-test-heading div {
      width: 7px;
      margin-right: 15px;
    }
    .topic-test-heading h1 {
      font-size: 25px;
      line-height: 35px;
    }
    .topic-test-heading {
      max-width: 768px;
    }
  }
  @media screen and (max-width: 425px) {
    .topic-text-section {
      margin-top: 32px;
    }

    .topic-test-heading {
      max-width: 100px;
    }
    .topic-test-heading {
      margin-top: 15px;
      margin-left: 25px;
    }
    .topic-test-heading div {
      width: 7px;
      margin-right: 15px;
    }
    .topic-test-heading h1 {
      font-size: 19px;
      line-height: 28px;
    }
    .topic-test-heading {
      max-width: 280px;
    }
  }
`;

export default Wrapper;
