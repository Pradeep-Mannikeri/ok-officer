import styled from "styled-components";

const Wrapper = styled.section`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  .button-container {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 80px 0;
  }
  .btn {
    margin: 10px 0;
  }
  .special-btn {
    margin: 0 80px !important;
    padding: 5px 10px;
    .text-span {
      padding: 20px 0;
    }

    svg {
      padding-right: 7px;
      font-size: 20px;
      font-weight: bold;
    }
  }
  .std {
    padding: 5px 15px;
  }
  .login-container {
    height: 500px;
  }
  @media screen and (max-width: 425px) {
    .form-box {
      width: 16rem;
    }
    .button-container {
      max-width: 300px;
    }
    .special-btn {
      padding: 5px 10px;
      margin: 0px 20px !important;
    }
  }
`;

export default Wrapper;
