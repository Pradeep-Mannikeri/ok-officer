import React, { useEffect, useRef, useState } from "react";
import Wrapper from "../assets/wrapper/ExamPage";
import { AnswersRadio, BtnNotVisited, MathRenderer } from "../components";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import customFetch from "../utils/customFetch";
import { toast } from "react-toastify";
import {
  useLoaderData,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";

// Timer duration based on exam type
const getTimerDuration = () => {
  const currentPath = typeof window !== "undefined" ? window.location.pathname : "";
  const isSecionalExam = currentPath.includes("sectional-exam");
  return isSecionalExam ? 1500 : 480; // 25 minutes for sectional, 8 minutes for topic
};

const TOTAL_SECONDS = getTimerDuration();

export const examDateLoader = async ({ params }) => {
  // Determine the correct API endpoint based on the topic
  let apiEndpoint;
  const topic = params.topic.toLowerCase();

  // Check if this is a sectional exam by checking the mode parameter
  const currentPath =
    typeof window !== "undefined" ? window.location.pathname : "";
  const isSecionalExam = currentPath.includes("sectional-exam");

  if (isSecionalExam) {
    // Check topic against actual categories for sectional tests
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

    const topicLower = topic.toLowerCase();

    if (
      computerTopics.some(
        (ct) =>
          topicLower.includes(ct.toLowerCase()) ||
          ct.toLowerCase().includes(topicLower)
      )
    ) {
      apiEndpoint = `/sectional-test/sectional-computer/all`;
    } else if (
      englishTopics.some(
        (et) =>
          topicLower.includes(et.toLowerCase()) ||
          et.toLowerCase().includes(topicLower)
      )
    ) {
      apiEndpoint = `/sectional-test/sectional-english/all`;
    } else if (
      reasoningTopics.some(
        (rt) =>
          topicLower.includes(rt.toLowerCase()) ||
          rt.toLowerCase().includes(topicLower)
      )
    ) {
      apiEndpoint = `/sectional-test/sectional-reasoning/all`;
    } else {
      apiEndpoint = `/sectional-test/sectional-aptitude/all`;
    }

  } else {
    // Check topic against actual categories from your database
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

    const topicLower = topic.toLowerCase();

    if (
      computerTopics.some(
        (ct) =>
          topicLower.includes(ct.toLowerCase()) ||
          ct.toLowerCase().includes(topicLower)
      )
    ) {
      apiEndpoint = `/topic-test/computer/all`;
    } else if (
      englishTopics.some(
        (et) =>
          topicLower.includes(et.toLowerCase()) ||
          et.toLowerCase().includes(topicLower)
      )
    ) {
      apiEndpoint = `/topic-test/english/all`;
    } else if (
      reasoningTopics.some(
        (rt) =>
          topicLower.includes(rt.toLowerCase()) ||
          rt.toLowerCase().includes(topicLower)
      )
    ) {
      apiEndpoint = `/topic-test/reasoning/all`;
    } else {
      apiEndpoint = `/topic-test/aptitude/all`;
    }
  }



  const [categoryRes, userResOrError] = await Promise.all([
    customFetch.get(apiEndpoint),
    customFetch
      .get("/student/current-user")
      .catch(() => ({ data: { userName: "Student" } })),
  ]);



  return {
    category: categoryRes.data,
    userName: userResOrError.data?.userName || "Student",
  };
};

const ExamPage = () => {
  const { category, userName } = useLoaderData();
  const location = useLocation();
  const { topic } = useParams();

  // Get mode from state or detect from URL path
  let selectedMode = location.state?.mode;
  if (!selectedMode) {
    const currentPath = window.location.pathname;
    if (currentPath.includes("sectional-exam")) {
      // Default to Easy mode for sectional tests when no mode is specified
      selectedMode = "sectional-Easy";
    } else {
      // Default to Easy mode for topic tests when no mode is specified
      selectedMode = "Easy";
    }
  }
  const navigate = useNavigate();

  const handleSubmitExam = async () => {
    try {
      const payload = {
        topic,
        mode: selectedMode,
        answers: examDataSetup.map((q, idx) => ({
          questionId: q?._id || null,
          selectedLabel: answers[idx]?.label ?? null,
          selectedText: answers[idx]?.text ?? null,
          timeSpentSeconds: questionTimes[idx] || 0,
        })),
        duration: TOTAL_SECONDS - timeLeft,
        // added
        totalTimeSeconds: getTimerDuration(),
        timeLeftSeconds: timeLeft,
        fullTimerFormatted: formatMMSS(timeLeft),
        perQuestionTimers: questionTimes.map((s) => formatMMSS(s || 0)),
      };

      const { data } = await customFetch.post("/student/submit-exam", payload);
      toast.success("Answers submitted");
      navigate(`/dashboard/result-page/${topic}`, {
        state: { resultId: data?.resultId },
      });
    } catch (err) {
      const msg = err?.response?.data?.msg || "Failed to submit answers";
      toast.error(msg);
    }
  };

  // Redirect to /dashboard if user tries to go back
  useEffect(() => {
    const handlePopState = (event) => {
      navigate("/dashboard", { replace: true });
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [navigate]);

  // Auto-reload for computer awareness topics
  useEffect(() => {
    const currentPath = window.location.pathname;
    const isComputerTopic = topic.toLowerCase().includes('computer') || 
                           topic.toLowerCase().includes('languages') || 
                           topic.toLowerCase().includes('software') ||
                           topic.toLowerCase().includes('fundamentals') ||
                           topic.toLowerCase().includes('shortcut') ||
                           topic.toLowerCase().includes('hardware') ||
                           topic.toLowerCase().includes('ms office') ||
                           topic.toLowerCase().includes('internet');
    
    if (isComputerTopic && !sessionStorage.getItem(`reloaded-${topic}`)) {
      sessionStorage.setItem(`reloaded-${topic}`, 'true');
      window.location.reload();
    }
  }, [topic]);

  const questions = Array.isArray(category?.questions)
    ? category.questions
    : [];
  const examDataSetup = selectedMode
    ? (() => {
        // Extract base mode and test set number from selectedMode (e.g., "Easy-1" -> "Easy", 1)
        const modeMatch = selectedMode.match(/^(.*?)-(\d+)$/);
        const baseMode = modeMatch ? modeMatch[1] : selectedMode;
        const testSetNumber = modeMatch ? parseInt(modeMatch[2]) : 1;
        
        // Remove 'sectional-' prefix if present
        const cleanMode = baseMode.replace("sectional-", "");
        
        // Get questions sorted by creation date for topic and mode
        const filteredQuestions = questions
          .filter((q) => {
            const topicMatch =
              q.topic?.toLowerCase().includes(topic.toLowerCase()) ||
              topic.toLowerCase().includes(q.topic?.toLowerCase());
            const modeMatch = q.mode?.toLowerCase() === cleanMode.toLowerCase();
            return topicMatch && modeMatch;
          })
          .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)); // Sort by creation date
        
        // Determine questions per test set based on exam type
        const currentPath = window.location.pathname;
        const isSecionalExam = currentPath.includes("sectional-exam");
        const questionsPerSet = isSecionalExam ? 30 : 10;
        
        // Select questions for the specific test set based on creation order
        const startIndex = (testSetNumber - 1) * questionsPerSet;
        const endIndex = startIndex + questionsPerSet;
        return filteredQuestions.slice(startIndex, endIndex);
      })()
    : [];



  const [showButtons, setShowButtons] = useState(true);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(TOTAL_SECONDS); // Timer in seconds (10 minutes)
  const [questionStatus, setQuestionStatus] = useState([]);
  const [questionTimes, setQuestionTimes] = useState([]);
  const hasSubmittedRef = useRef(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [isTimeOver, setIsTimeOver] = useState(false);
  const [isProgressLoaded, setIsProgressLoaded] = useState(false); // Track if progress is loaded
  const progressKey = `examProgress:${topic}:${selectedMode}`;

  const currentQuestion = examDataSetup[currentQuestionIndex];

  const handleAnswerChange = (isChecked, option) => {
    setAnswers((prevAnswers) => {
      if (isChecked) {
        return { ...prevAnswers, [currentQuestionIndex]: option }; // Select the option
      } else {
        const newAnswers = { ...prevAnswers };
        delete newAnswers[currentQuestionIndex]; // Deselect the option
        return newAnswers;
      }
    });

    setQuestionStatus((prevStatus) => {
      const newStatus = [...prevStatus];
      newStatus[currentQuestionIndex] = isChecked
        ? "answered"
        : "color-btn-type-two"; // Update status
      return newStatus;
    });
  };

  const handleMarkForReview = () => {
    setQuestionStatus((prevStatus) => {
      const newStatus = [...prevStatus];
      newStatus[currentQuestionIndex] = "marks-as-review"; // Mark the current question as "marks-as-review"
      return newStatus;
    });
  };

  const handleQuestionChange = (newIndex) => {
    // Check if the current question is unanswered
    if (!answers[currentQuestionIndex]) {
      setQuestionStatus((prevStatus) => {
        const newStatus = [...prevStatus];
        newStatus[currentQuestionIndex] = "color-btn-type-two"; // Mark as "Not Answered"
        return newStatus;
      });
    }

    // Move to the new question
    setCurrentQuestionIndex(newIndex);
  };

  const handleNextButtonClick = () => {
    // Check if the current question is unanswered
    if (!answers[currentQuestionIndex]) {
      setQuestionStatus((prevStatus) => {
        const newStatus = [...prevStatus];
        newStatus[currentQuestionIndex] = "color-btn-type-two"; // Mark as "Not Answered"
        return newStatus;
      });
    }

    // Move to the next question
    if (currentQuestionIndex < examDataSetup.length - 1) {
      setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
    }
  };

  useEffect(() => {
    // Only start timer after progress is loaded
    if (!isProgressLoaded) return;

    const timer = setInterval(() => {
      setTimeLeft((prevTime) => (prevTime > 0 ? prevTime - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [isProgressLoaded]);

  // Per-question time tracker
  useEffect(() => {
    if (isTimeOver || !isProgressLoaded) return;
    const intervalId = setInterval(() => {
      setQuestionTimes((prev) => {
        const next = [...prev];
        next[currentQuestionIndex] = (next[currentQuestionIndex] || 0) + 1;
        return next;
      });
    }, 1000);
    return () => clearInterval(intervalId);
  }, [currentQuestionIndex, isTimeOver, isProgressLoaded]);

  useEffect(() => {
    if (timeLeft === 0 && !hasSubmittedRef.current) {
      hasSubmittedRef.current = true;
      setIsTimeOver(true);
      setShowSubmitModal(true); // Show modal automatically when time is over
    }
  }, [timeLeft]);

  // Load saved progress (if any)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(progressKey);
      if (!raw) {
        // No saved progress, initialize with defaults
        setQuestionStatus(
          Array(examDataSetup.length).fill("color-btn-type-three")
        );
        setQuestionTimes(Array(examDataSetup.length).fill(0));
        setIsProgressLoaded(true);
        return;
      }
      const parsed = JSON.parse(raw);
      if (parsed && parsed.topic === topic && parsed.mode === selectedMode) {
        if (
          Array.isArray(parsed.questionStatus) &&
          parsed.questionStatus.length === examDataSetup.length
        ) {
          setQuestionStatus(parsed.questionStatus);
        } else {
          setQuestionStatus(
            Array(examDataSetup.length).fill("color-btn-type-three")
          );
        }
        if (
          Array.isArray(parsed.questionTimes) &&
          parsed.questionTimes.length === examDataSetup.length
        ) {
          setQuestionTimes(parsed.questionTimes);
        } else {
          setQuestionTimes(Array(examDataSetup.length).fill(0));
        }
        if (typeof parsed.currentQuestionIndex === "number") {
          setCurrentQuestionIndex(
            Math.min(
              Math.max(parsed.currentQuestionIndex, 0),
              Math.max(examDataSetup.length - 1, 0)
            )
          );
        }
        if (typeof parsed.timeLeft === "number") {
          setTimeLeft(Math.max(parsed.timeLeft, 0));
        }
        if (parsed.answers && typeof parsed.answers === "object") {
          setAnswers(parsed.answers);
        }
      } else {
        // Saved progress doesn't match current topic/mode, initialize with defaults
        setQuestionStatus(
          Array(examDataSetup.length).fill("color-btn-type-three")
        );
        setQuestionTimes(Array(examDataSetup.length).fill(0));
      }
      setIsProgressLoaded(true); // Mark progress as loaded
    } catch (_) {
      // ignore parse errors, initialize with defaults
      setQuestionStatus(
        Array(examDataSetup.length).fill("color-btn-type-three")
      );
      setQuestionTimes(Array(examDataSetup.length).fill(0));
      setIsProgressLoaded(true);
    }
  }, [progressKey, examDataSetup.length, topic, selectedMode]);

  // Persist progress frequently
  useEffect(() => {
    if (!isProgressLoaded) return; // Don't persist until progress is loaded

    const data = {
      topic,
      mode: selectedMode,
      currentQuestionIndex,
      timeLeft,
      answers,
      questionStatus,
      questionTimes,
    };
    try {
      localStorage.setItem(progressKey, JSON.stringify(data));
    } catch (_) {
      // storage may fail; ignore
    }
  }, [
    progressKey,
    topic,
    selectedMode,
    currentQuestionIndex,
    timeLeft,
    answers,
    questionStatus,
    questionTimes,
    isProgressLoaded,
  ]);

  const formatTime = (seconds) => {
    const hrs = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const secs = String(seconds % 60).padStart(2, "0");
    return `${hrs}:${mins}:${secs}`;
  };

  // added
  const formatMMSS = (seconds) => {
    const mins = String(Math.floor((seconds || 0) / 60)).padStart(2, "0");
    const secs = String((seconds || 0) % 60).padStart(2, "0");
    return `${mins}:${secs}`;
  };

  // Summary counts for the confirmation modal
  const totalQuestions = examDataSetup.length;
  const answeredCount = Object.keys(answers).length;
  const notAnsweredCount = Math.max(totalQuestions - answeredCount, 0);

  return (
    <Wrapper>
      {/* Question and Full length timer starts here */}
      <div className="title-with-timer">
        <div className="title-container">
          <h2>{currentQuestion?.topic} topic test</h2>
          <div className="full-test-timer">
            <span>Timer Left</span>
            <span>|</span>
            <span>{formatTime(timeLeft)}</span>
          </div>
        </div>
      </div>

      {/* Question and Question Timer and marks starts here */}
      <div className="question-numbers">
        <div className="question-container">
          <div className="q-number">
            <span>Q: </span>
            <span>
              {currentQuestionIndex + 1} | {examDataSetup.length}
            </span>
          </div>
          <div className="q-timer-marks">
            <div className="q-timer">
              <span>Qn. Time</span>
              <span>|</span>
              <span>
                {(() => {
                  const seconds = questionTimes[currentQuestionIndex] || 0;
                  const mins = String(Math.floor(seconds / 60)).padStart(
                    2,
                    "0"
                  );
                  const secs = String(seconds % 60).padStart(2, "0");
                  return `${mins}:${secs}`;
                })()}
              </span>
            </div>
            <div className="q-marks">
              <span>marks</span>
              <span>+1.00</span>
              <span>|</span>
              <span>-0.25</span>
            </div>
          </div>
        </div>
      </div>

      {/* Question and Answer Will Starts Here */}
      <div className="question-and-answer">
        <div className="que-ans-container">
          <div className="question-section">
            <h2>Read the question carefully and select the answer</h2>
            <div>
              {currentQuestion ? (
                <>
                  {currentQuestion.questionText_1 && (
                    <MathRenderer>{currentQuestion.questionText_1}</MathRenderer>
                  )}
                  {currentQuestion.questionText_2 && <br />}
                  {currentQuestion.questionText_2 && (
                    <MathRenderer>{currentQuestion.questionText_2}</MathRenderer>
                  )}
                  {currentQuestion.questionText_3 && <br />}
                  {currentQuestion.questionText_3 && (
                    <MathRenderer>{currentQuestion.questionText_3}</MathRenderer>
                  )}
                </>
              ) : (
                "Loading..."
              )}
            </div>
            {/* Show Cloudinary images if present */}
            {currentQuestion?.question_image &&
              currentQuestion.question_image.length > 0 &&
              currentQuestion.question_image.map(
                (img, idx) =>
                  img && (
                    <img
                      key={idx}
                      src={img}
                      alt={`Question ${idx + 1}`}
                      style={{
                        maxWidth: "100%",
                        height: "auto",
                        marginTop: "10px",
                      }}
                    />
                  )
              )}
          </div>
          <div className="answer-section">
            <h2>Select answer carefully the timer is given above</h2>
            {currentQuestion && currentQuestion.options ? (
              currentQuestion.options.map((option, index) => (
                <AnswersRadio
                  key={option._id || index}
                  name="answer"
                  labelText={`${option.label})`}
                  optionText={option.text}
                  checked={
                    answers[currentQuestionIndex]?.label === option.label
                  }
                  onChange={(isChecked) =>
                    handleAnswerChange(isChecked, option)
                  }
                />
              ))
            ) : (
              <p>Loading options...</p>
            )}
          </div>
        </div>
      </div>

      {/* Buttons Prev Next And Marked */}
      <div className="next-prev-buttons-section">
        <div className="next-prev-buttons-container">
          <button
            type="submit"
            className="button btn-blue"
            onClick={() =>
              setCurrentQuestionIndex((preIndex) =>
                preIndex > 0 ? preIndex - 1 : preIndex
              )
            }
            disabled={currentQuestionIndex === 0}
          >
            prev
          </button>
          <button
            type="submit"
            className="button btn-blue"
            onClick={handleMarkForReview}
          >
            Mark for review
          </button>
          <button
            type="submit"
            className="button btn-blue"
            onClick={handleNextButtonClick}
            disabled={currentQuestionIndex === examDataSetup.length - 1}
          >
            Next
          </button>
        </div>
      </div>

      {/* Question and Answer Section Ends */}
      <div className={showButtons ? `menu-section` : `menu-section-close`}>
        <button
          type="button"
          onClick={() => setShowButtons(!showButtons)}
          className="menu-moment-btn"
        >
          {showButtons ? <IoIosArrowBack /> : <IoIosArrowForward />}
        </button>
        <div className="menu-section-container">
          <div className="user-name-section">
            <div className="user-img">
              <svg
                stroke="currentColor"
                fill="currentColor"
                strokeWidth="0"
                version="1"
                viewBox="0 0 48 48"
                enableBackground="new 0 0 48 48"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
              >
                <polygon
                  fill="#FF9800"
                  points="24,37 19,31 19,25 29,25 29,31"
                ></polygon>
                <g fill="#FFA726">
                  <circle cx="33" cy="19" r="2"></circle>
                  <circle cx="15" cy="19" r="2"></circle>
                </g>
                <path
                  fill="#FFB74D"
                  d="M33,13c0-7.6-18-5-18,0c0,1.1,0,5.9,0,7c0,5,4,9,9,9s9-4,9-9C33,18.9,33,14.1,33,13z"
                ></path>
                <path
                  fill="#424242"
                  d="M24,4c-6.1,0-10,4.9-10,11c0,0.8,0,2.3,0,2.3l2,1.7v-5l12-4l4,4v5l2-1.7c0,0,0-1.5,0-2.3c0-4-1-8-6-9l-1-2 H24z"
                ></path>
                <g fill="#784719">
                  <circle cx="28" cy="19" r="1"></circle>
                  <circle cx="20" cy="19" r="1"></circle>
                </g>
                <polygon fill="#fff" points="24,43 19,31 24,32 29,31"></polygon>
                <polygon
                  fill="#D32F2F"
                  points="23,35 22.3,39.5 24,43.5 25.7,39.5 25,35 26,34 24,32 22,34"
                ></polygon>
                <path
                  fill="#546E7A"
                  d="M29,31L29,31l-5,12l-5-12c0,0-11,2-11,13h32C40,33,29,31,29,31z"
                ></path>
              </svg>
            </div>
            <div className="user-name">{userName}</div>
          </div>
          <div className="button-types">
            <div className="button-answered1">
              <button className="btn-style">
                {
                  questionStatus.filter((status) => status === "answered")
                    .length
                }
              </button>{" "}
              <span>answered</span>
            </div>
            <div className="button-answered2">
              <button className="btn-style">
                {
                  questionStatus.filter(
                    (status) => status === "color-btn-type-two"
                  ).length
                }
              </button>{" "}
              <span>not answered</span>
            </div>
            <div className="button-answered3">
              <button className="btn-style">
                {
                  questionStatus.filter(
                    (status) => status === "color-btn-type-three"
                  ).length
                }
              </button>{" "}
              <span>not visited</span>
            </div>
            <div className="button-answered4">
              <button className="btn-style">
                {
                  questionStatus.filter(
                    (status) => status === "marks-as-review"
                  ).length
                }
              </button>
              <span>mark as review</span>
            </div>
          </div>

          <div className="buttons-section">
            <div className="buttons-container">
              {examDataSetup.map((_, index) => (
                <BtnNotVisited
                  key={index}
                  numbers={index + 1}
                  onClick={() => handleQuestionChange(index)}
                  className={questionStatus[index] || "color-btn-type-three"} // Dynamically set the className based on the question's status
                  active={currentQuestionIndex === index} // Highlight the active question
                />
              ))}
            </div>
          </div>

          <div className="submit-container">
            <button
              type="button"
              onClick={() => setShowSubmitModal(true)}
              className="submit-button btn-submit-type"
            >
              submit
            </button>
          </div>
        </div>
      </div>

      {/* Submit confirmation modal */}
      {showSubmitModal && (
        <div
          className="modal-overlay"
          onClick={() => {
            if (!isTimeOver) setShowSubmitModal(false);
          }}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Submit Test</h3>
            </div>
            <div className="modal-body">
              <div className="modal-topic">Topic: {topic}</div>
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-label">Total Questions</div>
                  <div className="stat-value">{totalQuestions}</div>
                </div>
                <div className="stat-card success">
                  <div className="stat-label">Answered</div>
                  <div className="stat-value">{answeredCount}</div>
                </div>
                <div className="stat-card warning">
                  <div className="stat-label">Not Answered</div>
                  <div className="stat-value">{notAnsweredCount}</div>
                </div>
              </div>
              <p className="confirm-text">
                {isTimeOver
                  ? "Your given time is over. Please click Yes to submit the test and view your result."
                  : "Are you sure you want to submit the test?"}
              </p>
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  if (!isTimeOver) setShowSubmitModal(false);
                }}
                disabled={isTimeOver}
              >
                No
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  try {
                    localStorage.removeItem(progressKey);
                  } catch (_) {}
                  handleSubmitExam();
                }}
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}
    </Wrapper>
  );
};

export default ExamPage;
