import styled from "styled-components";

const Wrapper = styled.div`
  position: relative;
  .logout-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 0 0.5rem;
    text-transform: capitalize;
  }
  .img {
    width: 25px;
    height: 25px;
    border-radius: 50%;
  }
  .btn {
    width: 7.7em;
    height: 2.8em;
    font-size: 15px;
  }
  .dropdown {
    position: absolute;
    top: 50px;
    left: 25px;
    width: 71%;
    box-shadow: var(--shadow-2);
    text-align: center;
    visibility: hidden;
    border-radius: 0.25rem;
    background: var(--primary-37);
    font-size: 1.2rem;
  }
  .show-dropdown {
    visibility: visible;
  }
  .dropdown-btn {
    border-radius: 0.25rem;
    padding: 0.5rem;
    background: transparent;
    border-color: transparent;
    color: var(--white);
    letter-spacing: 1px;
    text-transform: capitalize;
    cursor: pointer;
    width: 100%;
    height: 100%;
    font-family: var(--poppins);
    font-size: 15px;
  }
`;

export default Wrapper;
