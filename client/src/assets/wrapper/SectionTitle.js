import styled from "styled-components";

const Wrapper = styled.section`
  .title-container {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 2rem;

    span {
      width: 9px;
      height: 36px;
      background-color: var(--primary-37);
      display: inline-block;
    }
    h1 {
      font-size: 25px;
      letter-spacing: 1px;
      text-transform: capitalize;
    }
  }
`;

export default Wrapper;
