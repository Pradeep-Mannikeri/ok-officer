import { createBrowserRouter, RouterProvider, redirect } from "react-router-dom";
import customFetch from "./utils/customFetch";
import {
  AddRoles,
  AdminLogin,
  AdminPage,
  AllStudentList,
  EditUser,
  ErrorPage,
  ForgotPassEmail,
  HomePage,
  LandingPage,
  LoginPage,
  ResetPassword,
  SectionalExam,
  StudentDashboard,
  StudentLogin,
  TopicExam,
  UserInfoPage,
  MainsTestAddPage,
  StudentHomePage,
  QuantitativeAptitude,
  ReasoningAbility,
  English,
  ComputerAwareness,
  TestModes,
  ResultPage,
  ExamPage,
  AnswersPage,
  SetPricePage,
  SectionalQuantitativeAptitude,
  SectionalReasoningAbility,
  SectionalEnglish,
  SectionalComputerAwareness,
  SectionalTestModes,
} from "./pages";

import { topicAction } from "./pages/TopicExam";
import { LandingRegisterAction } from "./pages/LandingPage";
import { sectionalAction } from "./pages/SectionalExam";
import { mainsTestAddAction } from "./pages/mainsTestAddAction";
import { ForgotPassEmailActions } from "./pages/ForgotPassEmail";
import { ResetPasswordActions } from "./pages/ResetPassword";
import { EditUserAction, EditUserLoader } from "./pages/EditUser";
import { AddRolesAction } from "./pages/AddRoles";
import { QuantitativeAptitudeLoader } from "./pages/QuantitativeAptitude";
import { ReasoningAbilityLoader } from "./pages/ReasoningAbility";
import { EnglishLoader } from "./pages/English";
import { ComputerAwarenessLoader } from "./pages/ComputerAwareness";
import { examDateLoader } from "./pages/ExamPage";
import { testModeLoader } from "./pages/TestModes";
import { studentLoginAction } from "./pages/StudentLogin";
import { adminLoginAction } from "./pages/AdminLogin";
import { StudentDashboardLoader } from "./pages/StudentDashboard";
import { logoutAction } from "./components/DashboardNavbar";
import { protectedStudentDashboardLoader, adminAuthLoader } from "./utils/authLoaders";
import { SectionalQuantitativeAptitudeLoader } from "./pages/SectionalQuantitativeAptitude";
import { SectionalReasoningAbilityLoader } from "./pages/SectionalReasoningAbility";
import { SectionalEnglishLoader } from "./pages/SectionalEnglish";
import { SectionalComputerAwarenessLoader } from "./pages/SectionalComputerAwareness";
import { sectionalTestModeLoader } from "./pages/SectionalTestModes";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <LandingPage />,
        action: LandingRegisterAction,
      },
      {
        path: "/login",
        element: <LoginPage />,
        children: [
          {
            index: true,
            element: <StudentLogin />,
            action: studentLoginAction,
          },
          {
            path: "admin-login",
            element: <AdminLogin />,
            action: adminLoginAction,
          },
        ],
      },
      {
        path: "/password-forgot",
        element: <ForgotPassEmail />,
        action: ForgotPassEmailActions,
      },
      {
        path: "/reset-password/:token",
        element: <ResetPassword />,
        action: ResetPasswordActions,
      },
      {
        path: "admin-dashboard",
        element: <AdminPage />,
        loader: adminAuthLoader,
        children: [
          {
            index: true,
            element: <TopicExam />,
            action: topicAction,
          },
          {
            path: "sectional-exam",
            element: <SectionalExam />,
            action: sectionalAction,
          },
          {
            path: "add-full-test",
            element: <MainsTestAddPage />,
            action: mainsTestAddAction,
          },
          {
            path: "all-student-list",
            element: <AllStudentList />,
          },
          {
            path: "student-info/:id",
            element: <UserInfoPage />,
          },

          {
            path: "edit-student/:id",
            element: <EditUser />,
            action: EditUserAction,
            loader: EditUserLoader,
          },
          {
            path: "add-admin",
            element: <AddRoles />,
            action: AddRolesAction,
          },
          {
            path: "set-price",
            element: <SetPricePage />,
          },
          {
            path: "payed-students",
            element: <h1>Payment</h1>,
          },
        ],
      },
      {
        path: "dashboard",
        element: <StudentDashboard />,
        loader: protectedStudentDashboardLoader,
        children: [
          {
            index: true,
            element: <StudentHomePage />,
          },
          {
            path: "quantitative-selection",
            element: <QuantitativeAptitude />,
            loader: QuantitativeAptitudeLoader,
          },
          {
            path: "reasoning-ability",
            element: <ReasoningAbility />,
            loader: ReasoningAbilityLoader,
          },
          {
            path: "english",
            element: <English />,
            loader: EnglishLoader,
          },
          {
            path: "computer-awareness",
            element: <ComputerAwareness />,
            loader: ComputerAwarenessLoader,
          },
          {
            path: "test-mode/:topic",
            element: <TestModes />,
            loader: testModeLoader,
          },
          {
            path: "result-page/:topic",
            element: <ResultPage />,
          },
          {
            path: "sectional-quantitative-selection",
            element: <SectionalQuantitativeAptitude />,
            loader: SectionalQuantitativeAptitudeLoader,
          },
          {
            path: "sectional-reasoning-ability",
            element: <SectionalReasoningAbility />,
            loader: SectionalReasoningAbilityLoader,
          },
          {
            path: "sectional-english",
            element: <SectionalEnglish />,
            loader: SectionalEnglishLoader,
          },
          {
            path: "sectional-computer-awareness",
            element: <SectionalComputerAwareness />,
            loader: SectionalComputerAwarenessLoader,
          },
          {
            path: "sectional-test-mode/:topic",
            element: <SectionalTestModes />,
            loader: sectionalTestModeLoader,
          },
          {
            path: "logout",
            action: logoutAction,
          },
        ],
      },
      {
        path: "exam-page/:topic",
        element: <ExamPage />,
        loader: async ({ params }) => {
          try {
            await customFetch.get("/student/current-user");
            return examDateLoader({ params });
          } catch {
            return redirect("/login");
          }
        },
      },
      {
        path: "answers/:topic",
        element: <AnswersPage />,
        loader: async ({ params }) => {
          try {
            await customFetch.get("/student/current-user");
            return examDateLoader({ params });
          } catch {
            return redirect("/login");
          }
        },
      },
      {
        path: "sectional-exam-page/:topic",
        element: <ExamPage />,
        loader: async ({ params }) => {
          try {
            await customFetch.get("/student/current-user");
            return examDateLoader({ params });
          } catch {
            return redirect("/login");
          }
        },
      },
      {
        path: "sectional-answers/:topic",
        element: <AnswersPage />,
        loader: async ({ params }) => {
          try {
            await customFetch.get("/student/current-user");
            return examDateLoader({ params });
          } catch {
            return redirect("/login");
          }
        },
      },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
