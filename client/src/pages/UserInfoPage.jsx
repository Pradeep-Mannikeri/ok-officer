import React, { useEffect, useState } from "react";
import Wrapper from "../assets/wrapper/UserInfoPage";
import { UserNotPaid, UserPaid, SectionTitle } from "../components";
import customFetch from "../utils/customFetch";
import { useParams } from "react-router-dom";

const UserInfoPage = () => {
  const { id } = useParams();
  const [student, setStudent] = useState({});
  const [payed, setPayed] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const response = await customFetch.get(`/admin/student-info/${id}`);
        setStudent(response.data.student);
        // setPayed(response.data.student.payment); // Uncomment if you have payment info
        setLoading(false);
      } catch (err) {
        setError("Student not found or error fetching data.");
        setLoading(false);
      }
    };
    fetchStudent();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <Wrapper>
      <SectionTitle titleHere={"user info"} />
      <div className="user-info-container">
        <div className="user-info">
          <h2>User Details</h2>
          <p>
            <strong>Name:</strong> {student.userName}
          </p>
          <p>
            <strong>Student ID:</strong> {student.studentId}
          </p>
          <p>
            <strong>Mobile Number:</strong> {student.mobileNumber}
          </p>
          <p>
            <strong>City:</strong> {student.city}
          </p>
          <p>
            <strong>Payment Status:</strong>
            {payed ? <UserPaid /> : <UserNotPaid />}
          </p>
        </div>
      </div>
    </Wrapper>
  );
};

export default UserInfoPage;
