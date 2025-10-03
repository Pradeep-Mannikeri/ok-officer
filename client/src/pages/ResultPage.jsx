import React from "react";
import { TestResultSection } from "../components";
import Wrapper from "../assets/wrapper/ResultPage";
import { useLocation, useNavigate } from "react-router-dom";

const ResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const resultId = location.state?.resultId || null;

  // Redirect to /dashboard if user tries to go back
  React.useEffect(() => {
    const handlePopState = (event) => {
      navigate("/dashboard", { replace: true });
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [navigate]);
  return (
    <Wrapper>
      <TestResultSection resultId={resultId} />
      {/* [edit] pass id */}
    </Wrapper>
  );
};

export default ResultPage;
