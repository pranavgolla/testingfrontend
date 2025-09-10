import React from "react";
import AdminHeader from "../AdminHeader/AdminHeader";
import CreateTestSeries from "../../TestSeriesComponent/CreateTestSeries";
import TestSeriesList from "../../TestSeriesComponent/TestSeriesList";

const AdminCreateTestSeries = () => {
  return (
    <>
      <AdminHeader />
      <CreateTestSeries />
      <TestSeriesList />
      {/* Assuming TestSeriesList is imported from the correct path */}
    </>
  );
};

export default AdminCreateTestSeries;
