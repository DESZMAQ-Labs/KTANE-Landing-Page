import Navbar from "./components/ui/Navbar";
import ParticleBackground from "./components/ui/ParticleBackground";
import ErrorPage from "./pages/ErrorPage";
import Homepage from "./pages/homePage/Homepage";
import AboutGame from "./pages/userManual/AboutGame";
import UserManualPage from "./pages/userManual/UserManualPage";
import { BrowserRouter, Routes, Route } from "react-router";

export default function App() {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen">
        <Navbar />
        <ParticleBackground />
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="user-manual">
            <Route index element={<UserManualPage />} />
            <Route path="about-game" element={<AboutGame />} />
          </Route>
          <Route path="/get-started" element={<h1>Test</h1>} />
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
