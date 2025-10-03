import styled from "styled-components";

const Wrapper = styled.section`
  .user-profile-section {
    width: 100%;
    background-color: var(--primary-95);
  }
  .user-profile {
    max-width: var(--max-width);
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    color: green;
  }
  .user-context {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 10px;
    p {
      margin: 0 5px;
      letter-spacing: 1px;
      font-weight: 400;
      font-family: var(--ubuntu);
      color: #000;
      text-transform: capitalize;
    }
    background-color: #f8fafc;
    padding: 10px;
    /* color: #000; */
    border-radius: 6px;
  }

  .user-context svg:nth-child(3) {
    color: green;
    font-weight: 800;
  }

  .image-slider-section {
    max-width: 100%;
  }
  .slider-container {
    max-width: var(--max-width);
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto;
  }

  @media screen and (max-width: 768px) {
    .user-context {
      font-size: 12px;
    }

    .user-profile {
      max-width: 768px;
      justify-content: center;
    }
  }

  @media screen and (max-width: 425px) {
    .user-context {
      font-size: 12px;
    }

    .user-profile {
      max-width: 425px;
      justify-content: center;
    }
  }
`;

export default Wrapper;
