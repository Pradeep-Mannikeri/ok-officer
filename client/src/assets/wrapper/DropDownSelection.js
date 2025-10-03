import styled from "styled-components";

const Wrapper = styled.section`
  .test-section {
    width: 100%;
    height: 65vh;
  }
  .test-container {
    width: 100%;
    max-width: 1280px;
    display: flex;
    margin: 0 auto;
    flex-direction: column;
    align-items: flex-start;
  }
  .test-form {
    max-width: 1300px !important;
    align-items: center;
    justify-content: space-between;
    margin: 0px auto;
    margin: 5px 0;
    display: flex;
    flex-wrap: wrap;
  }
  .test-context {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    margin: 15px 0;
  }
  .test-contexts {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    margin: 15px 31px 15px 0px;
  }
  label {
    padding-bottom: 15px;
    font-size: 20px;
    font-weight: 600;
    text-transform: capitalize;
  }
  option {
    border-radius: 0px;
    text-transform: capitalize;
  }
  select {
    /* styling */
    width: 363px;
    height: auto;
    background-color: white;
    border: thin solid #ccc;
    border-radius: 5px;
    display: flex;
    align-items: center;
    font: inherit;
    line-height: 1.5em;
    padding: 0.5em 3.5em 0.5em 1em;

    /* reset */

    margin: 0;
    -webkit-box-sizing: border-box;
    -moz-box-sizing: border-box;
    box-sizing: border-box;
    -webkit-appearance: none;
    -moz-appearance: none;
  }

  select.minimal {
    background-image: linear-gradient(45deg, transparent 50%, gray 50%),
      linear-gradient(135deg, gray 50%, transparent 50%),
      linear-gradient(to right, #ccc, #ccc);
    background-position: calc(100% - 20px) calc(1em + 2px),
      calc(100% - 15px) calc(1em + 2px), calc(100% - 2.5em) 0.5em;
    background-size: 5px 5px, 5px 5px, 1px 1.5em;
    background-repeat: no-repeat;
  }

  select.minimal:focus {
    background-image: linear-gradient(45deg, green 50%, transparent 50%),
      linear-gradient(135deg, transparent 50%, green 50%),
      linear-gradient(to right, #ccc, #ccc);
    background-position: calc(100% - 15px) 1em, calc(100% - 20px) 1em,
      calc(100% - 2.5em) 0.5em;
    background-size: 5px 5px, 5px 5px, 1px 1.5em;
    background-repeat: no-repeat;
    border-color: green;
    outline: 0;
  }

  @media screen and (max-width: 768px) {
    .test-section {
      height: 67vh;
    }

    .test-form {
      justify-content: center;
      align-items: center;
    }
    .test-container {
      max-width: 91vw;
    }
    .test-form {
      max-width: 80vw;
    }
  }
  @media screen and (max-width: 425px) {
    .test-form {
      justify-content: center;
      align-items: center;
    }
    select {
      width: 300px;
    }
  }
`;

export default Wrapper;
