import { useState } from "react";
import Wrapper from "../assets/wrapper/DropDownSelection";
import { TitleSection } from "../components";
import { useLoaderData, useNavigate } from "react-router-dom";
import customFetch from "../utils/customFetch";

export const QuantitativeAptitudeLoader = async () => {
  const res = await customFetch(`/topic-test/aptitude/all`);
  return res;
};

const QuantitativeAptitude = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const category = useLoaderData();

  // Handle case where data might not be loaded
  if (!category || !category.data || !category.data.questions) {
    return (
      <Wrapper>
        <TitleSection titleText="aptitude topic test series" />
        <div className="test-section">
          <div className="test-container">
            <p>No aptitude questions available or loading...</p>
          </div>
        </div>
      </Wrapper>
    );
  }

  const data = category.data.questions;

  // Filter for specific aptitude categories only
  const allowedCategories = [
    "speed math",
    "arithmetic",
    "mensuration",
    "data interpretation",
  ];
  const uniqueCategories = [...new Set(data.map((q) => q.category))].filter(
    (category) => allowedCategories.includes(category.toLowerCase())
  );

  const handleSelectChange = (event) => {
    const topic = event.target.value;
    setSelectedCategory(topic);
    if (topic !== "none") {
      navigate(`/dashboard/test-mode/${topic.toLowerCase()}`);
    }
  };

  return (
    <Wrapper>
      <TitleSection titleText="aptitude topic test series" />
      <div className="test-section">
        <div className="test-container">
          <div className="test-form">
            {uniqueCategories.map((category) => {
              const topics = [
                ...new Set(
                  data
                    .filter((q) => q.category === category)
                    .map((q) => q.topic)
                ),
              ];
              return (
                <div className="test-context" key={category}>
                  <label htmlFor={category}>{category}</label>
                  <select
                    className="minimal"
                    onChange={handleSelectChange}
                    disabled={selectedCategory && selectedCategory !== category}
                  >
                    <option value="none">Select Topic</option>
                    {topics.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

export default QuantitativeAptitude;
