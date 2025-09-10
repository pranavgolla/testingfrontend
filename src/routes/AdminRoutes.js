import React from "react";
import { Routes, Route } from "react-router-dom";
// import AdminRegister from "../components/AdminComponents/AdminRegister/AdminRegister";
import AdminList from "../components/AdminComponents/AdminList/AdminList";
import AdminDetails from "../components/AdminComponents/AdminDetails/AdminDetails";
import AdminLogin from "../pages/Login";
import AdminStudentList from "../components/AdminComponents/AdminStudentList/AdmintStudentList";
import AdminStudentDetails from "../components/AdminComponents/AdminStudentDetails/AdminStudentDetails";
// import RegisterStudent from "../components/StudentComponents/RegisterStudent/RegisterStudent";
import CreateTestSeries from "../components/TestSeriesComponent/CreateTestSeries";
import TestSeriesList from "../components/TestSeriesComponent/TestSeriesList";
import ActiveTestSeries from "../components/TestSeriesComponent/ActiveTestSeries";
import SingleTestSeries from "../components/TestSeriesComponent/SingleTestSeries";
import AddQuestion from "../components/QuestionComponent/AddQuestion";
import AddQuestionsBulk from "../components/QuestionComponent/AddQuestionsBulk";
import ViewQuestions from "../components/QuestionComponent/ViewQuestions";
import AdminCreateTestSeries from "../components/AdminComponents/AdminCreateTestSeries/AdminCreateTestSeries";
import StudentHome from "../components/StudentComponents/StudentHome/StudentHome";
import StudentStudentDetails from "../components/StudentComponents/StudentStudentDetails/StudentStudentDetails";
import AdminAttemptStats from "../components/AdminComponents/AdminAttemptStats/AdminAttemptStats";
import AdminAttemptStatsDetail from "../components/AdminComponents/AdminAttemptStatsDetail/AdminAttemptStatsDetail";
import SubmitTest from "../components/TestComponent/SubmitTest/SubmitTest";
import StudentTestResult from "../components/StudentComponents/StudentTestResult/StudentTestResult";
import StudentTestTabs from "../components/StudentComponents/StudentTestList/StudentTestList";
import EditTestForm from "../components/AdminComponents/AdminTestEdit/AdminTestEdit";

const AdminRoutes = () => (
  <Routes>
    <Route path="/" element={<AdminLogin />} />
    {/* <Route path="/register" element={<AdminRegister />} /> */}
    <Route path="/admins" element={<AdminList />} />
    <Route path="/admin/:adminId" element={<AdminDetails />} />
    {/* <Route path="/admin/studentregister" element={<RegisterStudent />} /> */}
    <Route path="/admin/studentlist" element={<AdminStudentList />} />
    <Route path="/admin/student/:studentId" element={<AdminStudentDetails />} />
    <Route
      path="/admin/testseries/:adminId"
      element={<AdminCreateTestSeries />}
    />
    <Route path="/admin/test-series/:id" element={<SingleTestSeries />} />
    <Route path="/admin/attempts" element={<AdminAttemptStats />} />
    <Route
      path="/admin/test-detail/:id"
      element={<AdminAttemptStatsDetail />}
    />
    <Route path="/admin/edit-test/:id" element={<EditTestForm />} />







    {/* Test Series Routes */}
    <Route path="/test-series/create" element={<CreateTestSeries />} />
    <Route path="/test-series" element={<TestSeriesList />} />
    <Route path="/test-series/active" element={<ActiveTestSeries />} />

    {/* // Question Routes */}
    <Route path="/questions/add" element={<AddQuestion />} />
    <Route
      path="/questions/bulk/:testSeriesId"
      element={<AddQuestionsBulk />}
    />
    <Route path="/questions/:testSeriesId" element={<ViewQuestions />} />

    <Route path="/student" element={<StudentHome />} />
    <Route path="/student/info" element={<StudentStudentDetails />} />
    <Route path="/student/tests/:id/submit" element={<SubmitTest />} />
    <Route path="/student/results/:id" element={<StudentTestResult />} />
    <Route path="/student/tests" element={<StudentTestTabs />} />
    {/* <Route path="/student/results/:id" element={<TestResult/>} /> */}
  </Routes>
);

export default AdminRoutes;
