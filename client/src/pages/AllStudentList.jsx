import React, { useEffect, useState } from "react";
import Wrapper from "../assets/wrapper/AllStudentList";
import { SectionTitle, TableRow } from "../components";
import customFetch from "../utils/customFetch";

const AllStudentList = () => {
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    try {
      const response = await customFetch.get("/admin/all-students");
      setStudents(response.data.students);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleDelete = (deletedId) => {
    setStudents(students.filter((student) => student._id !== deletedId));
  };

  return (
    <Wrapper>
      <SectionTitle titleHere={"all student list"} />
      <div className="table-container">
        {students.length === 0 ? (
          <div className="no-data-message">
            <h3>No Student Data Present at the moment</h3>
            <p>There are currently no students registered in the system.</p>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>student ID</th>
                <th>name</th>
                <th>mobile number</th>
                <th>city</th>
                <th>payment status</th>
                <th>action</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => {
                const {
                  _id,
                  studentId,
                  userName,
                  mobileNumber,
                  city,
                  payment,
                } = student;
                return (
                  <TableRow
                    key={_id}
                    studentId={studentId}
                    userName={userName}
                    mobileNumber={mobileNumber}
                    city={city}
                    payment={payment}
                    Id={_id}
                    onDelete={handleDelete}
                  />
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </Wrapper>
  );
};

export default AllStudentList;
