import React from "react";
import { BrowserRouter } from "react-router-dom";
import { AdminProvider } from "./context/AdminContext";
import AdminRoutes from "./routes/AdminRoutes";
// import StudentRoutes from "./routes/StudentRoutes";

function App() {
  return (
    <AdminProvider>
      <BrowserRouter>       
        <AdminRoutes />
      </BrowserRouter>
    </AdminProvider>
  );
}

export default App;
