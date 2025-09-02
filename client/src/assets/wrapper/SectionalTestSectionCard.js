import styled from "styled-components";

const Wrapper = styled.section`
  width: 200px;
  height: 337px;
  padding: 13px;
  border-radius: 10px;
  box-shadow: rgba(50, 50, 93, 0.25) 0px 6px 12px -2px,
    rgba(0, 0, 0, 0.3) 0px 3px 7px -3px;
  transition: 0.3s ease-in-out;

  &:hover {
    transform: scale(1.05);
  }

  img {
    width: 200px;
  }
  a .card-link {
    background-color: antiquewhite;
    width: 300px;
    height: 400px;
  }
  .image-section {
    margin-bottom: 20px;
  }

  h2 {
    font-size: 15px;
    letter-spacing: 1px;
    margin-bottom: 10px;
    line-height: 20px;
  }
  p {
    margin: 10px 0;
  }

  @media screen and (max-width: 768px) {
    width: 259px;
    height: 106px;
    border-radius: 12px;

    a {
      display: flex;
      align-items: flex-start;
      justify-content: flex-start;
    }
    .card-text-btn {
      margin-left: 15px;
    }

    img {
      width: 100px;
    }
    h2 {
      font-size: 15px;
    }
    p {
      font-size: 12px;
      margin: 0;
    }
    .btn-block {
      font-size: 12px;
      padding: 7px 12px;
    }
  }

  @media screen and (max-width: 425px) {
    width: 300px;
    height: 106px;
  }
`;

export default Wrapper;
