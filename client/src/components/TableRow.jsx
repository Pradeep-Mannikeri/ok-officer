import React, { useState } from "react";
import UserNotPaid from "./UserNotPaid";
import UserPaid from "./UserPaid";
import { Link } from "react-router-dom";
import customFetch from "../utils/customFetch";
import { toast } from "react-toastify";
import ConfirmationModal from "./ConfirmationModal";

const TableRow = ({
  studentId,
  userName,
  mobileNumber,
  city,
  payment,
  Id,
  onDelete,
}) => {
  const pay = payment;
  const [payed, setPayed] = useState(pay);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleDeleteClick = () => {
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = async () => {
    setIsDeleting(true);
    setShowDeleteModal(false);

    try {
      const response = await customFetch.delete(`/admin/delete-student/${Id}`);
      toast.success(`${userName} has been deleted successfully`);
      // Call the parent component's onDelete function to update the UI
      if (onDelete) {
        onDelete(Id);
      }
    } catch (error) {
      console.error("Error deleting student:", error);
      toast.error("Failed to delete student");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleDeleteCancel = () => {
    setShowDeleteModal(false);
  };

  return (
    <>
      <tr>
        <td className="ellipsis-cell">{studentId}</td>
        <td className="ellipsis-cell">{userName}</td>
        <td className="ellipsis-cell">{`+91-${mobileNumber}`}</td>
        <td>{city}</td>
        <td>{payed ? <UserPaid /> : <UserNotPaid />}</td>
        <td>
          <div className="button-section">
            <Link
              to={`/admin-dashboard/student-info/${Id}`}
              className="viewBtn"
              type="button"
            >
              view
            </Link>
            <Link
              to={`/admin-dashboard/edit-student/${Id}`}
              type="button"
              className="viewBtn"
            >
              edit
            </Link>
            <button
              type="button"
              onClick={handleDeleteClick}
              disabled={isDeleting}
              className="deleteBtn"
            >
              {isDeleting ? "Deleting..." : "delete"}
            </button>
          </div>
        </td>
      </tr>

      <ConfirmationModal
        isOpen={showDeleteModal}
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
        title="Delete Student"
        message={`Are you sure you want to delete <span class="highlight">${userName} ? </span>  This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />
    </>
  );
};

export default TableRow;
