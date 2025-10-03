import { useParams, Form, redirect } from "react-router-dom";
import { toast } from "react-toastify";
import customFetch from "../utils/customFetch";
import Wrapper from "../assets/wrapper/LoginPage";
import img from "../assets/images/logo.png";
import { FormRow } from "../components";

export const ResetPasswordActions = async ({ request, params }) => {
  const formData = await request.formData();
  const password = formData.get("password");
  const confirmPassword = formData.get("confirmPassword");
  if (password !== confirmPassword) {
    toast.error("Passwords do not match");
    return null;
  }
  try {
    await customFetch.post(`/student/reset-password/${params.token}`, {
      newPassword: password,
    });
    toast.success("Password reset successful. Please login.");
    return redirect("/login");
  } catch (error) {
    toast.error(error?.response?.data?.msg || "Reset failed.");
  }
};

const ResetPassword = () => {
  const { token } = useParams();
  return (
    <Wrapper>
      <div className="login-container set-hight">
        <img src={img} alt="logo" className="logo" width={180} />
        <div className="form-box">
          <h3>Reset Password</h3>
          <Form method="post" className="form-content">
            <FormRow type="password" name="password" labelText="password" />

            <FormRow
              type="password"
              name="confirmPassword"
              labelText="Confirm password"
            />

            <div className="button-box-link">
              <button type="submit" className="btn">
                Reset
              </button>
            </div>
          </Form>
        </div>
      </div>
    </Wrapper>
  );
};

export default ResetPassword;
