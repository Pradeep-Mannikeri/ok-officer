import Wrapper from "../assets/wrapper/LoginPage";
import img from "../assets/images/logo.png";
import { Form, redirect } from "react-router-dom";
import { FormRow } from "../components";
import { toast } from "react-toastify";
import customFetch from "../utils/customFetch";

export const ForgotPassEmailActions = async ({ request }) => {
  const formData = await request.formData();
  const email = formData.get("email");
  try {
    await customFetch.post("/student/forgot-password", { email });
    toast.success("Reset link sent to your email.");
    return redirect("/login");
  } catch (error) {
    toast.error(error?.response?.data?.msg || "Failed to send reset link.");
  }
};

const ForgotPassEmail = () => {
  return (
    <Wrapper>
      <div className="login-container set-hight">
        <img src={img} alt="logo" className="logo" width={180} />
        <div className="form-box">
          <h3>Reset Password</h3>
          <Form method="post" className="form-content">
            <FormRow type="email" name="email" labelText="email" />

            <div className="button-box-link">
              <button type="submit" className="btn">
                Send
              </button>
            </div>
          </Form>
        </div>
      </div>
    </Wrapper>
  );
};

export default ForgotPassEmail;
