import Navbar from "./components/ui/Navbar";
import ParticleBackground from "./components/ui/ParticleBackground";
import ErrorPage from "./pages/ErrorPage";
import Homepage from "./pages/homePage/Homepage";
import ManualSectionPage from "./pages/userManual/ManualSectionPage";
import UserManualPage from "./pages/userManual/UserManualPage";
import { BrowserRouter, Routes, Route } from "react-router";
import ScrollToTop from "./components/ScrollToTop";
import GetStartedPage from "./pages/GetStartedPage/GetStartedPage";
import ScrollToTopButton from "./components/ScrollToTopButton";
import Footer from "./components/ui/Footer";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <ScrollToTopButton />
      <div className="relative min-h-screen">
        <Navbar />
        <ParticleBackground />
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="user-manual">
            <Route index element={<UserManualPage />} />
            <Route path=":slug" element={<ManualSectionPage />} />
            <Route path="*" element={<ErrorPage />} />
          </Route>
          <Route path="/get-started" element={<GetStartedPage />} />
          <Route path="*" element={<ErrorPage />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
