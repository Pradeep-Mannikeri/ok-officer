import React from "react";
import Wrapper from "../assets/wrapper/SetPricePage";
import { TitleSection, FormRow } from "../components";
import { Form } from "react-router-dom";

const SetPricePage = () => {
  return (
    <Wrapper>
      <TitleSection titleText={"Set Price for Exam"} />
      <div className="setPriceSection">
        <div className="setPrice-container">
          <div className="form-section">
            <Form method="post">
              <FormRow labelText="Topic Test" name="topicTest" type="number" />
              <button className="btn">Submit</button>
            </Form>
          </div>

          <div className="form-section">
            <Form method="post">
              <FormRow
                labelText="Sectional Test"
                name="sectionalTest"
                type="number"
              />
              <button className="btn">Submit</button>
            </Form>
          </div>

          <div className="form-section">
            <Form method="post">
              <FormRow labelText="Mains Exam" name="mainsExam" type="number" />
              <button className="btn">Submit</button>
            </Form>
          </div>
        </div>
        <div className="price-list">
          <div className="show-list">
            <h3>
              Topic Test Price <span>₹</span> :
            </h3>
            <h3>
              Sectional Test Price <span>₹</span> :
            </h3>
            <h3>
              Mains Exam Price <span>₹</span> :
            </h3>
            <h3>Total Price</h3>
          </div>
          <div className="amount-list">
            <p>20</p>
            <p>20</p>
            <p>1000</p>
            <p>1040</p>
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

export default SetPricePage;
