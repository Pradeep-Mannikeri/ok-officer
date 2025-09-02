import styled from "styled-components";

const Wrapper = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 2rem;

  .button-list {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    button {
      margin: 10px 20px;
    }
  }
  .clear-btn {
    background: #2c3e50 !important;
  }

  .clear-btn:hover {
    color: #2c3e50;
  }

  .category-section {
    margin: 1.5rem 0;
    display: flex;
    flex-direction: column;
    label {
      font-size: 1.1rem;
      font-weight: 500;
    }
    input {
      width: 30%;
      padding: 0.5rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
      margin: 10px;
    }

    textarea {
      width: 100%;
      height: 150px;
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
      margin-top: 10px;
    }
  }

  select {
    width: 20%;
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 2px;
    font-size: 1rem;
    margin: 10px 12px;
    font-weight: 600;

    option {
      font-size: 1rem;
      padding: 0.5rem;
      font-weight: 600;
    }
  }

  .options-title {
    margin: 1rem 0 !important;
    margin-bottom: 0.5rem;
    color: #2c3e50;
  }

  .option-item {
    display: flex;
    align-items: center;
    margin-bottom: 0.5rem;

    input[type="text"] {
      width: 70%;
      padding: 0.5rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
      margin-right: 10px;
    }

    input[type="radio"] {
      margin-right: 10px;
    }
  }

  .explanation-section {
    margin: 2rem 0 !important;
    textarea {
      width: 100%;
      height: 100px;
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
    }
  }

  .image-option {
    font-size: 1.1rem;
    font-weight: 500 !important;
  }

  .file-input {
    margin: 1rem 0;
    input[type="file"] {
      display: none;
    }

    ::file-selector-button {
      border: none;
      padding: 10px 15px;
      font-size: 1rem;
      font-weight: 600;
      border-radius: 5px;
      background-color: gray;
      margin-right: 10px;
      color: white;
      box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;
      cursor: pointer;
    }

    label {
      display: inline-block;
      padding: 0.5rem 1rem;
      background-color: #3498db;
      color: white;
      border-radius: 4px;
      cursor: pointer;
      font-size: 1rem;
    }
    .image-preview {
      width: 50%;
      margin-top: 10px;
      img {
        max-width: 50%;
        height: auto;
        border-radius: 4px;
      }
    }
  }

  .btn {
    margin: 30px 0;
    width: 200px;
    text-transform: capitalize;
  }

  .image-condition-container {
    color: #d32f2f; /* Material red */
    font-size: 0.85rem;
    margin-bottom: 1rem;
  }
  .image-condition-list {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    margin: 0;
    padding-left: 1.2em;
    list-style-type: disc;
  }
  .image-condition-item {
    margin-bottom: 0.2em;
    line-height: 1.3;
  }
`;

export default Wrapper;
