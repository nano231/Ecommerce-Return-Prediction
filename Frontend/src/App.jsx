
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard.jsx";
import Recommendations from "./pages/Recommendations";
import "./styles/global.css";

function App() {
  const [currentPage, setCurrentPage] = useState("overview");

  return (
    <div className="app-container">
      <Sidebar onNavigate={setCurrentPage} />

      {currentPage === "overview" ? (
        <Dashboard onNavigate={setCurrentPage} />
      ) : currentPage === "recommendations" ? (
        <Recommendations />
      ) : null}
    </div>
  );
}

export default App;
