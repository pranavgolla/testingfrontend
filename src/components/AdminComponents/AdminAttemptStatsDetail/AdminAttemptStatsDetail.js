import React from "react";
import AdminHeader from "../AdminHeader/AdminHeader";
import AttemptStatsDetail from "../../TestComponent/AttemptStatsDetail/AttemptStatsDetail";
import { useParams } from "react-router-dom";

const AdminAttemptStatsDetail = () => {
    const {id}= useParams(); // testSeriesId
  return (
    <>
      <AdminHeader />
      <AttemptStatsDetail testSeriesId={id}/>
    </>
  );
};

export default AdminAttemptStatsDetail;
