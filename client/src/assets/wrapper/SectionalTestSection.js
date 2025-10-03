import styled from "styled-components";

const Wrapper = styled.div`
  max-width: 1300px;
  margin: 0 auto;
  .card-section {
    width: 100%;
    margin: 30px 0px;
  }
  .card-container {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
  }

  .cardOne {
    background-color: #fcb4b5 !important;
  }

  @media screen and (max-width: 768px) {
    max-width: 768px;
    .card-container {
      justify-content: space-around;
      gap: 20px;
    }
  }
`;

export default Wrapper;
