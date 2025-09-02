import Wrapper from "../assets/wrapper/LandingPage";
import { Navbar, FormRow, Footer } from "../components";
import { Form, redirect } from "react-router-dom";
import img from "../assets/images/computer_man.svg";
import { toast } from "react-toastify";
import customFetch from "../utils/customFetch";

export const LandingRegisterAction = async ({ request }) => {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);
  console.log(data);
  try {
    await customFetch.post("/student/register", data);
    toast.success("Registration successful");
    return redirect("/login");
  } catch (error) {
    return error;
  }
};

const LandingPage = () => {
  return (
    <Wrapper>
      <Navbar />
      <div className="hero-section">
        <div className="hero-container">
          {/* Hero Image Section Here */}
          <div className="hero-image-section">
            <img src={img} alt="HERO_IMAGE_" className="hero-img" />
            <div className="hero-text">
              <h2>
                Welcome to <span>Ok Officer</span>
              </h2>
              <p>
                Your one-stop for all your backing exam needs. we are committed
                to guiding you through your exam journey, guaranteeing your
                success and mastery.
              </p>
            </div>
          </div>
          {/* Hero Form Section Here */}
          <div className="form-box">
            <h3>Register</h3>
            <Form method="post" className="form-content" noValidate>
              <FormRow type="text" name="userName" labelText="full name" />
              <FormRow
                type="number"
                name="mobileNumber"
                labelText="mobile number"
              />
              <FormRow type="email" name="email" labelText="email" />
              <FormRow type="password" name="password" labelText="password" />
              <FormRow type="text" name="city" labelText="city" />
              <button type="submit" className="full_width_btn">
                Submit
              </button>
            </Form>
          </div>
        </div>
      </div>
      <Footer />
    </Wrapper>
  );
};

export default LandingPage;
