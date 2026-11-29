import Navbar from "./components/ui/Navbar";
import ParticleBackground from "./components/ui/ParticleBackground";
import Header from "./pages/homePage/Header";

export default function App() {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <ParticleBackground />
      <Header />
    </div>
  );
}
