import styled from "styled-components";

const Wrapper = styled.section`
  .login-container {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
  .logo {
    margin-bottom: 20px;
  }
  .form-box {
    margin: 25px;
    padding: 20px 40px;
    width: 25rem;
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

  .button-box-link {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .btn {
    margin: 10px 0;
  }

  .btn-red {
    margin: 10px 0;
  }

  .forgot-password {
    text-decoration: underline;
    color: var(--primary-37);
    cursor: pointer;
  }
  .set-hight {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100vh;
  }

  @media screen and (max-width: 768px) {
    .form-box h3 {
      margin: 10px 0;
    }
    .form-box {
      padding: 20px 40px;
      width: 25rem;
    }
  }

  @media screen and (max-width: 425px) {
    .form-box h3 {
      margin: 10px 0;
    }
    .form-box {
      padding: 20px 40px;
      width: 18rem;
    }
  }
`;

export default Wrapper;
