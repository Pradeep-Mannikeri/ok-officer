import styled from "styled-components";

const Wrapper = styled.div`
  /* Table Styles */
  .table-container {
    width: 100%;
    color: #000;
  }

  table,
  th,
  td {
    border-bottom: 1px solid #ddd;
    border-collapse: collapse;
    border-color: rgb(125, 125, 126);
    text-transform: capitalize;
    text-align: center;
  }

  th {
    background-color: var(--primary-37);
    padding: 10px 65px;
    text-align: center;
    letter-spacing: 1px;
    text-transform: capitalize;
    font-size: 17px;
    font-weight: 600;
    color: #fff;
  }
  td {
    padding: 5px 10px;
    letter-spacing: 1px;
  }
  tr,
  td {
    white-space: nowrap !important;
    overflow-x: hidden !important;
    text-overflow: ellipsis !important;
  }

  tr:hover {
    background-color: #d6eeee;
  }

  .ellipsis-cell {
    max-width: 300px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .button-section {
    display: flex;
    justify-content: center;
    align-items: center;
    button {
      padding: 5px 10px;
      font-size: 15px;
      margin: 0 10px;
      border: none;
      text-transform: capitalize;
      letter-spacing: 1px;
      border-radius: 5px;
      cursor: pointer;
      font-weight: 500;
    }
  }

  .button-section .viewBtn {
    padding: 5px 10px;
    font-size: 15px;
    margin: 0 10px;
    border: none;
    text-transform: capitalize;
    letter-spacing: 1px;
    border-radius: 5px;
    cursor: pointer;
    font-weight: 400;
  }

  .button-section a:nth-child(1) {
    background-color: #0096ff;
    color: #fff;
  }
  .button-section a:nth-child(2) {
    background-color: orange;
    color: #fff;
  }
  .button-section button:nth-child(3) {
    background-color: var(--primary-37);
    color: #fff;
  }
  .no-data-message {
    text-align: center;
    padding: 60px 20px;
    background-color: #f8f9fa;
    border-radius: 8px;
    border: 2px dashed #dee2e6;
    margin: 20px 0;
  }

  .no-data-message h3 {
    color: #6c757d;
    font-size: 24px;
    margin-bottom: 10px;
    font-weight: 600;
  }

  .no-data-message p {
    color: #868e96;
    font-size: 16px;
    margin: 0;
  }
`;

export default Wrapper;
