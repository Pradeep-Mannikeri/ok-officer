import React, { useEffect, useState } from "react";
import Wrapper from "../assets/wrapper/TestModes";
import { Footer, TitleSection } from "../components";
import { useParams, useNavigate, useLoaderData } from "react-router-dom";
import { CgCloseR } from "react-icons/cg";
import customFetch from "../utils/customFetch";

export const testModeLoader = async ({ params }) => {
  const topic = params.topic.toLowerCase();

  // Check topic against actual categories for topic tests
  const computerTopics = [
    "fundamentals of computer",
    "computer languages & software",
    "ms office & its application",
    "internet & network",
    "computer shortcut keys",
    "computer awareness",
  ];
  const englishTopics = [
    "grammar",
    "vocabulary",
    "reading comprehension",
    "sentence correction",
    "english language",
    "comprehension",
    "word swap & rearrangement",
    "sentence rearrangement",
    "match the column",
    "sentence fillers with words",
    "spotting sentence based errors",
    "spotting spelling error detection",
    "synonyms & antonyms",
    "english test",
  ];
  const reasoningTopics = [
    "miscellaneous topics",
    "seating arrangements",
    "puzzles",
  ];
  const aptitudeTopics = [
    "speed math",
    "arithmetic",
    "mensuration",
    "data interpretation",
  ];

  let apiEndpoint;
  if (
    computerTopics.some(
      (ct) =>
        topic.includes(ct.toLowerCase()) || ct.toLowerCase().includes(topic)
    )
  ) {
    apiEndpoint = `/topic-test/computer/all`;
  } else if (
    englishTopics.some(
      (et) =>
        topic.includes(et.toLowerCase()) || et.toLowerCase().includes(topic)
    )
  ) {
    apiEndpoint = `/topic-test/english/all`;
  } else if (
    reasoningTopics.some(
      (rt) =>
        topic.includes(rt.toLowerCase()) || rt.toLowerCase().includes(topic)
    )
  ) {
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

  // Get questions sorted by creation date for current topic and mode
  const getQuestionsForTopicMode = (mode) => {
    return questions
      .filter((q) => {
        const topicMatch =
          q.topic?.toLowerCase().includes(topic.toLowerCase()) ||
          topic.toLowerCase().includes(q.topic?.toLowerCase());
        const modeMatch = q.mode?.toLowerCase() === mode.toLowerCase();
        return topicMatch && modeMatch;
      })
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)); // Sort by creation date
  };

  // Count questions by mode for current topic
  const getQuestionCount = (mode) => {
    return getQuestionsForTopicMode(mode).length;
  };

  useEffect(() => {
    const MODES = ["Easy", "Moderate", "Hard"];
    let isCancelled = false;

    async function loadStatuses() {
      const updates = {};

      await Promise.all(
        MODES.map(async (mode) => {
          const totalQuestions = getQuestionCount(mode);
          const testSetsCount = Math.floor(totalQuestions / 10);
          const remainingQuestions = totalQuestions % 10;
          const maxSets = testSetsCount + (remainingQuestions > 0 ? 1 : 0);

          for (let setIndex = 1; setIndex <= Math.max(1, maxSets); setIndex++) {
            const modeKey = `${mode}-${setIndex}`;

            // Calculate questions available for this test set
            let questionsForThisSet;
            if (setIndex <= testSetsCount) {
              questionsForThisSet = 10;
            } else if (
              setIndex === testSetsCount + 1 &&
              remainingQuestions > 0
            ) {
              questionsForThisSet = remainingQuestions;
            } else {
              questionsForThisSet = 0;
            }

            // If less than 10 questions for this set, show Coming Soon
            if (questionsForThisSet < 10) {
              updates[modeKey] = { label: "Coming Soon" };
              continue;
            }

            // 1) Prefer showing See result if a submitted result exists
            try {
              const { data } = await customFetch.get("/student/latest-result", {
                params: { topic, mode: modeKey },
              });
              if (data?.exists && data?.resultId) {
                updates[modeKey] = {
                  label: "See result",
                  resultId: data.resultId,
                };
                continue;
              }
            } catch (_) {
              // ignore and fall back to local progress check
            }

            // 2) Otherwise, check local progress for Resume
            const saved = localStorage.getItem(progressKey(topic, modeKey));
            if (saved) {
              updates[modeKey] = { label: "Resume" };
            } else {
              // 3) Default to Take test (only when 10 questions available)
              updates[modeKey] = { label: "Take test" };
            }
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

  const handleClick = (modeKey) => {
    const status = statusByMode[modeKey]?.label || "Take test";

    if (status === "Coming Soon") {
      return;
    }

    if (status === "See result") {
      const resultId = statusByMode[modeKey]?.resultId;
      return navigate(`/dashboard/result-page/${topic}`, {
        state: { resultId },
      });
    }
    if (status === "Resume") {
      return navigate(`/exam-page/${topic}`, { state: { mode: modeKey } });
    }
    // Else open start modal
    setSelectedMode(modeKey);
    setIsModelOpen(true);
  };

  const handleStartTest = () => {
    navigate(`/exam-page/${topic}`, {
      state: { mode: selectedMode },
    });
  };

  // Render test boxes for a specific mode
  const renderTestBoxes = (mode) => {
    const totalQuestions = getQuestionCount(mode);
    const testSetsCount = Math.floor(totalQuestions / 10);
    const remainingQuestions = totalQuestions % 10;
    const maxSets = testSetsCount + (remainingQuestions > 0 ? 1 : 0);
    const boxes = [];

    for (let setIndex = 1; setIndex <= Math.max(1, maxSets); setIndex++) {
      const modeKey = `${mode}-${setIndex}`;
      const modeClass = mode.toLowerCase() + "-mode";
      const status = statusByMode[modeKey]?.label || "Take test";
      const isComingSoon = status === "Coming Soon";

      // Calculate question count for this test set
      let questionCount;
      if (setIndex <= testSetsCount) {
        questionCount = 10; // Full sets have 10 questions
      } else if (setIndex === testSetsCount + 1 && remainingQuestions > 0) {
        questionCount = remainingQuestions; // Last set has remaining questions
      } else {
        questionCount = 0; // Coming soon sets
      }

      boxes.push(
        <div key={modeKey} className="test-mode-box">
          <div className="test-box-context">
            <h1>
              {topic.replace("_", " ")} Test - {setIndex}
            </h1>
            <p>
              ques: {questionCount} | Time: 8 mins |
              <span className={modeClass}> {mode.toLowerCase()}</span>
            </p>
          </div>
          <button
            type="submit"
            className={`test-btn ${isComingSoon ? "btn-disabled" : "btn-blue"}`}
            onClick={() => handleClick(modeKey)}
            disabled={isComingSoon}
          >
            {status}
          </button>
        </div>
      );
    }

    return boxes;
  };

  return (
    <Wrapper>
      <TitleSection
        titleText={`${topic.replace("_", " ")} topic test series`}
      />
      <div className="test-mode-section">
        <div className="test-mode-container">
          {renderTestBoxes("Easy")}
          {renderTestBoxes("Moderate")}
          {renderTestBoxes("Hard")}
        </div>
        <Footer />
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
                <p>10</p>
                <p>10</p>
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
