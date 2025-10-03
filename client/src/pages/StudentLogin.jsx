import Wrapper from "../assets/wrapper/LoginPage";
import { Link, Form, redirect, useActionData } from "react-router-dom";
import img from "../assets/images/logo.png";
import { FormRow } from "../components";
import { toast } from "react-toastify";
import { FaUserGraduate } from "react-icons/fa";
import customFetch from "../utils/customFetch";

export const studentLoginAction = async ({ request }) => {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  try {
    const response = await customFetch.post("/student/login", data);
    toast.success("Welcome to OK Officer");
    return redirect("/dashboard");
  } catch (error) {
    const msg =
      error?.response?.data?.msg ||
      error?.response?.data?.message ||
      error?.message ||
      "Login failed";

    if (Array.isArray(msg)) {
      msg.forEach((m, i) => setTimeout(() => toast.error(m), i * 1000));
      return { error: msg.join(", ") };
    }

    toast.error(msg);
    return { error: msg };
  }
};

const StudentLogin = () => {
  const actionData = useActionData();
  return (
    <Wrapper>
      <div className="login-container">
        <img src={img} alt="logo" className="logo" width={180} />
        <div className="form-box">
          <h3>
            Login <FaUserGraduate />
          </h3>

          <Form method="post" className="form-content">
            <FormRow type="email" name="email" labelText="email" />
            <FormRow type="password" name="password" labelText="password" />
            <div className="button-box-link">
              <button type="submit" className="btn">
                Submit
              </button>
              <Link to="/password-forgot" className="forgot-password">
                forgot password
              </Link>
            </div>
          </Form>
        </div>
      </div>
    </Wrapper>
  );
};

export default StudentLogin;
