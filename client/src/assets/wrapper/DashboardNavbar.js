import styled from "styled-components";

const Wrapper = styled.section`
  nav {
    width: 100%;
    margin: 15px 0;
  }
  .nav-container {
    max-width: 1300px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .logo {
    width: 180px;
  }

  ul {
    display: flex;
    align-items: center;
    justify-content: center;
  }
  li {
    display: flex;
    margin-right: 10px;
    align-items: center;
    justify-content: center;
    width: 2.7em;
    height: 2.7em;
    background-color: var(--primary-37);
    border-radius: 25%;
    box-shadow: rgba(50, 50, 93, 0.25) 0px 6px 12px -2px,
      rgba(0, 0, 0, 0.3) 0px 3px 7px -3px;
    transition: all 0.3s ease-in-out;
  }
  li a {
    color: #fff;
    font-size: 1.4rem;
  }

  li:hover,
  li a:hover {
    transform: scale(1.05);
  }

  @media screen and (max-width: 768px) {
    .nav-container {
      max-width: 673px;
    }
  }
  @media screen and (max-width: 425px) {
    .nav-container {
      max-width: 395px;
    }
    .logo {
      width: 150px;
    }
  }
  @media screen and (max-width: 375px) {
    .nav-container {
      max-width: 350px;
    }
    .logo {
      width: 150px;
    }
  }
  @media screen and (max-width: 320px) {
    .nav-container {
      max-width: 300px;
    }
    .logo {
      width: 150px;
    }
  }
`;

export default Wrapper;
