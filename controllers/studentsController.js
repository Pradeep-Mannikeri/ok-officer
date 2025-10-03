import { StatusCodes } from "http-status-codes";
import User from "../models/studentSchema.js";
import { comparePassword, hashPassword } from "../utils/passwordUtils.js";
import { createJWT, verifyJWT } from "../utils/tokenUtils.js";
import sendEmail from "../utils/sendEmail.js";
import CryptoJS from "crypto-js";
import bcrypt from "bcryptjs";
import ExamResult from "../models/ExamResult.js";
import TopicTest from "../models/TopicTestModels.js"; // [edit] add

async function generateUniqueStudentId() {
  let unique = false;
  let studentId;
  while (!unique) {
    studentId = Math.floor(1000 + Math.random() * 9000).toString(); // 4-digit number as string
    const existing = await User.findOne({ studentId });
    if (!existing) unique = true;
  }
  return studentId;
}

// Student Register
export const studentRegister = async (req, res) => {
  const hashPasswords = await hashPassword(req.body.password);
  req.body.password = hashPasswords;
  req.body.studentId = await generateUniqueStudentId();
  const studentUser = await User.create(req.body);
  res.status(StatusCodes.CREATED).json({ studentUser });
};

// Student Login
export const studentLogon = async (req, res) => {
  const emailInput = String(req.body?.email || "").trim();
  const passwordInput = String(req.body?.password || "");

  if (!emailInput || !passwordInput) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ msg: "Email and password are required" });
  }

  // Determine whether the identifier looks like an email or a studentId
  const escapeRegex = (v) => v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  let user = null;
  const looksLikeEmail = emailInput.includes("@");

  if (looksLikeEmail) {
    // Case-insensitive email lookup
    user = await User.findOne({
      email: { $regex: `^${escapeRegex(emailInput)}$`, $options: "i" },
    });
  } else {
    // Treat the input as studentId if not an email
    user = await User.findOne({ studentId: emailInput });
  }

  if (!user) {
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json({ msg: "Invalid email or password" });
  }

  let isMatch = false;
  try {
    isMatch = await comparePassword(passwordInput, user.password);
  } catch (_) {
    isMatch = false;
  }

  if (!isMatch) {
    // Backward-compatibility: if stored password is not a bcrypt hash, compare as plain text
    const looksHashed =
      typeof user.password === "string" && user.password.startsWith("$2");
    if (!looksHashed && passwordInput === user.password) {
      // Upgrade to bcrypt-hashed password transparently
      user.password = await hashPassword(passwordInput);
      await user.save();
      isMatch = true;
    }
  }

  if (!isMatch) {
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json({ msg: "Invalid email or password" });
  }

  const token = createJWT({ userId: user._id, userName: user.userName });

  const oneDate = 1000 * 60 * 60 * 24; // 1 day in milliseconds
  res.cookie("token", token, {
    httpOnly: true,
    expires: new Date(Date.now() + oneDate),
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });

  res.status(StatusCodes.CREATED).json({
    msg: "login successfully",
    token,
  });
};

// Forgot Password
export const forgotPassword = async (req, res) => {
  const { email } = req.body;

  const student = await User.findOne({ email });
  if (!student) {
    return res.status(404).json({ msg: "No account with that email found." });
  }
  // const studentName = await User.findOne({ userName });
  const studentName = student.userName;

  // Create token
  const rawToken = `${Date.now()}-${Math.random()}`;
  const token = CryptoJS.SHA256(rawToken).toString(CryptoJS.enc.Hex);

  student.resetPasswordToken = token;
  student.resetPasswordExpires = Date.now() + 3600000; // 1 hour
  await student.save();

  const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${token}`;

  await sendEmail({
    to: student.email,
    subject: "Password Reset",
    html: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Password Reset</title>
  </head>
  <body
    style="
      font-family: Arial, sans-serif;
      background-color: #ffffff;
      color: #333333;
      margin: 0;
      padding: 0;
    "
  >
     <div style="max-width: 600px; margin: 0 auto">
      <!-- Header -->
      <div
        style="
          display: flex;
          justify-content: space-between;
          align-items: center;
        "
      >
      
      <div>
      <h2 style="font-size: 30px; font-weight: 800; color: #be0000">OK OFFICER</h2>
          <a href="https://www.facebook.com/people/OK-Officer/61572941964016/#"
            ><img
              src="https://img.icons8.com/ios-filled/20/000000/facebook-new.png"
              alt="Facebook"
              style="width: 18px; margin-left: 10px"
          /></a>
          <a href="#"
            ><img
              src="https://img.icons8.com/?size=100&id=59813&format=png&color=000000"
              alt="Instagram"
              style="width: 18px; margin-left: 10px"
          /></a>
          <a href="https://t.me/okofficer999"
            ><img
              src="https://img.icons8.com/?size=100&id=lUktdBVdL4Kb&format=png&color=000000"
              alt="Telegram"
              style="width: 18px; margin-left: 10px"
          /></a>
          <a href="https://www.youtube.com/@okofficer"
            ><img
              src="https://img.icons8.com/?size=100&id=37326&format=png&color=000000"
              alt="Youtube"
              style="width: 18px; margin-left: 10px"
          /></a>
        </div>
      </div>

      <!-- Body -->
      <div style="margin-top: 60px">
        <h1 style="font-size: 24px; margin-bottom: 10px">Hi ${studentName}</h1>
        <p style="font-size: 18px; color: #555555; margin-bottom: 30px">
          We received a request to reset your password. Click the button below
          to set a new password for your account.
        </p>
        <a
          href="${resetUrl}"
          style="
            display: inline-block;
            background-color: #be0000;
            color: #ffffff !important;
            font-weight: bold;
            text-decoration: none;
            padding: 12px 24px;
            border-radius: 30px;
            box-shadow: rgba(50, 50, 93, 0.25) 0px 6px 12px -2px,
              rgba(0, 0, 0, 0.3) 0px 3px 7px -3px;
          "
          >Reset Password</a
        >
        <p
          style="
            margin-top: 20px;
            font-size: 14px;
            color: #999999;
            line-height: 20px;
          "
        >
          you did request for a password reset, please ignore this email. The
          link will expire in automatically for your security.
        </p>
      </div>

      <!-- Footer -->
      <div
        style="
          margin-top: 80px;
          border-top: 1px solid #e0e0e0;
          padding-top: 30px;
          font-size: 12px;
          color: #888888;
          text-align: center;
        "
      >
        <p>
          You received this email from
          <a href="#" style="color: #6c47c6; text-decoration: underline"
            >OK Officer</a
          >
          in response to your recent reset-password request<br />
        </p>
      </div>
    </div>
  </body>
</html>
`,
    // html: `<a href="${resetUrl}">Reset your password</a>`,
  });

  res.json({ msg: "Password reset link sent to your email." });
};

// Reset Password
export const resetPassword = async (req, res) => {
  const { token } = req.params;
  const { newPassword } = req.body;

  const student = await User.findOne({
    resetPasswordToken: token,
    resetPasswordExpires: { $gt: Date.now() }, // token must not be expired
  });

  if (!student) {
    return res.status(400).json({ msg: "Invalid or expired token." });
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10);
  student.password = hashedPassword;
  student.resetPasswordToken = undefined;
  student.resetPasswordExpires = undefined;
  await student.save();

  res.json({ msg: "Password has been reset successfully." });
};

export const currentStudent = async (req, res) => {
  const token = req.cookies?.token;
  if (!token) {
    return res.status(StatusCodes.UNAUTHORIZED).json({ msg: "Unauthorized" });
  }

  const payload = verifyJWT(token);
  return res.json({ userName: payload.userName });
};

export const logoutUser = async (req, res) => {
  res.cookie("token", "logout", {
    httpOnly: true,
    expires: new Date(Date.now() + 1000), // Set cookie to expire immediately
  });
  res.status(StatusCodes.CREATED).json({
    message: "user logout",
  });
};

export const submitExam = async (req, res) => {
  const token = req.cookies?.token;
  if (!token)
    return res.status(StatusCodes.UNAUTHORIZED).json({ msg: "Unauthorized" });

  let payload;
  try {
    payload = verifyJWT(token);
  } catch {
    return res.status(StatusCodes.UNAUTHORIZED).json({ msg: "Unauthorized" });
  }

  const {
    topic,
    mode,
    answers = [],
    duration = 0,
    totalTimeSeconds,
    timeLeftSeconds,
    fullTimerFormatted,
    perQuestionTimers,
  } = req.body || {};

  const toMMSS = (s = 0) => {
    const secs = Math.max(0, Number(s) || 0);
    const mins = String(Math.floor(secs / 60)).padStart(2, "0");
    const rem = String(secs % 60).padStart(2, "0");
    return `${mins}:${rem}`;
  };

  const totalSeconds = Number.isFinite(totalTimeSeconds) ? totalTimeSeconds : 0;
  const leftSeconds = Number.isFinite(timeLeftSeconds)
    ? timeLeftSeconds
    : Math.max(totalSeconds - duration, 0);

  const fullFormatted = fullTimerFormatted || toMMSS(leftSeconds);
  const perQTimers =
    Array.isArray(perQuestionTimers) &&
    perQuestionTimers.length === answers.length
      ? perQuestionTimers
      : (answers || []).map((a) => toMMSS(a?.timeSpentSeconds || 0));

  const result = await ExamResult.create({
    userId: payload.userId,
    topic,
    mode,
    answers,
    duration,
    totalTimeSeconds: totalSeconds,
    timeLeftSeconds: leftSeconds,
    fullTimerFormatted: fullFormatted,
    perQuestionTimers: perQTimers,
  });

  res.status(StatusCodes.CREATED).json({ resultId: result._id });
};

// Get latest submitted result for current user, topic and mode
export const latestResult = async (req, res) => {
  const token = req.cookies?.token;
  if (!token)
    return res.status(StatusCodes.UNAUTHORIZED).json({ msg: "Unauthorized" });

  let payload;
  try {
    payload = verifyJWT(token);
  } catch {
    return res.status(StatusCodes.UNAUTHORIZED).json({ msg: "Unauthorized" });
  }

  const { topic, mode } = req.query || {};
  if (!topic || !mode) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ msg: "topic and mode are required" });
  }

  const result = await ExamResult.findOne({
    userId: payload.userId,
    topic,
    mode,
  })
    .sort({ createdAt: -1 })
    .lean();

  if (!result) {
    return res.status(StatusCodes.OK).json({ exists: false });
  }

  return res
    .status(StatusCodes.OK)
    .json({ exists: true, resultId: result._id });
};

// [edit] NEW: compute rank/score/cutoff/accuracy/percentile for current user's result
export const resultMetrics = async (req, res) => {
  const token = req.cookies?.token;
  if (!token)
    return res.status(StatusCodes.UNAUTHORIZED).json({ msg: "Unauthorized" });

  let payload;
  try {
    payload = verifyJWT(token);
  } catch {
    return res.status(StatusCodes.UNAUTHORIZED).json({ msg: "Unauthorized" });
  }

  const {
    resultId,
    topic: queryTopic,
    mode: queryMode,
    marksPerQuestion = 1,
    negativeMarks = 0.25,
  } = req.query || {};

  const mpp = Number(marksPerQuestion);
  const neg = Number(negativeMarks);

  let target = null;
  if (resultId) {
    target = await ExamResult.findOne({
      _id: resultId,
      userId: payload.userId,
    }).lean();
  } else if (queryTopic && queryMode) {
    target = await ExamResult.findOne({
      userId: payload.userId,
      topic: queryTopic,
      mode: queryMode,
    })
      .sort({ createdAt: -1 })
      .lean();
  }

  if (!target) {
    return res
      .status(StatusCodes.NOT_FOUND)
      .json({ msg: "Result not found for the current user" });
  }

  const topic = target.topic;
  const mode = target.mode;

  const allResults = await ExamResult.find({ topic, mode })
    .sort({ createdAt: -1 })
    .lean();

  const seen = new Set();
  const latestByUser = [];
  for (const r of allResults) {
    const uid = String(r.userId);
    if (!seen.has(uid)) {
      latestByUser.push(r);
      seen.add(uid);
    }
  }

  const allQIds = [];
  latestByUser.forEach((r) => {
    (r.answers || []).forEach((a) => {
      if (a?.questionId) allQIds.push(a.questionId);
    });
  });

  const qDocs = await TopicTest.find({ _id: { $in: allQIds } })
    .select("_id correctAnswer")
    .lean();
  const correctMap = new Map(
    qDocs.map((d) => [String(d._id), d.correctAnswer])
  );

  // Get total questions from the user's actual exam (number of questions they faced)
  const totalQuestions = (target.answers || []).length;

  const perf = latestByUser.map((r) => {
    const attempted = (r.answers || []).filter(
      (a) => a?.selectedLabel !== null && a?.selectedLabel !== undefined
    ).length;

    let correct = 0;
    (r.answers || []).forEach((a) => {
      const ca = correctMap.get(String(a?.questionId));
      if (ca && a?.selectedLabel === ca) correct++;
    });

    const incorrect = Math.max(attempted - correct, 0);
    const durationSec =
      Number.isFinite(r?.duration) && r.duration > 0
        ? r.duration
        : Math.max((r?.totalTimeSeconds || 0) - (r?.timeLeftSeconds || 0), 0);
    const timeTakenMin = Math.round(durationSec / 60);
    const score = correct * mpp - incorrect * neg;
    const accuracy = attempted > 0 ? (correct / attempted) * 100 : 0;

    return {
      userId: String(r.userId),
      total_questions: totalQuestions,
      attempted,
      correct,
      incorrect,
      marks_per_question: mpp,
      negative_marks: neg,
      accuracy,
      time_taken_minutes: timeTakenMin,
      score,
    };
  });

  perf.sort(
    (a, b) =>
      b.score - a.score ||
      b.accuracy - a.accuracy ||
      a.time_taken_minutes - b.time_taken_minutes
  );

  const highestScore = perf.length ? perf[0].score : 0;
  const maxPossibleScore = totalQuestions * mpp;
  const cutoff = Math.max(highestScore * 0.75, maxPossibleScore * 0.6);
  const totalStudents = perf.length;

  const myIdx = perf.findIndex((p) => p.userId === String(payload.userId));
  if (myIdx === -1) {
    return res
      .status(StatusCodes.NOT_FOUND)
      .json({ msg: "No performance found for the current user" });
  }

  const rank = myIdx + 1;
  const myPerf = perf[myIdx];
  const percentile = totalStudents
    ? ((totalStudents - rank) / totalStudents) * 100
    : 0;
  const maxScore = myPerf.total_questions * mpp;

  return res.status(StatusCodes.OK).json({
    topic,
    mode,
    metrics: {
      rank,
      total_students: totalStudents,
      score: Number(myPerf.score.toFixed(2)),
      cutoff: Number(cutoff.toFixed(2)),
      correct: myPerf.correct,
      incorrect: myPerf.incorrect,
      accuracy: Number(myPerf.accuracy.toFixed(2)),
      percentile: Number(percentile.toFixed(2)),
      total_questions: myPerf.total_questions,
      attempted: myPerf.attempted,
      max_score: maxScore,
    },
  });
};

// Get exam result by resultId
export const getExamResult = async (req, res) => {
  const token = req.cookies?.token;
  if (!token)
    return res.status(StatusCodes.UNAUTHORIZED).json({ msg: "Unauthorized" });

  let payload;
  try {
    payload = verifyJWT(token);
  } catch {
    return res.status(StatusCodes.UNAUTHORIZED).json({ msg: "Unauthorized" });
  }

  const { resultId } = req.query || {};
  if (!resultId) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ msg: "resultId is required" });
  }

  const result = await ExamResult.findOne({
    _id: resultId,
    userId: payload.userId,
  }).lean();

  if (!result) {
    return res.status(StatusCodes.NOT_FOUND).json({ msg: "Result not found" });
  }

  return res.status(StatusCodes.OK).json({ result });
};

// Delete all results for current user for a topic (optionally by mode)
export const clearResults = async (req, res) => {
  const token = req.cookies?.token;
  if (!token)
    return res.status(StatusCodes.UNAUTHORIZED).json({ msg: "Unauthorized" });

  let payload;
  try {
    payload = verifyJWT(token);
  } catch {
    return res.status(StatusCodes.UNAUTHORIZED).json({ msg: "Unauthorized" });
  }

  let { topic, mode, resultId } = req.query || {};

  if (!topic && resultId) {
    const target = await ExamResult.findOne({
      _id: resultId,
      userId: payload.userId,
    })
      .select("topic mode")
      .lean();
    if (target) {
      topic = target.topic;
      mode = target.mode || mode;
    }
  }

  if (!topic) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ msg: "topic (or resultId) is required" });
  }

  const filter = { userId: payload.userId, topic };
  if (mode) filter.mode = mode;

  const { deletedCount } = await ExamResult.deleteMany(filter);
  return res.status(StatusCodes.OK).json({ deletedCount });
};
