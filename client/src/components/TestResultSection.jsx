import React, { useEffect, useState } from "react";
import TitleSection from "./TitleSection";
import { Link, useNavigate, useParams } from "react-router-dom";
import customFetch from "../utils/customFetch"; // [edit] add

const TestResultSection = ({ titleText, resultId }) => {
  const { topic } = useParams();
  const navigate = useNavigate();
  // [edit]
  const [metrics, setMetrics] = useState({
    rank: 0,
    total_students: 0,
    score: 0,
    cutoff: 0,
    correct: 0,
    incorrect: 0,
    accuracy: 0,
    percentile: 0,
    total_questions: 0,
    attempted: 0,
    max_score: 0,
  });
  const [serverTopic, setServerTopic] = useState(null);
  const [serverMode, setServerMode] = useState(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        if (!resultId) return;
        const { data } = await customFetch.get("/student/result-metrics", {
          params: { resultId },
        });
        if (active && data?.metrics) {
          setMetrics(data.metrics);
          setServerTopic(data?.topic || null);
          setServerMode(data?.mode || null);
        }
      } catch (_) {}
    };
    load();
    return () => {
      active = false;
    };
  }, [resultId]);

  return (
    <>
      <TitleSection titleText={titleText || (serverMode ? `${topic} ${serverMode}` : topic)} />
      <div className="result-section">
        <div className="result-container">
          {(() => {
            const isSuccess = Number(metrics.score) >= Number(metrics.cutoff);
            return (
              <p className={isSuccess ? "green" : "red"}>
                {isSuccess
                  ? "Congratulations, you have reached the desired cut-off!"
                  : "Sorry, you have not reached the desired cut-off! You need little more practice"}
              </p>
            );
          })()}
          <div className="rank-score-cut-btn">
            <div className="rank-score-cut-btn-container">
              <div className="ranks">
                <span className="red-color-text">Rank</span>
                <span className="number-text">
                  {metrics.rank} / {metrics.total_students}
                </span>
              </div>
              <div className="ranks">
                <span className="red-color-text">Score</span>
                <span className="number-text">
                  {Number(metrics.score).toFixed(2)} / {metrics.max_score}
                </span>
              </div>
              <div className="ranks">
                <span className="red-color-text">Cut-Off</span>
                <span className="number-text">
                  {Number(metrics.cutoff).toFixed(2)} / {metrics.max_score}
                </span>
              </div>
              <div className="ranks-button">
                <Link
                  className="btn"
                  to={serverMode?.startsWith('sectional-') ? `/sectional-answers/${topic}` : `/answers/${topic}`}
                  state={{ mode: serverMode, resultId }}
                >
                  Answers
                </Link>
                <button
                  type="button"
                  className="btn"
                  onClick={async () => {
                    const effectiveTopic = topic || serverTopic;
                    const effectiveMode = serverMode || null;
                    try {
                      await customFetch.delete("/student/clear-results", {
                        params: { topic: effectiveTopic, mode: effectiveMode },
                      });
                    } catch (_) {}
                    try {
                      if (effectiveTopic && effectiveMode) {
                        localStorage.removeItem(
                          `examProgress:${effectiveTopic}:${effectiveMode}`
                        );
                      }
                    } catch (_) {}
                    if (effectiveMode) {
                      const examRoute = effectiveMode.startsWith('sectional-') 
                        ? `/sectional-exam-page/${effectiveTopic}` 
                        : `/exam-page/${effectiveTopic}`;
                      navigate(examRoute, {
                        state: { mode: effectiveMode },
                      });
                    } else {
                      navigate(`/dashboard/test-mode/${effectiveTopic}`);
                    }
                  }}
                >
                  Re-Attempt
                </button>
              </div>
            </div>
          </div>
          <div className="rank-score-cut-btn">
            <div className="rank-score-cut-btn-container">
              <div className="second-box">
                <span className="box-title">Correct</span>
                <span className="box-num">{metrics.correct}</span>
              </div>
              <div className="second-box">
                <span className="box-title">Incorrect</span>
                <span className="box-num">{metrics.incorrect}</span>
              </div>
              <div className="second-box">
                <span className="box-title">Accuracy</span>
                <span className="box-num">
                  {Number(metrics.accuracy).toFixed(2)}%
                </span>
              </div>
              <div className="second-box">
                <span className="box-title">Percentile</span>
                <span className="box-num">
                  {Number(metrics.percentile).toFixed(2)}%
                </span>
              </div>
            </div>
          </div>

          <div className="rank-score-cut-btn">
            <div className="rank-score-cut-btn-container">
              <div className="second-box2">
                <span className="box-title">Questions</span>
                <span className="box-num">{metrics.total_questions}</span>
              </div>
              <div className="second-box2">
                <span className="box-title">Answered</span>
                <span className="box-num">{metrics.attempted}</span>
              </div>
              <div className="second-box2">
                <span className="box-title">Correct</span>
                <span className="box-num">{metrics.correct}</span>
              </div>
              <div className="second-box2">
                <span className="box-title">Incorrect</span>
                <span className="box-num">{metrics.incorrect}</span>
              </div>
              <div className="second-box2">
                <span className="box-title">Attempted</span>
                <span className="box-num">{metrics.attempted}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TestResultSection;
