import React from "react";
import { Routes, Route } from "react-router-dom";

import StudentDetails from "../components/StudentComponents/StudentDetails/StudentDetails";

const StudentRoutes = () => (
  <Routes>
    <Route path="/student/:studentId" element={<StudentDetails />} />
  </Routes>
);

export default StudentRoutes;
