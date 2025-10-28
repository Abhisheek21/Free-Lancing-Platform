import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import SavedJobs from "./pages/SavedJobs";
import ProjectDetails from "./pages/ProjectDetails";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="header">
        <h1 className="logo">Freelance Platform</h1>
        <div className="nav">
          <Link to="/" className="transparent-btn">Login</Link>
          <Link to="/signup" className="transparent-btn">Signup</Link>
          <Link to="/saved-jobs" className="transparent-btn">Saved Jobs</Link>
        </div>
      </div>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/saved-jobs" element={<SavedJobs />} />
        <Route path="/projects/:projectId" element={<ProjectDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
