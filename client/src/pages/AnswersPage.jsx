import React, { useEffect, useRef, useState } from "react";
import Wrapper from "../assets/wrapper/AnswerPage";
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

const TOTAL_SECONDS = 480; // 8 minutes for topic tests

export const examDateLoader = async ({ params }) => {
  try {
    // Determine the correct API endpoint based on the topic
    let apiEndpoint;
    const topic = params.topic.toLowerCase();

    // Check if this is a sectional exam by checking the current URL
    const currentPath =
      typeof window !== "undefined" ? window.location.pathname : "";
    const isSecionalExam = currentPath.includes("sectional-answers");

    if (isSecionalExam) {
      // Check topic against actual categories for sectional tests
      const computerTopics = ["fundamentals of computer", "computer languages & software", "ms office & its application", "internet & network", "computer shortcut keys", "computer awareness"];
      const englishTopics = ["grammar", "vocabulary", "reading comprehension", "sentence correction", "english language", "comprehension", "word swap & rearrangement", "sentence rearrangement", "match the column", "sentence fillers with words", "spotting sentence based errors", "spotting spelling error detection", "synonyms & antonyms", "english test"];
      const reasoningTopics = ["miscellaneous topics", "seating arrangements", "puzzles"];
      const aptitudeTopics = ["speed math", "arithmetic", "mensuration", "data interpretation"];
      
      const topicLower = topic.toLowerCase();
      
      if (computerTopics.some(ct => topicLower.includes(ct.toLowerCase()) || ct.toLowerCase().includes(topicLower))) {
        apiEndpoint = `/sectional-test/sectional-computer/all`;
      } else if (englishTopics.some(et => topicLower.includes(et.toLowerCase()) || et.toLowerCase().includes(topicLower))) {
        apiEndpoint = `/sectional-test/sectional-english/all`;
      } else if (reasoningTopics.some(rt => topicLower.includes(rt.toLowerCase()) || rt.toLowerCase().includes(topicLower))) {
        apiEndpoint = `/sectional-test/sectional-reasoning/all`;
      } else {
        apiEndpoint = `/sectional-test/sectional-aptitude/all`;
      }
    } else if (
      topic.includes("computer") ||
      topic.includes("shortcut") ||
      topic.includes("hardware") ||
      topic.includes("software") ||
      topic.includes("ms office") ||
      topic.includes("internet") ||
      topic.includes("fundamentals") ||
      topic.includes("languages")
    ) {
      apiEndpoint = `/topic-test/computer/all`;
    } else if (
      topic.includes("grammar") ||
      topic.includes("vocabulary") ||
      topic.includes("comprehension") ||
      topic.includes("english") ||
      topic.includes("sentence") ||
      topic.includes("word") ||
      topic.includes("spelling") ||
      topic.includes("synonym") ||
      topic.includes("antonym") ||
      topic.includes("rearrangement") ||
      topic.includes("fillers") ||
      topic.includes("error")
    ) {
      apiEndpoint = `/topic-test/english/all`;
    } else if (
      topic.includes("reasoning") ||
      topic.includes("puzzle") ||
      topic.includes("seating") ||
      topic.includes("arrangement") ||
      topic.includes("miscellaneous")
    ) {
      apiEndpoint = `/topic-test/reasoning/all`;
    } else {
      apiEndpoint = `/topic-test/aptitude/all`;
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
  } catch (error) {
    console.error("Error in examDateLoader:", error);
    return {
      category: { questions: [] },
      userName: "Student",
    };
  }
};

const AnswersPage = () => {
  const { category, userName } = useLoaderData();
  const location = useLocation();
  const selectedMode = location.state?.mode;
  const resultId = location.state?.resultId;
  const { topic } = useParams();
  const navigate = useNavigate();

  // Define examDataSetup first
  const questions = Array.isArray(category?.questions)
    ? category.questions
    : [];

  console.log("=== ANSWERS PAGE DEBUG ===");
  console.log("Topic:", topic);
  console.log("Selected Mode:", selectedMode);
  console.log("Total questions loaded:", questions.length);
  console.log(
    "Sample questions:",
    questions
      .slice(0, 2)
      .map((q) => ({ topic: q.topic, mode: q.mode, category: q.category }))
  );

  const examDataSetup = (() => {
    if (!selectedMode) return [];
    
    // Extract base mode and test set number from selectedMode (e.g., "Easy-1" -> "Easy", 1)
    const modeMatch = selectedMode.match(/^(.*?)-(\d+)$/);
    const baseMode = modeMatch ? modeMatch[1] : selectedMode;
    const testSetNumber = modeMatch ? parseInt(modeMatch[2]) : 1;
    
    // Remove 'sectional-' prefix if present
    const cleanMode = baseMode.replace("sectional-", "");
    
    // Filter and sort questions by topic, mode, and creation date
    const filteredQuestions = questions
      .filter((q) => {
        const currentPath = window.location.pathname;
        const isSecionalExam = currentPath.includes("sectional-answers");

        let topicMatch = false;
        if (isSecionalExam) {
          // For sectional tests, match topic words more flexibly
          const topicWords = topic.toLowerCase().split(/[\s&]+/);
          const qTopicWords = (q.topic || "").toLowerCase().split(/[\s&]+/);
          topicMatch = topicWords.some((word) =>
            qTopicWords.some(
              (qWord) => qWord.includes(word) || word.includes(qWord)
            )
          );
        } else {
          topicMatch =
            q.topic?.toLowerCase().includes(topic.toLowerCase()) ||
            topic.toLowerCase().includes(q.topic?.toLowerCase());
        }

        const modeMatch = q.mode?.toLowerCase() === cleanMode.toLowerCase();
        
        console.log(
          `Filtering: ${q.topic} (${q.mode}) vs ${topic} (${cleanMode}) - Topic: ${topicMatch}, Mode: ${modeMatch}`
        );
        return topicMatch && modeMatch;
      })
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)); // Sort by creation date
    
    // Determine questions per test set based on exam type
    const currentPath = window.location.pathname;
    const isSecionalExam = currentPath.includes("sectional-answers");
    const questionsPerSet = isSecionalExam ? 30 : 10;
    
    // Select questions for the specific test set
    const startIndex = (testSetNumber - 1) * questionsPerSet;
    const endIndex = startIndex + questionsPerSet;
    return filteredQuestions.slice(startIndex, endIndex);
  })();

  console.log("Filtered questions for answers:", examDataSetup.length);

  // State for exam result data
  const [examResult, setExamResult] = useState(null);
  const [correctAnswers, setCorrectAnswers] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [showButtons, setShowButtons] = useState(true);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [questionStatus, setQuestionStatus] = useState([]);
  const [questionTimes, setQuestionTimes] = useState([]);
  const [totalTimeTaken, setTotalTimeTaken] = useState(0);

  // Check if required data is available
  useEffect(() => {
    if (!resultId || !selectedMode) {
      toast.error("Missing exam data. Please go back to results page.");
      navigate("/dashboard", { replace: true });
      return;
    }
  }, [resultId, selectedMode, navigate]);

  // Load exam result data
  useEffect(() => {
    const loadExamResult = async () => {
      if (!resultId) {
        setIsLoading(false);
        return;
      }

      // Check if this is a sectional exam
      const currentPath =
        typeof window !== "undefined" ? window.location.pathname : "";
      const isSecionalExam = currentPath.includes("sectional-answers");

      try {
        // Get the exam result
        const { data: resultData } = await customFetch.get(
          "/student/exam-result",
          {
            params: { resultId },
          }
        );

        if (resultData?.result) {
          setExamResult(resultData.result);
          setTotalTimeTaken(resultData.result.duration || 0);

          // Set user answers
          const userAnswers = {};
          resultData.result.answers?.forEach((answer, index) => {
            if (answer.selectedLabel) {
              userAnswers[index] = {
                label: answer.selectedLabel,
                text: answer.selectedText,
              };
            }
          });
          setAnswers(userAnswers);

          // Set question times
          const times =
            resultData.result.perQuestionTimers?.map((timeStr) => {
              const [mins, secs] = timeStr.split(":").map(Number);
              return mins * 60 + secs;
            }) || Array(examDataSetup.length).fill(0);
          setQuestionTimes(times);

          // Get correct answers for all questions
          const questionIds = examDataSetup.map((q) => q._id);
          if (questionIds.length === 0) {
            console.log("No questions found, skipping correct answers fetch");
            setCorrectAnswers({});
            return;
          }

          const questionsEndpoint = isSecionalExam
            ? "/sectional-test/questions"
            : "/topic-test/questions";
          const { data: questionsData } = await customFetch.get(
            questionsEndpoint,
            {
              params: { questionIds: questionIds.join(",") },
            }
          );

          const correctMap = {};
          questionsData?.questions?.forEach((q) => {
            const index = examDataSetup.findIndex(
              (examQ) => examQ._id === q._id
            );
            if (index !== -1) {
              correctMap[index] = q.correctAnswer;
            }
          });
          setCorrectAnswers(correctMap);

          // Set question status based on answers
          const status = examDataSetup.map((_, index) => {
            const userAnswer = userAnswers[index];
            const correctAnswer = correctMap[index];

            if (!userAnswer) {
              return "color-btn-type-three"; // Not visited
            } else if (userAnswer.label === correctAnswer) {
              return "answered"; // Correct answer
            } else {
              return "color-btn-type-two"; // Wrong answer
            }
          });
          setQuestionStatus(status);
        }
      } catch (error) {
        console.error("Error loading exam result:", error);
        toast.error("Failed to load exam result");
      } finally {
        setIsLoading(false);
      }
    };

    loadExamResult();
  }, [resultId, examDataSetup.length]);

  // Redirect to result page if user tries to go back
  useEffect(() => {
    const handlePopState = (event) => {
      navigate(`/dashboard/result-page/${topic}`, {
        state: { resultId },
        replace: true,
      });
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [navigate, topic, resultId]);

  const currentQuestion = examDataSetup[currentQuestionIndex];

  const handleQuestionChange = (newIndex) => {
    setCurrentQuestionIndex(newIndex);
  };

  const formatTime = (seconds) => {
    const hrs = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const secs = String(seconds % 60).padStart(2, "0");
    return `${hrs}:${mins}:${secs}`;
  };

  const formatMMSS = (seconds) => {
    const mins = String(Math.floor((seconds || 0) / 60)).padStart(2, "0");
    const secs = String((seconds || 0) % 60).padStart(2, "0");
    return `${mins}:${secs}`;
  };

  // Summary counts for the sidebar
  const totalQuestions = examDataSetup.length;
  const answeredCount = questionStatus.filter(
    (status) => status === "answered"
  ).length;
  const notAnsweredCount = questionStatus.filter(
    (status) => status === "color-btn-type-two"
  ).length;
  const notVisitedCount = questionStatus.filter(
    (status) => status === "color-btn-type-three"
  ).length;

  if (isLoading || !resultId || !selectedMode) {
    return (
      <Wrapper>
        <div style={{ textAlign: "center", padding: "50px" }}>
          <h2>Loading exam answers...</h2>
        </div>
      </Wrapper>
    );
  }

  return (
    <Wrapper>
      {/* Question and Total time taken starts here */}
      <div className="title-with-timer">
        <div className="title-container">
          <h2>{currentQuestion?.topic} topic test - Answers</h2>
          <div className="full-test-timer">
            <span>Total Time Taken</span>
            <span>|</span>
            <span>{formatTime(totalTimeTaken)}</span>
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
              <span>Time Taken</span>
              <span>|</span>
              <span>
                {formatMMSS(questionTimes[currentQuestionIndex] || 0)}
              </span>
            </div>
            <div className="q-marks">
              <span>Status</span>
              <span
                style={{
                  color:
                    questionStatus[currentQuestionIndex] === "answered"
                      ? "green"
                      : questionStatus[currentQuestionIndex] ===
                        "color-btn-type-two"
                      ? "red"
                      : "orange",
                }}
              >
                {questionStatus[currentQuestionIndex] === "answered"
                  ? "Correct"
                  : questionStatus[currentQuestionIndex] ===
                    "color-btn-type-two"
                  ? "Wrong"
                  : "Not Attempted"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Question and Answer Will Starts Here */}
      <div className="question-and-answer">
        <div className="que-ans-container">
          <div className="question-section">
            <h2>Question {currentQuestionIndex + 1}</h2>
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
            <h2>Your Answer vs Correct Answer</h2>
            {currentQuestion && currentQuestion.options ? (
              currentQuestion.options.map((option, index) => {
                const isUserAnswer =
                  answers[currentQuestionIndex]?.label === option.label;
                const isCorrectAnswer =
                  correctAnswers[currentQuestionIndex] === option.label;
                const userAnswer = answers[currentQuestionIndex];
                const correctAnswer = correctAnswers[currentQuestionIndex];

                let optionStyle = {};
                let statusText = "";

                if (isUserAnswer && isCorrectAnswer) {
                  optionStyle = {
                    backgroundColor: "#d4edda",
                    border: "2px solid #28a745",
                  };
                  statusText = "✓ Your Answer (Correct)";
                } else if (isUserAnswer && !isCorrectAnswer) {
                  optionStyle = {
                    backgroundColor: "#f8d7da",
                    border: "2px solid #dc3545",
                  };
                  statusText = "✗ Your Answer (Wrong)";
                } else if (isCorrectAnswer) {
                  optionStyle = {
                    backgroundColor: "#d4edda",
                    border: "2px solid #28a745",
                  };
                  statusText = "✓ Correct Answer";
                }

                return (
                  <div
                    key={option._id || index}
                    style={{ marginBottom: "10px" }}
                  >
                    <div
                      style={{
                        padding: "10px",
                        border: "1px solid #ddd",
                        borderRadius: "5px",
                        ...optionStyle,
                      }}
                    >
                      <strong>{option.label})</strong> <MathRenderer>{option.text}</MathRenderer>
                    </div>
                  </div>
                );
              })
            ) : (
              <p>Loading options...</p>
            )}

            {!answers[currentQuestionIndex] && (
              <div
                style={{
                  padding: "10px",
                  backgroundColor: "#fff3cd",
                  border: "1px solid #ffeaa7",
                  borderRadius: "5px",
                  marginTop: "10px",
                }}
              >
                <strong>You did not attempt this question</strong>
              </div>
            )}
            <div className="explanation-section">
              {/* Display all explanations and images from DB for the current question */}
              {[...Array(10)].map((_, i) => {
                // Get explanation text and image for this index
                const explanation =
                  currentQuestion && currentQuestion[`explanation${i + 1}`];
                const image =
                  currentQuestion &&
                  Array.isArray(currentQuestion.explanation_image)
                    ? currentQuestion.explanation_image[i]
                    : undefined;
                if (!explanation && !image) return null;
                return (
                  <div className="explanation-container" key={i}>
                    <div className="explain-text">
                      <h3>Explanation {i + 1}</h3>
                    </div>
                    {explanation && <MathRenderer>{explanation}</MathRenderer>}
                    {image && (
                      <img
                        src={image}
                        alt={`Explanation ${i + 1}`}
                        style={{
                          maxWidth: "100%",
                          height: "auto",
                          marginTop: "10px",
                        }}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Buttons Prev Next */}
      <div className="next-prev-buttons-section">
        <div className="next-prev-buttons-container">
          <button
            type="button"
            className="button btn-blue"
            onClick={() => {
              if (currentQuestionIndex === 0) {
                navigate(`/dashboard/result-page/${topic}`, {
                  state: { resultId },
                });
              } else {
                setCurrentQuestionIndex((preIndex) => preIndex - 1);
              }
            }}
          >
            {currentQuestionIndex === 0 ? "Back" : "Previous"}
          </button>
          <button
            type="button"
            className="button btn-blue"
            onClick={() =>
              setCurrentQuestionIndex((nextIndex) =>
                nextIndex < examDataSetup.length - 1 ? nextIndex + 1 : nextIndex
              )
            }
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
              <button className="btn-style">{answeredCount}</button>{" "}
              <span>correct</span>
            </div>
            <div className="button-answered2">
              <button className="btn-style">{notAnsweredCount}</button>{" "}
              <span>wrong</span>
            </div>
            <div className="button-answered3">
              <button className="btn-style">{notVisitedCount}</button>{" "}
              <span>not attempted</span>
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
              onClick={() =>
                navigate(`/dashboard/result-page/${topic}`, {
                  state: { resultId },
                })
              }
              className="submit-button btn-submit-type"
            >
              Back to Results
            </button>
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

export default AnswersPage;
