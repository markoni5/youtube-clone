import { Routes, Route } from "react-router-dom";
import HomePage from "./HomePage";
import VideoPage from "./VideoPage";

function App() {
  return (
    // Apply dark mode class at the root level
    <div>
      {/* Wrapper with Tailwind dark styles */}
      <div className=" min-h-screen">
        {/* Toggle Button */}

        {/* Routes */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/video/:categoryId/:videoId" element={<VideoPage />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
