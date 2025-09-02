import styled from "styled-components";

const Wrapper = styled.section`
  .image-slider-section {
    width: 100%;
    margin: 20px 0;
  }
  .slider-container {
    max-width: var(--max-width);
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto;
  }

  @media screen and (max-width: 768px) {
    .image-slider-section {
      width: 100% !important;
    }
    .slider-container {
      max-width: 768px !important;
      margin: 0 auto !important;
    }
    .slider-container div:first-of-type {
      margin: 0 auto !important;
      width: 700px !important;
      height: 195px !important;
    }
    .rsis-container {
      width: 700px !important;
      height: 140px !important;
    }
    .rsis-image {
      width: 700px !important;
      height: 140px !important;
    }
    .slider-container button img {
      visibility: hidden;
    }
  }
  @media screen and (max-width: 425px) {
    .image-slider-section {
      width: 100% !important;
    }
    .slider-container {
      max-width: 425px !important;
      margin: 0 auto !important;
    }
    .slider-container div:first-child {
      max-width: 425px !important;
      margin: 0 auto !important;
      width: 350px !important;
      height: 97px !important;
    }
    .rsis-container {
      width: 350px !important;
      height: 97px !important;
    }
    .rsis-image {
      width: 350px !important;
      height: 97px !important;
    }
    .slider-container button img {
      visibility: hidden;
    }
  }
`;

export default Wrapper;
