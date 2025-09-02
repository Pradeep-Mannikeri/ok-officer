import styled from "styled-components";

const Wrapper = styled.div`
  width: 100%;
  max-width: 30%;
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

  .btn {
    text-transform: capitalize;
    margin: 30px 0;
  }
`;

export default Wrapper;
