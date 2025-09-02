import React, { useEffect, useState } from "react";
import Wrapper from "../assets/wrapper/TestModes";
import { TitleSection } from "../components";
import { useParams, useNavigate, useLoaderData } from "react-router-dom";
import { CgCloseR } from "react-icons/cg";
import customFetch from "../utils/customFetch";

export const testModeLoader = async ({ params }) => {
  const topic = params.topic.toLowerCase();
  
  // Check topic against actual categories for topic tests
  const computerTopics = ["fundamentals of computer", "computer languages & software", "ms office & its application", "internet & network", "computer shortcut keys", "computer awareness"];
  const englishTopics = ["grammar", "vocabulary", "reading comprehension", "sentence correction", "english language", "comprehension", "word swap & rearrangement", "sentence rearrangement", "match the column", "sentence fillers with words", "spotting sentence based errors", "spotting spelling error detection", "synonyms & antonyms", "english test"];
  const reasoningTopics = ["miscellaneous topics", "seating arrangements", "puzzles"];
  const aptitudeTopics = ["speed math", "arithmetic", "mensuration", "data interpretation"];
  
  let apiEndpoint;
  if (computerTopics.some(ct => topic.includes(ct.toLowerCase()) || ct.toLowerCase().includes(topic))) {
    apiEndpoint = `/topic-test/computer/all`;
  } else if (englishTopics.some(et => topic.includes(et.toLowerCase()) || et.toLowerCase().includes(topic))) {
    apiEndpoint = `/topic-test/english/all`;
  } else if (reasoningTopics.some(rt => topic.includes(rt.toLowerCase()) || rt.toLowerCase().includes(topic))) {
    apiEndpoint = `/topic-test/reasoning/all`;
  } else {
    apiEndpoint = `/topic-test/aptitude/all`;
  }

  const res = await customFetch(apiEndpoint);
  return res;
};

const TestModes = () => {
  const { topic } = useParams();
  const [isModelOpen, setIsModelOpen] = useState(false);
  const navigate = useNavigate();
  const [selectedMode, setSelectedMode] = useState(null);
  const [statusByMode, setStatusByMode] = useState({});

  const progressKey = (tp, mode) => `examProgress:${tp}:${mode}`;

  const loaderRes = useLoaderData();
  const questions = loaderRes?.data?.questions || [];

  // Count questions by mode for current topic
  const getQuestionCount = (mode) => {
    const count = questions.filter(
      (q) => {
        const topicMatch = q.topic?.toLowerCase().includes(topic.toLowerCase()) || 
                         topic.toLowerCase().includes(q.topic?.toLowerCase());
        const modeMatch = q.mode?.toLowerCase() === mode.toLowerCase();
        return topicMatch && modeMatch;
      }
    ).length;
    
    console.log(`Question count for ${topic} - ${mode}: ${count}`);
    return count;
  };

  // Check if enough questions exist (minimum 10 for topic tests)
  const hasEnoughQuestions = (mode) => {
    const count = getQuestionCount(mode);
    return count >= 10;
  };

  useEffect(() => {
    const MODES = ["Easy", "Moderate", "Hard"];
    let isCancelled = false;

    async function loadStatuses() {
      const updates = {};

      await Promise.all(
        MODES.map(async (mode) => {
          // 1) Prefer showing See result if a submitted result exists
          try {
            const { data } = await customFetch.get("/student/latest-result", {
              params: { topic, mode },
            });
            if (data?.exists && data?.resultId) {
              updates[mode] = { label: "See result", resultId: data.resultId };
              return;
            }
          } catch (_) {
            // ignore and fall back to local progress check
          }

          // 2) Otherwise, check local progress for Resume
          const saved = localStorage.getItem(progressKey(topic, mode));
          if (saved) {
            if (!hasEnoughQuestions(mode)) {
              try {
                localStorage.removeItem(progressKey(topic, mode));
              } catch (_) {}
              updates[mode] = { label: "Coming Soon" };
              return;
            }
            updates[mode] = { label: "Resume" };
            return;
          } else {
            // 3) Default to Take test or Coming Soon
            updates[mode] = {
              label: hasEnoughQuestions(mode) ? "Take test" : "Coming Soon",
            };
          }
        })
      );

      if (!isCancelled) setStatusByMode(updates);
    }

    loadStatuses();
    return () => {
      isCancelled = true;
    };
  }, [topic]);

  const handleClick = (mode) => {
    const status = statusByMode[mode]?.label || "Take test";

    // Don't allow click if Coming Soon
    if (status === "Coming Soon") {
      return;
    }

    if (status === "See result") {
      const resultId = statusByMode[mode]?.resultId;
      return navigate(`/dashboard/result-page/${topic}`, {
        state: { resultId },
      });
    }
    if (status === "Resume") {
      return navigate(`/exam-page/${topic}`, { state: { mode } });
    }
    // Else open start modal
    setSelectedMode(mode);
    setIsModelOpen(true);
  };

  const handleStartTest = () => {
    navigate(`/exam-page/${topic}`, {
      state: { mode: selectedMode }, // Pass selected mode
    });
  };

  return (
    <Wrapper>
      <TitleSection
        titleText={`${topic.replace("_", " ")} topic test series`}
      />
      <div className="test-mode-section">
        <div className="test-mode-container">
          {/* Test Mode Box Starts */}
          <div className="test-mode-box">
            <div className="test-box-context">
              <h1>{topic.replace("_", " ")} Test</h1>
              <p>
                ques:{getQuestionCount("Easy")} | Time: 9 mins |
                <span className="easy-mode"> easy</span>
              </p>
            </div>
            <button
              type="submit"
              className={`test-btn ${
                statusByMode["Easy"]?.label === "Coming Soon"
                  ? "btn-disabled"
                  : "btn-blue"
              }`}
              onClick={() => handleClick("Easy")}
              disabled={!hasEnoughQuestions("Easy")}
            >
              {statusByMode["Easy"]?.label || "Take test"}
            </button>
          </div>
          {/* Test Mode Box Ends */}

          {/* Test Mode Box Starts */}

          <div className="test-mode-box">
            <div className="test-box-context">
              <h1>{topic.replace("_", " ")} Test</h1>
              <p>
                ques:{getQuestionCount("Moderate")} | Time: 9 mins |
                <span className="moderate-mode"> moderate</span>
              </p>
            </div>
            <button
              type="submit"
              className={`test-btn ${
                statusByMode["Moderate"]?.label === "Coming Soon"
                  ? "btn-disabled"
                  : "btn-blue"
              }`}
              onClick={() => handleClick("Moderate")}
              disabled={!hasEnoughQuestions("Moderate")}
            >
              {statusByMode["Moderate"]?.label || "Take test"}
            </button>
          </div>
          {/* Test Mode Box Ends */}

          {/* Test Mode Box Starts */}

          <div className="test-mode-box">
            <div className="test-box-context">
              <h1>{topic.replace("_", " ")} Test </h1>
              <p>
                ques:{getQuestionCount("Hard")} | Time: 9 mins |
                <span className="hard-mode"> hard</span>
              </p>
            </div>
            <button
              type="submit"
              className={`test-btn ${
                statusByMode["Hard"]?.label === "Coming Soon"
                  ? "btn-disabled"
                  : "btn-blue"
              }`}
              onClick={() => handleClick("Hard")}
              disabled={!hasEnoughQuestions("Hard")}
            >
              {statusByMode["Hard"]?.label || "Take test"}
            </button>
          </div>
          {/* Test Mode Box Ends */}
        </div>
      </div>

      {isModelOpen && (
        <div className="modal-container">
          <div className="modal-content">
            <div className="topic-and-close-btn">
              <h3>{topic.replace("_", " ")} Topic Test</h3>
              <button
                type="button"
                className="btn-close"
                onClick={() => setIsModelOpen(false)}
              >
                <CgCloseR />
              </button>
            </div>
            <div className="details-and-numbers">
              <div className="text-content">
                <p>No Of Questions</p>
                <p>Total marks</p>
                <p>Total Time</p>
                <p>Correct Answer</p>
                <p>Wrong Answer</p>
              </div>
              <div className="detail-content">
                <p>{getQuestionCount(selectedMode)}</p>
                <p>{getQuestionCount(selectedMode)}</p>
                <p>8 min</p>
                <p>+1</p>
                <p>-0.25</p>
              </div>
            </div>
            <div className="start-button-section">
              <button className=" btn-blue" onClick={handleStartTest}>
                start
              </button>
            </div>
          </div>
        </div>
      )}
    </Wrapper>
  );
};

export default TestModes;
