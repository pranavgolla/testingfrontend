import React from "react";
import AdminHeader from "../AdminHeader/AdminHeader";
import SingleTestSeries from "../TestSeriesComponent/SingleTestSeries";

const AdminTestSeriesDetails = () => {

  return (
    <>
      <AdminHeader />

      <div style={{ padding: "20px" }}>
        <h1>Admin - Test Series Details</h1>

        {/* You can optionally include this to allow admin to create new test series */}
        {/* <CreateTestSeries /> */}

        {/* Showing the selected test series by ID */}
        <SingleTestSeries />
      </div>
    </>
  );
};

export default AdminTestSeriesDetails;
