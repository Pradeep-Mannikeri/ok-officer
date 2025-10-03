import React from "react";
import styled from "styled-components";

const ConfirmationModal = ({
  isOpen,
  onConfirm,
  onCancel,
  title = "Confirm Action",
  message = "Are you sure you want to proceed?",
  confirmText = "Confirm",
  cancelText = "Cancel",
  type = "danger", // danger, warning, info
}) => {
  if (!isOpen) return null;

  return (
    <ModalOverlay>
      <ModalContainer>
        <ModalHeader type={type}>
          <ModalIcon type={type}>
            {type === "danger" && "⚠️"}
            {type === "warning" && "⚠️"}
            {type === "info" && "ℹ️"}
          </ModalIcon>
          <ModalTitle>{title}</ModalTitle>
        </ModalHeader>

        <ModalBody>
          <ModalMessage dangerouslySetInnerHTML={{ __html: message }} />
        </ModalBody>

        <ModalFooter>
          <CancelButton onClick={onCancel}>{cancelText}</CancelButton>
          <ConfirmButton type={type} onClick={onConfirm}>
            {confirmText}
          </ConfirmButton>
        </ModalFooter>
      </ModalContainer>
    </ModalOverlay>
  );
};

// Styled Components
const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  backdrop-filter: blur(4px);
  animation: fadeIn 0.3s ease-out;

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`;

const ModalContainer = styled.div`
  background: white;
  border-radius: 16px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
  max-width: 400px;
  width: 90%;
  animation: slideIn 0.3s ease-out;
  overflow: hidden;

  @keyframes slideIn {
    from {
      transform: translateY(-20px) scale(0.95);
      opacity: 0;
    }
    to {
      transform: translateY(0) scale(1);
      opacity: 1;
    }
  }
`;

const ModalHeader = styled.div`
  padding: 24px 24px 16px;
  text-align: center;
  background: ${(props) => {
    switch (props.type) {
      case "danger":
        return "linear-gradient(135deg, #ff6b6b, #ee5a52)";
      case "warning":
        return "linear-gradient(135deg, #ffa726, #ff9800)";
      case "info":
        return "linear-gradient(135deg, #42a5f5, #2196f3)";
      default:
        return "linear-gradient(135deg, #ff6b6b, #ee5a52)";
    }
  }};
  color: white;
`;

const ModalIcon = styled.div`
  font-size: 48px;
  margin-bottom: 12px;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
`;

const ModalTitle = styled.h2`
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: 0.5px;
`;

const ModalBody = styled.div`
  padding: 20px 24px;
`;

const ModalMessage = styled.div`
  margin: 0;
  font-size: 16px;
  line-height: 1.5;
  color: #374151;
  text-align: center;

  /* Style for highlighted text */
  .highlight {
    font-weight: bold;
    color: #ef4444;
  }
`;

const ModalFooter = styled.div`
  padding: 16px 24px 24px;
  display: flex;
  gap: 12px;
  justify-content: center;
`;

const Button = styled.button`
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  min-width: 100px;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }

  &:active {
    transform: translateY(0);
  }
`;

const CancelButton = styled(Button)`
  background-color: #f3f4f6;
  color: #374151;

  &:hover {
    background-color: #e5e7eb;
  }
`;

const ConfirmButton = styled(Button)`
  background: ${(props) => {
    switch (props.type) {
      case "danger":
        return "linear-gradient(135deg, #ef4444, #dc2626)";
      case "warning":
        return "linear-gradient(135deg, #f59e0b, #d97706)";
      case "info":
        return "linear-gradient(135deg, #3b82f6, #2563eb)";
      default:
        return "linear-gradient(135deg, #ef4444, #dc2626)";
    }
  }};
  color: white;

  &:hover {
    background: ${(props) => {
      switch (props.type) {
        case "danger":
          return "linear-gradient(135deg, #dc2626, #b91c1c)";
        case "warning":
          return "linear-gradient(135deg, #d97706, #b45309)";
        case "info":
          return "linear-gradient(135deg, #2563eb, #1d4ed8)";
        default:
          return "linear-gradient(135deg, #dc2626, #b91c1c)";
      }
    }};
  }
`;

export default ConfirmationModal;
