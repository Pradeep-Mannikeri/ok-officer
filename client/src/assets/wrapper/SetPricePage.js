import styled from "styled-components";

const Wrapper = styled.section`
  .setPriceSection {
    width: 100%;
    letter-spacing: 1px;
    line-height: 20px;
  }
  .setPrice-container {
    max-width: 1200px;
    display: flex;
    align-items: start;
    justify-content: space-between;
  }
  .form-context {
    display: grid;
    max-width: 100vw;
    margin-bottom: 19px;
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
  .form-section {
    margin: 50px 0;
    padding: 20px;
  }
  .btn {
    margin: 0;
  }
  form {
    width: 300px;
  }
  .price-list {
    display: flex;
    max-width: 350px;
    padding: 20px 10px;
    align-items: center;
    justify-content: center;
    border: none;
    border-radius: 5px;
    background-color: rgb(244, 252, 255);
    box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;
  }
  .show-list {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    margin: 20px 10px;
    h3 {
      padding: 5px 0;
    }
    span {
      font-family: var(--roboto);
    }
  }
  .amount-list {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    p {
      padding: 5px;
    }
  }
`;

export default Wrapper;
