import styled from "styled-components";

const Wrapper = styled.section`
  .prelims-test-add {
    width: 100%;
    margin-top: 20px;
  }
  .prelims-button-box-section {
    width: 100%;
    margin-top: 20px;
  }
  .test-box {
    max-width: 1485px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-start;

    margin-bottom: 20px;
  }
  .add-pre-btn {
    width: 12.7em;
    span {
      margin-right: 8px;
    }
    svg {
      font-size: 20px;
      font-weight: 700;
    }
  }
  .full-test-box {
    background-color: #fff;
    width: 227px;
    height: 230px;
    text-align: center;
    padding: 20px;
    border-radius: 8px;
    box-shadow: rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px;
    margin: 20px;
  }
  .img-logo {
    background-size: cover;
    border-radius: 50%;
    background-color: azure;
    margin-bottom: 10px;
  }
  h3 {
    font-size: 23px;
    letter-spacing: 1px;
    margin-bottom: 5px;
  }
  p {
    font-size: 18px;
    letter-spacing: 1px;
    margin-bottom: 10px;
  }
  .buttons-block {
    display: flex;
  }
  .btn-to-exam {
    text-transform: capitalize !important;
  }
  .delete-btn {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    .btn-set-delete {
      text-align: center;
      background: none;
      border: none;
      background-color: #fff;
      border-radius: 5px;
      cursor: pointer;
      margin-top: 20px;
      transition: all 0.3s ease-in-out;
      svg {
        color: var(--primary-37);
        font-size: 20px !important;
      }
    }
  }

  .btn-set-delete:hover {
    transform: scale(1.05);
    font-size: 25px;
  }

  // ... existing code ...
  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: rgba(0, 0, 0, 0.55);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2000;
    animation: fadeIn 0.2s;
  }
  .modal-content {
    background: #fff;
    padding: 2.5em 2em 2em 2em;
    border-radius: 14px;
    min-width: 340px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);
    display: flex;
    flex-direction: column;
    align-items: stretch;
    position: relative;
    animation: popIn 0.2s;
  }
  .modal-content h2 {
    margin-bottom: 1.2em;
    font-size: 1.5em;
    color: #333;
    text-align: center;
    letter-spacing: 1px;
  }
  .modal-form-group {
    margin-bottom: 1.1em;
    display: flex;
    flex-direction: column;
    align-items: stretch;
  }
  .modal-form-group label {
    font-size: 1em;
    margin-bottom: 0.4em;
    color: #333;
    font-weight: 500;
  }
  .modal-form-group input {
    padding: 0.6em 1em;
    border: 1.5px solid #333;
    border-radius: 6px;
    font-size: 1em;
    outline: none;
    transition: border 0.2s;
    background: #f8fafd;
  }
  .modal-form-group input:focus {
    border: 1.5px solid var(--primary-60, #4f8cff);
    background: #fff;
  }
  .modal-btn-row {
    display: flex;
    justify-content: flex-end;
    gap: 1em;
    margin-top: 1.2em;
  }
  .modal-content .btn {
    min-width: 90px;
    font-size: 1em;
    padding: 0.6em 1.2em;
    border-radius: 6px;
    border: none;
    cursor: pointer;
    transition: background 0.18s, color 0.18s;
  }
  .modal-content .add-pre-btn {
    background: var(--primary-37);
    color: #fff;
    font-weight: 600;
  }
  .modal-content .add-pre-btn:hover {
    background: var(--primary-60);
    color: #333;
  }
  .modal-content .btn:not(.add-pre-btn) {
    background: #f2f2f2;
    color: #333;
  }
  .modal-content .btn:not(.add-pre-btn):hover {
    background: #e0e0e0;
  }
  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
  @keyframes popIn {
    from {
      transform: scale(0.95);
      opacity: 0;
    }
    to {
      transform: scale(1);
      opacity: 1;
    }
  }
`;

export default Wrapper;
