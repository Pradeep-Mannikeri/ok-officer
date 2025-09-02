import styled from "styled-components";

const Wrapper = styled.div`
  max-width: 1300px;
  margin: 60px auto;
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

  @media screen and (max-width: 768px) {
    max-width: 768px;
    .card-container {
      justify-content: space-around;
      gap: 20px;
    }
  }
`;

export default Wrapper;
