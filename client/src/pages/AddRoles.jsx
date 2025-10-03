import React, { useEffect } from "react";
import Wrapper from "../assets/wrapper/AddRoles";
import { SectionTitle, FormRow } from "../components";
import customFetch from "../utils/customFetch";
import { Form, redirect } from "react-router-dom";
import { toast } from "react-toastify";

// Action for react-router-dom
export const AddRolesAction = async ({ request }) => {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  try {
    const res = await customFetch.post("/admin/add-admin", data);
    toast.success(res.data.msg || "Admin created successfully!");
    return redirect("/admin-dashboard");
  } catch (err) {
    toast.error(err?.response?.data?.msg || "Failed to create admin");
    return null;
  }
};

const AddRoles = () => {
  return (
    <Wrapper>
      <SectionTitle titleHere={"Add Users Role"} />
      <Form method="post">
        <FormRow type="text" name="userName" labelText="full name" required />
        <FormRow type="email" name="email" labelText="email" required />
        <FormRow
          type="password"
          name="password"
          labelText="password"
          required
        />
        <button type="submit" className="btn">
          submit
        </button>
      </Form>
    </Wrapper>
  );
};

export default AddRoles;
