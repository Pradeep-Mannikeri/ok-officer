import React from "react";
import Wrapper from "../assets/wrapper/EditUser";
import { SectionTitle, FormRow } from "../components";
import customFetch from "../utils/customFetch";
import { Form, useLoaderData, useNavigate, redirect } from "react-router-dom";
import { toast } from "react-toastify";

export const EditUserLoader = async ({ params }) => {
  const res = await customFetch.get(`/admin/student-info/${params.id}`);
  return res.data.student;
};

export const EditUserAction = async ({ request, params }) => {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  try {
    await customFetch.patch(`/admin/edit-student/${params.id}`, data);
    toast.success("Student updated");
    return redirect("/admin-dashboard/all-student-list");
  } catch (error) {
    console.log(error);
  }
};

const EditUser = () => {
  const student = useLoaderData();

  return (
    <Wrapper>
      <SectionTitle titleHere={"edit student details"} />
      <Form method="post">
        <FormRow
          type="text"
          name="userName"
          labelText="full name"
          defaultValue={student.userName}
          required={false}
        />
        <FormRow
          type="number"
          name="mobileNumber"
          labelText="mobile number"
          defaultValue={student.mobileNumber}
          required={false}
        />
        <FormRow
          type="email"
          name="email"
          labelText="email"
          defaultValue={student.email}
          required={false}
        />
        <FormRow
          type="password"
          name="password"
          labelText="password"
          defaultValue="new password"
          required={false}
        />
        <FormRow
          type="text"
          name="city"
          labelText="city"
          defaultValue={student.city}
          required={false}
        />
        <button type="submit" className="btn">
          submit
        </button>
      </Form>
    </Wrapper>
  );
};

export default EditUser;
