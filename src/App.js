import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import RegisterPage from "./pages/RegisterPage";
import OrganizerPage from "./pages/OrganizerPage";
import ParticipantDashboard from "./pages/ParticipantDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/organizer" element={<OrganizerPage />} />
        <Route path="/dashboard" element={<ParticipantDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;