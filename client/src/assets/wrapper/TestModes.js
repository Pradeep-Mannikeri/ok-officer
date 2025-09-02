import styled from "styled-components";

const Wrapper = styled.section`
  .test-mode-section {
    width: 100%;
    height: 58vh;
    margin: 35px 0;
  }
  .test-mode-container {
    max-width: var(--max-width);
    margin: 0 auto;
  }
  .test-mode-box {
    width: 40vw;
    height: auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-direction: row;
    padding: 20px;
    margin: 20px 0;
    background-color: #fff;
    border: 1px solid #ccc;
    border-radius: 10px;
    box-shadow: rgba(50, 50, 93, 0.25) 0px 2px 5px -1px,
      rgba(0, 0, 0, 0.3) 0px 1px 3px -1px;
  }

  .test-box-context h1 {
    font-size: 22px;
    letter-spacing: 1px;
    margin-bottom: 10px;
    line-height: 22px;
    text-transform: capitalize;
  }

  .test-box-context p {
    font-size: 15px;
    letter-spacing: 1px;
    line-height: 20px;
  }

  .test-box-context p .easy-mode {
    color: #5b913b;
    font-weight: 600;
    text-transform: capitalize;
  }
  .test-box-context p .moderate-mode {
    color: #f6dc43;
    font-weight: 600;
    text-transform: capitalize;
  }
  .test-box-context p .hard-mode {
    color: #d84040;
    font-weight: 600;
    text-transform: capitalize;
  }

  .test-btn {
    padding: 12px 22px;
    margin: 10px;
    transition: 0.3s ease-in-out;
  }

  .modal-container {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
  }
  .modal-content {
    width: 450px;
    height: auto;
    background-color: #fff;
    border-radius: 10px;
    padding: 25px;
    box-shadow: rgba(0, 0, 0, 0.15) 0px 5px 15px;
  }
  .topic-and-close-btn {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .btn-close {
      background: none;
      border: none;
      svg {
        font-size: 25px;
        color: var(--primary-37);
        cursor: pointer;
      }
    }
    h3 {
      font-size: 25px;
      color: #000;
      font-weight: 600;
      line-height: 35px;
      letter-spacing: 1px;
      text-transform: capitalize;
    }
    margin-bottom: 20px;
  }

  .details-and-numbers {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 30px 0;
    p {
      font-size: 18px;
      color: #000;
      font-weight: 400;
      margin-bottom: 10px;
      padding: 5px 0;
    }
  }
  .detail-content {
    display: flex;
    align-items: flex-end;
    justify-content: flex-end;
    flex-direction: column;
  }
  .detail-content p {
    font-weight: 600;
  }
  .start-button-section {
    width: 100%;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 20px;
  }
  .btn {
    text-transform: uppercase;
  }
  .btn-disabled {
    border-radius: 5px;
  }

  .detail-content p:nth-child(3) {
    color: var(--primary-blue);
  }
  .detail-content p:nth-child(4) {
    color: green;
  }
  .detail-content p:nth-child(5) {
    color: var(--primary-37);
  }

  @media screen and (max-width: 768px) {
    .test-mode-section {
      width: 100%;
      height: auto;
    }
    .test-mode-container {
      max-width: 100vw;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: flex-start;
      margin: 0 auto;
    }
    .test-mode-box {
      width: 58vw;
      margin: 20px auto;
      align-items: center;
      justify-content: space-between;
      flex-direction: row;
      flex-wrap: wrap;
    }
    .test-btn {
      padding: 10px 20px;
      margin-top: 20px;
    }

    .test-box-context h1 {
      font-size: 18px;
      letter-spacing: 1px;
      margin-bottom: 10px;
      line-height: 22px;
    }
    .test-box-context p {
      font-size: 15px;
      letter-spacing: 1px;
      line-height: 20px;
    }
    .modal-content {
      width: 320px;
    }
    .topic-and-close-btn {
      .btn-close {
        background: none;
        border: none;
        svg {
          font-size: 22px;
        }
      }
      h3 {
        font-size: 18px;
      }
    }
    .modal-content p {
      font-size: 15px;
    }
  }
`;

export default Wrapper;
