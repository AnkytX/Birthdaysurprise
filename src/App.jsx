import { Routes, Route, useNavigate } from "react-router-dom";

import PasscodeScreen from "./components/PasscodeScreen";
import IntroQuestion from "./components/IntroQuestion";
import GiftHub from "./components/GiftHub";

import MemoriesGallery from "./components/MemoriesGallery";
import BirthdayLetter from "./components/BirthdayLetter";
import Video from "./components/Video";

function GiftHubPage() {
  const navigate = useNavigate();

  return (
    <GiftHub
      onOpenCamera={() => navigate("/camera")}
      onOpenLetter={() => navigate("/letter")}
      onOpenCassette={() => navigate("/radio")}
    />
  );
}

function App() {
  const navigate = useNavigate();

  return (
    <Routes>
      <Route
        path="/"
        element={<PasscodeScreen onUnlock={() => navigate("/IntroQuestion")} />}
      />

      <Route path="/IntroQuestion" element={<IntroQuestion />} />
      <Route path="/GiftHub" element={<GiftHubPage />} />

      <Route path="/camera" element={<MemoriesGallery />} />
      <Route path="/letter" element={<BirthdayLetter />} />
      <Route path="/radio" element={<Video />} />
    </Routes>
  );
}

export default App;
