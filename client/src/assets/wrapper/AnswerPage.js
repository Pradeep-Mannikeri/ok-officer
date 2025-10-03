import styled from "styled-components";

const Wrapper = styled.section`
  position: relative;
  overflow-x: hidden;
  overflow-y: hidden;
  /* Stage 1 */
  .title-with-timer {
    width: 100;
    background-color: #205781;
    padding: 15px;
  }
  .title-container {
    max-width: 1400px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .title-container h2 {
    color: #fff;
    letter-spacing: 1px;
    font-weight: 500;
    text-transform: capitalize;
  }
  .full-test-timer {
    background-color: #fff;
    width: 255px;
    height: 15px;
    border-radius: 5px;
    padding: 10px;
    letter-spacing: 1px;
  }
  .full-test-timer span:nth-child(1) {
    margin: 5px;
  }
  .full-test-timer span:nth-child(3) {
    margin: 5px;
  }

  /* Stage 2 */
  .question-numbers {
    width: 100%;
    background-color: #dbdbdb;
  }
  .question-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-width: 1200px;
    margin: 0 auto;
    letter-spacing: 1px;
    padding: 10px;
  }

  .q-number {
    font-size: 18px;
    font-weight: 600;
  }
  .q-number span:nth-child(1) {
    font-weight: 700;
    font-size: 18px;
    margin-right: 5px;
  }

  .q-timer-marks {
    display: flex;
    align-items: center;
    text-align: center;
    justify-content: space-around;
  }

  .q-timer {
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 20px;
    width: 187px;
    height: 30px;
  }
  .q-timer {
    background-color: #fff;
    border-radius: 5px;
    letter-spacing: 1px;
  }

  .q-timer span:nth-child(1) {
    margin-right: 5px;
  }
  .q-timer span:nth-child(3) {
    margin-left: 5px;
  }

  .q-marks span:nth-child(1) {
    font-size: 18px;
    font-weight: 700;
    margin-right: 5px;
  }
  .q-marks span:nth-child(3) {
    margin: 0 5px;
  }

  .q-marks span:nth-child(2) {
    color: green;
    font-weight: 600;
  }
  .q-marks span:nth-child(4) {
    color: red;
    font-weight: 600;
  }

  /* Stage 3 */
  .question-and-answer {
    width: 100%;
    height: 76.5vh;
  }
  .que-ans-container {
    width: 100%;
    height: 77.1vh;
    display: grid;
    grid-template-columns: 1fr 1fr;
    max-width: 1780px;
    align-items: baseline;
    margin: 0 auto;
    justify-content: space-evenly;
    padding: 15px;
  }
  .question-section {
    padding: 15px;
    h2 {
      font-size: 18px;
      margin-bottom: 20px;
      letter-spacing: 1px;
      line-height: 20px;
    }
    overflow-y: auto;
    overflow-x: hidden;
    scroll-behavior: smooth;
    height: 71vh;
    scrollbar-width: thin;
    scrollbar-color: #4f959d transparent;
  }
  .question-section::-webkit-scrollbar {
    width: 6px;
  }
  .question-section::-webkit-scrollbar-track {
    background: transparent;
  }
  .question-section::-webkit-scrollbar-thumb {
    background: #4f959d;
    border-radius: 3px;
  }

  .explanation-container {
    padding-top: 32px;
  }
  .explain-text h3 {
    padding-bottom: 10px;
  }
  .explanation-container p {
    padding: 25px 0;
  }
  .answer-section {
    padding: 15px;
    overflow: scroll;
    overflow-x: hidden;
    height: 71vh;
    scroll-behavior: smooth;
    scrollbar-width: thin;
    scrollbar-color: rgb(79, 149, 157) transparent;
    h2 {
      font-size: 18px;
      margin-bottom: 20px;
      letter-spacing: 1px;
      line-height: 20px;
    }
  }
  .question-section p {
    letter-spacing: 1px;
    margin: 5px;
    padding: 10px;
    line-height: 23px;
  }

  .question-section img {
    width: 100%;
    max-width: 761px;
    height: auto;
    margin: 15px 0;
    padding: 15px;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }

  .answer-section-with-form {
    display: flex;
    flex-direction: column;
    margin: 15px;
  }

  .chick-box-list {
    display: flex;
  }

  .labels-section {
    display: flex;
    flex-direction: column;
    label {
      padding: 10px;
    }
  }
  .input-section {
    display: flex;
    flex-direction: column;
    input {
      margin: 8.1px;
    }
  }
  .answers-list {
    display: flex;
    flex-direction: column;

    span {
      margin: 0;
      padding: 0px;
      width: 0;
      height: 0;
    }
  }

  .all-span {
    margin: 0;
    padding: 0;
  }

  /* Stage 4 */
  .next-prev-buttons-section {
    width: 100%;
    background-color: #205781;
    padding: 15px 0;
  }
  .next-prev-buttons-container {
    max-width: 1200px;
    display: flex;
    align-items: center;
    justify-content: space-around;
    margin: 0 auto;
    gap: 15px;
  }
  .button {
    background-color: #fff;
    color: #205781;
    padding: 12px 20px;
    border: none;
    border-radius: 8px;
    font-size: 16px;
    font-weight: 600;
    min-height: 48px;
    flex: 1;
    max-width: 200px;
    cursor: pointer;
    transition: all 0.3s ease;
    text-transform: capitalize;
  }
  .button:hover:not(:disabled) {
    background-color: #f0f8ff;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
  .button:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  /* Stage 5 */
  .menu-section {
    width: 20%;
    height: 100vh;
    background-color: #98d2c0;
    position: absolute;
    top: 0;
    right: 0;
    z-index: 999;
  }
  .menu-moment-btn {
    position: absolute;
    top: 25%;
    left: -6%;
    width: 30px;
    height: 58px;
    font-size: 20px;
    color: #000;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #98d2c0;
    border: none;
    border-radius: 5px 0 0 5px;
  }
  .menu-section-close {
    width: 20%;
    height: 100vh;
    background-color: #98d2c0;
    position: absolute;
    top: 0;
    right: -385px;
    z-index: 999;
  }
  .user-img {
    width: 28px;
    height: 28px;
    background-color: #fff;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 15px;
    svg {
      font-size: 24px;
    }
  }
  .user-name-section {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 10px;
    background-color: #4f959d;
  }
  .user-name {
    font-size: 16px;
    color: #fff;
    font-weight: 500;
    letter-spacing: 1px;
  }
  .button-types {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    align-items: center;
    padding: 15px 0;
    justify-items: center;
    text-transform: capitalize;
    background-color: #fff;
  }
  .button-answered1,
  .button-answered2,
  .button-answered3,
  .button-answered4 {
    padding: 5px;
    font-size: 15px;
  }

  .btn-style {
    padding: 8px 13px;
    margin-right: 5px;
    margin-bottom: 10px;
    font-size: 15px;
    font-weight: 700;
    border: none;
    box-shadow: rgba(0, 0, 0, 0.25) 0px 0.0625em 0.0625em,
      rgba(0, 0, 0, 0.25) 0px 0.125em 0.5em,
      rgba(255, 255, 255, 0.1) 0px 0px 0px 1px inset;
  }

  .button-answered1 .btn-style {
    border-radius: 20px 20px 0 0;
    background-color: green;
    color: #fff;
  }

  .button-answered2 .btn-style {
    border-radius: 0 0 20px 20px;
    background-color: var(--primary-37);
    color: #fff;
  }

  .button-answered3 .btn-style {
    border-radius: 5px;
    background-color: #fff;
    border: 1px solid #7a7d7b;
    color: #000;
  }

  .button-answered4 .btn-style {
    border-radius: 20px;
    background-color: #69247c;
    color: #fff;
  }
  /* Button Types Section */
  .button-type-section {
    width: 100%;
    background-color: #fff;
  }
  .button-type-context {
    max-width: 100vw;
    margin: 0 30px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 1fr;
    text-align: center;
  }

  .btns {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    margin: 10px;
  }

  .btns span {
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .color-btn-type-one {
    width: 35px;
    height: 35px;
    text-align: center;
    font-size: 15px;
    font-weight: 700;
    color: #fff;
    background-color: #5d8736;
    border-radius: 25px 25px 0px 0px;
    text-align: center;
    margin: 10px;
    box-shadow: rgba(0, 0, 0, 0.25) 0px 0.0625em 0.0625em,
      rgba(0, 0, 0, 0.25) 0px 0.125em 0.5em,
      rgba(255, 255, 255, 0.1) 0px 0px 0px 1px inset;

    border: none;
  }
  .color-btn-type-two {
    width: 35px !important;
    height: 35px !important;
    font-size: 15px !important;
    font-weight: 700 !important;
    color: #fff !important;
    background-color: var(--primary-37) !important;
    border-radius: 0px 0px 25px 25px !important;
    text-align: center !important;
    margin: 10px !important;
    box-shadow: rgba(0, 0, 0, 0.25) 0px 0.0625em 0.0625em,
      rgba(0, 0, 0, 0.25) 0px 0.125em 0.5em,
      rgba(255, 255, 255, 0.1) 0px 0px 0px 1px inset !important;
    border: none !important;
  }
  .color-btn-type-three {
    width: 35px;
    height: 35px;
    font-size: 15px;
    font-weight: 700;
    color: #000;
    background-color: #ffffff;
    border-radius: 5px;
    text-align: center;
    margin: 10px;
    box-shadow: rgba(0, 0, 0, 0.25) 0px 0.0625em 0.0625em,
      rgba(0, 0, 0, 0.25) 0px 0.125em 0.5em,
      rgba(255, 255, 255, 0.1) 0px 0px 0px 1px inset;

    border: none;
  }

  .color-btn-type-four {
    width: 35px;
    height: 35px;
    font-size: 15px;
    font-weight: 700;
    padding: 0 3px;
    color: #fff;
    background-color: #69247c;
    border-radius: 25px;
    text-align: center;
    margin: 10px;
    box-shadow: rgba(0, 0, 0, 0.25) 0px 0.0625em 0.0625em,
      rgba(0, 0, 0, 0.25) 0px 0.125em 0.5em,
      rgba(255, 255, 255, 0.1) 0px 0px 0px 1px inset;
    border: none;
  }

  .buttons-section {
    width: 100%;
    margin: 0 auto;
    height: 72.1vh;
  }
  .buttons-container {
    width: 17vw;
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    align-items: start;
    justify-content: center;
    margin: 5px auto;
    overflow-y: scroll;
    padding: 28px;
    scroll-behavior: smooth;
    -ms-overflow-style: none; /* IE and Edge */
    scrollbar-width: none;
  }

  .submit-container {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto;
  }

  .submit-button {
    transition: 0.2s ease-in-out;
  }

  .submit-button:hover {
    transform: scale(1.05);
    background-color: green;
    color: #fff;
  }

  .btn-submit-type {
    padding: 10px 20px;
    font-size: 18px;
    text-transform: capitalize;
    border: none;
    border-radius: 5px;
    color: #205781;
    background-color: #fff;
    letter-spacing: 1px;
    font-weight: 600;
    box-shadow: rgba(50, 50, 93, 0.25) 0px 6px 12px -2px,
      rgba(0, 0, 0, 0.3) 0px 3px 7px -3px;
    transition: all 0.3s ease-in-out;
  }

  /* Exam BUttons Section */
  .exam-btn {
    width: 35px;
    height: 35px;
    font-size: 15px;
    font-weight: 700;
    border-radius: 5px;
    text-align: center;
    margin: 10px;
    box-shadow: rgba(0, 0, 0, 0.25) 0px 0.0625em 0.0625em,
      rgba(0, 0, 0, 0.25) 0px 0.125em 0.5em,
      rgba(255, 255, 255, 0.1) 0px 0px 0px 1px inset;
    border: none;
    cursor: pointer;
  }

  .answered {
    color: #fff;
    background-color: #5d8736;
    border-radius: 25px 25px 0px 0px;
  }

  .answered:hover {
    background-color: #416421;
  }

  .not-answered {
    color: #fff;
    background-color: #df6d2d;
    border-radius: 0px 0px 25px 25px;
  }
  .not-answered:hover {
    background-color: #aa501c;
  }

  .not-visited {
    color: #000;
    background-color: #fff;
    border-radius: 5px;
  }

  .not-visited:hover {
    background-color: #cbccc6;
  }

  .marks-as-review {
    color: #fff;
    background-color: #69247c;
    border-radius: 25px;
  }

  .marks-as-review:hover {
    background-color: #541864;
  }

  /* Confirmation modal styles */
  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(17, 24, 39, 0.45);
    backdrop-filter: blur(2px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    z-index: 2000;
  }

  .modal {
    width: min(560px, 95vw);
    background: #ffffff;
    border-radius: 16px;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
    animation: modalIn 200ms ease;
    overflow: hidden;
  }

  .modal-header {
    background: linear-gradient(135deg, #205781, #4f959d);
    color: #fff;
    padding: 16px 20px;
  }

  .modal-header h3 {
    margin: 0;
    font-weight: 600;
    letter-spacing: 0.5px;
  }

  .modal-body {
    padding: 20px;
  }

  .modal-topic {
    font-weight: 600;
    margin-bottom: 12px;
    color: #205781;
    letter-spacing: 0.3px;
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
    margin-bottom: 16px;
  }

  .stat-card {
    background: #f8fafc;
    border: 1px solid #e6eef5;
    border-radius: 10px;
    padding: 12px;
    text-align: center;
  }

  .stat-card .stat-label {
    font-size: 12px;
    color: #6b7280;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 6px;
  }

  .stat-card .stat-value {
    font-size: 22px;
    font-weight: 700;
    color: #1f2937;
  }

  .stat-card.success {
    background: #eef9f0;
    border-color: #cdeed3;
  }
  .stat-card.success .stat-value {
    color: #2f7d32;
  }

  .stat-card.warning {
    background: #fff6ed;
    border-color: #ffd8b3;
  }
  .stat-card.warning .stat-value {
    color: #b45309;
  }

  .confirm-text {
    font-size: 15px;
    color: #374151;
    margin-top: 6px;
  }

  .modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    padding: 14px 20px 20px;
    border-top: 1px solid #eef2f7;
  }

  .btn {
    border: none;
    border-radius: 8px;
    padding: 10px 14px;
    font-weight: 600;
    letter-spacing: 0.3px;
    cursor: pointer;
    transition: all 0.15s ease;
  }

  .btn-primary {
    background: #205781;
    color: #fff;
  }
  .btn-primary:hover {
    background: #17415f;
    transform: translateY(-1px);
  }

  .btn-secondary {
    background: #e5e7eb;
    color: #111827;
  }
  .btn-secondary:hover {
    background: #d1d5db;
    transform: translateY(-1px);
  }

  @keyframes modalIn {
    from {
      transform: translateY(8px);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }

  /* Responsive Modal Styles */
  @media screen and (max-width: 768px) {
    .modal {
      width: min(500px, 90vw);
      margin: 20px;
    }

    .modal-header {
      padding: 14px 18px;
    }

    .modal-header h3 {
      font-size: 16px;
    }

    .modal-body {
      padding: 18px;
    }

    .modal-topic {
      font-size: 14px;
    }

    .stats-grid {
      grid-template-columns: 1fr;
      gap: 10px;
    }

    .stat-card {
      padding: 10px;
    }

    .stat-card .stat-value {
      font-size: 20px;
    }

    .modal-actions {
      padding: 12px 18px 18px;
      gap: 8px;
    }

    .btn {
      padding: 8px 12px;
      font-size: 14px;
    }
  }

  @media screen and (max-width: 425px) {
    .modal {
      width: min(380px, 95vw);
      margin: 15px;
    }

    .modal-header {
      padding: 12px 15px;
    }

    .modal-header h3 {
      font-size: 14px;
    }

    .modal-body {
      padding: 15px;
    }

    .modal-topic {
      font-size: 13px;
      margin-bottom: 10px;
    }

    .stats-grid {
      grid-template-columns: 1fr;
      gap: 8px;
    }

    .stat-card {
      padding: 8px;
    }

    .stat-card .stat-label {
      font-size: 10px;
    }

    .stat-card .stat-value {
      font-size: 18px;
    }

    .confirm-text {
      font-size: 13px;
    }

    .modal-actions {
      padding: 10px 15px 15px;
      gap: 6px;
      flex-direction: column;
    }

    .btn {
      padding: 10px 16px;
      font-size: 13px;
      width: 100%;
    }
  }

  @media screen and (max-width: 375px) {
    .modal {
      width: min(340px, 98vw);
      margin: 10px;
    }

    .modal-header {
      padding: 10px 12px;
    }

    .modal-header h3 {
      font-size: 13px;
    }

    .modal-body {
      padding: 12px;
    }

    .modal-topic {
      font-size: 12px;
      margin-bottom: 8px;
    }

    .stats-grid {
      grid-template-columns: 1fr;
      gap: 6px;
      margin-bottom: 12px;
    }

    .stat-card {
      padding: 6px;
    }

    .stat-card .stat-label {
      font-size: 9px;
    }

    .stat-card .stat-value {
      font-size: 16px;
    }

    .confirm-text {
      font-size: 12px;
    }

    .modal-actions {
      padding: 8px 12px 12px;
      gap: 5px;
      flex-direction: column;
    }

    .btn {
      padding: 8px 14px;
      font-size: 12px;
      width: 100%;
    }
  }

  @media screen and (max-width: 768px) {
    .full-test-timer {
      width: 254px;
    }

    .menu-section {
      width: 50%;
      height: 100vh;
      background: linear-gradient(135deg, #4f959d, #98d2c0);
      position: absolute;
      top: 0;
      right: 0;
      z-index: 999;
      box-shadow: -5px 0 15px rgba(0, 0, 0, 0.2);
    }

    .menu-section-close {
      width: 50%;
      height: 100vh;
      background: linear-gradient(135deg, #4f959d, #98d2c0);
      position: absolute;
      top: 0;
      right: -50%;
      z-index: 999;
      box-shadow: -5px 0 15px rgba(0, 0, 0, 0.2);
    }

    .menu-moment-btn {
      position: absolute;
      top: 50%;
      left: -12%;
      width: 45px;
      height: 80px;
      font-size: 18px;
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #205781, #4f959d);
      border: none;
      border-radius: 8px 0 0 8px;
      box-shadow: -3px 0 10px rgba(0, 0, 0, 0.3);
      transform: translateY(-50%);
    }

    .user-name-section {
      background: linear-gradient(135deg, #205781, #4f959d);
      padding: 15px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .user-name {
      font-size: 16px;
      font-weight: 600;
    }

    .button-types {
      background: rgba(255, 255, 255, 0.95);
      padding: 20px 15px;
      margin: 10px;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      backdrop-filter: blur(10px);
    }

    .button-answered1,
    .button-answered2,
    .button-answered3,
    .button-answered4 {
      padding: 8px;
      font-size: 14px;
      font-weight: 500;
    }

    .buttons-section {
      height: 60vh;
      margin: 10px;
      background: rgba(255, 255, 255, 0.9);
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .buttons-container {
      width: 100%;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
      padding: 15px;
      overflow-y: auto;
      scroll-behavior: smooth;
      scrollbar-width: thin;
      scrollbar-color: #4f959d transparent;
    }

    .buttons-container::-webkit-scrollbar {
      width: 6px;
    }

    .buttons-container::-webkit-scrollbar-track {
      background: transparent;
    }

    .buttons-container::-webkit-scrollbar-thumb {
      background: #4f959d;
      border-radius: 3px;
    }

    .submit-container {
      background: linear-gradient(135deg, #205781, #4f959d);
      margin: 10px;
      border-radius: 0 0 12px 12px;
      box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.1);
    }

    .next-prev-buttons-container {
      max-width: 720px;
      padding: 0 15px;
      gap: 10px;
    }

    .button {
      padding: 10px 15px;
      font-size: 14px;
      min-height: 44px;
      max-width: 150px;
    }

    .que-ans-container {
      grid-template-columns: 1fr;
      height: auto;
      gap: 30px;
      max-width: 720px;
      overflow-y: auto;
      max-height: calc(-228px + 100vh);
    }

    .question-section {
      height: auto;
    }
    .question-container {
      margin: 0px 13px;
    }

    .title-container {
      max-width: 750px;
    }
    .title-container h2 {
      font-size: 20px;
    }

    .q-marks span:nth-child(1) {
      font-size: 14px;
    }
    .q-number {
      font-size: 15px;
    }
    .q-timer {
      width: 172px;
      height: 29px;
      font-size: 13px;
    }
    .question-section img {
      width: 100%;
      max-width: 640px;
      height: auto;
    }

    .stats-grid {
      grid-template-columns: 1fr;
    }
  }
  @media screen and (max-width: 425px) {
    .menu-section {
      width: 75%;
      background: linear-gradient(135deg, #4f959d, #98d2c0);
      box-shadow: -3px 0 12px rgba(0, 0, 0, 0.25);
    }

    .menu-section-close {
      width: 75%;
      right: -75%;
      background: linear-gradient(135deg, #4f959d, #98d2c0);
    }

    .full-test-timer {
      width: 200px;
    }

    .menu-moment-btn {
      left: -8%;
      width: 35px;
      height: 70px;
      font-size: 16px;
      border-radius: 6px 0 0 6px;
    }

    .user-name-section {
      padding: 12px;
    }

    .user-name {
      font-size: 14px;
    }

    .user-img {
      width: 24px;
      height: 24px;
      margin-right: 10px;
    }

    .button-types {
      margin: 8px;
      padding: 15px 10px;
      border-radius: 10px;
    }

    .button-answered1,
    .button-answered2,
    .button-answered3,
    .button-answered4 {
      padding: 6px;
      font-size: 12px;
    }

    .btn-style {
      padding: 6px 10px;
      font-size: 13px;
    }

    .buttons-section {
      height: 55vh;
      margin: 8px;
      border-radius: 10px;
    }

    .buttons-container {
      grid-template-columns: repeat(3, 1fr);
      gap: 6px;
      padding: 12px;
    }

    .submit-container {
      margin: 8px;
      border-radius: 0 0 10px 10px;
      height: 60px;
    }

    .btn-submit-type {
      padding: 8px 16px;
      font-size: 16px;
    }

    .next-prev-buttons-container {
      max-width: 395px;
      padding: 0 10px;
      gap: 8px;
    }

    .button {
      padding: 8px 12px;
      font-size: 13px;
      min-height: 40px;
      max-width: 120px;
    }

    .que-ans-container {
      grid-template-columns: 1fr;
      height: auto;
      gap: 30px;
      max-width: 395px;
      overflow-y: auto;
      max-height: calc(-266px + 100vh);
    }

    .question-section {
      width: 82%;
      height: auto;
      padding: 25px;
      scroll-behavior: none;
      overflow-y: visible;
    }
    .answer-section {
      width: 95%;
    }

    /* Responsive Header */
    .title-with-timer {
      padding: 12px 0;
    }

    .title-container {
      max-width: 400px;
      padding: 0 15px;
      flex-direction: column;
      gap: 12px;
      text-align: center;
    }

    .title-container h2 {
      font-size: 16px;
      margin: 0;
    }

    .full-test-timer {
      padding: 8px 12px;
      border-radius: 8px;
      min-width: 160px;
    }

    .full-test-timer span {
      font-size: 12px;
    }

    .question-container {
      margin: 0px auto;
      padding: 12px 15px;
      border-radius: 10px;
      max-width: 400px;
      flex-direction: row;
      gap: 12px;
      text-align: center;
    }

    .q-number {
      font-size: 15px;
    }

    .q-timer-marks {
      flex-direction: column;
      gap: 10px;
    }

    .q-timer {
      padding: 6px 10px;
      border-radius: 6px;
      min-width: 120px;
    }

    .q-timer span {
      font-size: 11px;
    }

    .q-marks {
      min-width: 70px;
    }

    .q-marks span:first-child {
      font-size: 11px;
    }

    .q-marks span:last-child {
      font-size: 12px;
    }
    .question-section img {
      width: 100%;
      max-width: 335px;
      height: auto;
      margin: 0;
    }
  }
  @media screen and (max-width: 375px) {
    .menu-section {
      width: 85%;
      background: linear-gradient(135deg, #4f959d, #98d2c0);
    }

    .menu-section-close {
      width: 85%;
      right: -85%;
    }

    .menu-moment-btn {
      left: -6%;
      width: 30px;
      height: 60px;
      font-size: 14px;
      border-radius: 5px 0 0 5px;
    }

    .user-name-section {
      padding: 10px;
    }

    .user-name {
      font-size: 13px;
    }

    .user-img {
      width: 22px;
      height: 22px;
      margin-right: 8px;
    }

    .button-types {
      margin: 6px;
      padding: 12px 8px;
      border-radius: 8px;
    }

    .button-answered1,
    .button-answered2,
    .button-answered3,
    .button-answered4 {
      padding: 4px;
      font-size: 11px;
    }

    .btn-style {
      padding: 5px 8px;
      font-size: 12px;
    }

    .buttons-section {
      height: 50vh;
      margin: 6px;
      border-radius: 8px;
    }

    .buttons-container {
      grid-template-columns: repeat(3, 1fr);
      gap: 5px;
      padding: 10px;
    }

    .exam-btn {
      width: 30px;
      height: 30px;
      font-size: 13px;
      margin: 5px;
    }

    .submit-container {
      margin: 6px;
      border-radius: 0 0 8px 8px;
      height: 55px;
    }

    .btn-submit-type {
      padding: 7px 14px;
      font-size: 15px;
    }

    .next-prev-buttons-container {
      max-width: 340px;
      padding: 0 8px;
      gap: 6px;
    }

    .button {
      padding: 7px 10px;
      font-size: 12px;
      min-height: 38px;
      max-width: 100px;
    }

    .que-ans-container {
      grid-template-columns: 1fr;
      height: auto;
      gap: 20px;
      max-width: 340px;
      overflow-y: auto;
      max-height: calc(-266px + 100vh);
    }

    .question-section {
      width: 79%;
      height: auto;
      padding: 25px;
      scroll-behavior: none;
      overflow-y: visible;
    }
    .answer-section {
      width: 88%;
    }

    /* Ultra-Compact Header */
    .title-with-timer {
      padding: 10px 0;
    }

    .title-container {
      max-width: 350px;
      padding: 0 12px;
      flex-direction: column;
      gap: 10px;
      text-align: center;
    }

    .title-container h2 {
      font-size: 14px;
      margin: 0;
      line-height: 1.3;
    }

    .full-test-timer {
      padding: 6px 10px;
      border-radius: 6px;
      min-width: 140px;
    }

    .full-test-timer span {
      font-size: 11px;
    }

    .question-container {
      margin: 0px auto;
      padding: 12px 15px;
      border-radius: 10px;
      max-width: 400px;
      flex-direction: row;
      gap: 12px;
      text-align: center;
    }

    .q-number {
      font-size: 13px;
    }

    .q-timer-marks {
      flex-direction: column;
      gap: 8px;
    }

    .q-timer {
      padding: 4px 8px;
      border-radius: 4px;
      min-width: 100px;
    }

    .q-timer span {
      font-size: 10px;
    }

    .q-marks {
      min-width: 60px;
    }

    .q-marks span:first-child {
      font-size: 10px;
    }

    .q-marks span:last-child {
      font-size: 11px;
    }
    .question-section img {
      width: 100%;
      max-width: 300px;
      height: auto;
      margin: 0;
      padding: 0;
    }
  }
  @media screen and (max-width: 320px) {
    .menu-section {
      width: 90%;
      background: linear-gradient(135deg, #4f959d, #98d2c0);
    }

    .menu-section-close {
      width: 90%;
      right: -90%;
    }

    .menu-moment-btn {
      left: -5%;
      width: 28px;
      height: 55px;
      font-size: 12px;
      border-radius: 4px 0 0 4px;
    }

    .user-name-section {
      padding: 8px;
    }

    .user-name {
      font-size: 12px;
    }

    .user-img {
      width: 20px;
      height: 20px;
      margin-right: 6px;
    }

    .button-types {
      margin: 5px;
      padding: 10px 6px;
      border-radius: 6px;
    }

    .button-answered1,
    .button-answered2,
    .button-answered3,
    .button-answered4 {
      padding: 3px;
      font-size: 10px;
    }

    .btn-style {
      padding: 4px 6px;
      font-size: 11px;
    }

    .buttons-section {
      height: 45vh;
      margin: 5px;
      border-radius: 6px;
    }

    .buttons-container {
      grid-template-columns: repeat(3, 1fr);
      gap: 4px;
      padding: 8px;
    }

    .exam-btn {
      width: 28px;
      height: 28px;
      font-size: 12px;
      margin: 4px;
    }

    .submit-container {
      margin: 5px;
      border-radius: 0 0 6px 6px;
      height: 50px;
    }

    .btn-submit-type {
      padding: 6px 12px;
      font-size: 14px;
    }

    .next-prev-buttons-container {
      max-width: 290px;
      padding: 0 6px;
      gap: 5px;
    }

    .button {
      padding: 6px 8px;
      font-size: 11px;
      min-height: 36px;
      max-width: 90px;
    }

    .que-ans-container {
      grid-template-columns: 1fr;
      height: auto;
      gap: 20px;
      max-width: 290px;
      overflow-y: auto;
      max-height: calc(100vh - 150px);
    }

    .question-section {
      height: auto;
      max-height: 40vh;
      overflow-y: auto;
    }

    .title-container {
      max-width: 300px;
    }
    .title-container h2 {
      font-size: 12px;
    }
    .full-test-timer {
      background-color: #fff;
      display: flex;
      flex-direction: column;
      width: 68px;
      height: 34px;
      border-radius: 5px;
      padding: 10px;
      letter-spacing: 1px;
      text-align: center;
      font-size: 12px;
    }
    .q-number {
      font-size: 15px;
    }
    .q-number span:nth-child(1) {
      font-size: 15px;
    }
    .q-timer {
      margin: 0 15px;
      font-size: 12px;
      width: 145px;
    }
    .full-test-timer span:nth-child(2) {
      display: none;
    }
    .full-test-timer span:nth-child(1) {
      margin: 5px 0;
    }
    .full-test-timer span:nth-child(3) {
      margin: 0px;
    }
    .question-section img {
      width: 100%;
      max-width: 280px;
      height: auto;
      margin: 0;
      padding: 0;
    }
  }
`;

export default Wrapper;
