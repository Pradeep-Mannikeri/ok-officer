import Wrapper from "../assets/wrapper/LoginPage";
import { Form, useActionData, redirect } from "react-router-dom";
import img from "../assets/images/logo.png";
import { FormRow } from "../components";
import { toast } from "react-toastify";
import { RiAdminFill } from "react-icons/ri";
import customFetch from "../utils/customFetch";

export const adminLoginAction = async ({ request }) => {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  try {
    const response = await customFetch.post("/admin/login", data);
    console.log(response);
    const role =
      response?.data?.role ??
      response?.data?.user?.role ??
      response?.data?.admin?.role ??
      response?.data?.data?.role ??
      null;

    if (!role) {
      toast.error("Login succeeded but role is missing in response");
      return { error: "Login succeeded but role is missing in response." };
    }

    if (role !== "admin" && role !== "superadmin") {
      toast.error("You do not have admin access");
      return { error: "You do not have admin access." };
    }

    localStorage.setItem("role", role);
    toast.success(
      role === "superadmin" ? "Welcome Super Admin" : "Welcome Admin"
    );
    return redirect("/admin-dashboard");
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

const AdminLogin = () => {
  const actionData = useActionData();
  return (
    <Wrapper>
      <div className="login-container">
        <img src={img} alt="logo" className="logo" width={180} />
        <div className="form-box">
          <h3>
            Login <RiAdminFill />
          </h3>
          {actionData?.error && (
            <div style={{ color: "red", marginBottom: "1rem" }}>
              {actionData.error}
            </div>
          )}
          <Form method="post" className="form-content">
            <FormRow type="email" name="email" labelText="email" />
            <FormRow type="password" name="password" labelText="password" />
            <div className="button-box-link">
              <button type="submit" className="btn">
                Submit
              </button>
            </div>
          </Form>
        </div>
      </div>
    </Wrapper>
  );
};

export default AdminLogin;
