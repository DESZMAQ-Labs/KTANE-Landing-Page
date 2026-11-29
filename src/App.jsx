import ParticleBackground from "./components/ui/ParticleBackground";

export default function App() {
  return (
    <div className="relative min-h-screen">
      <ParticleBackground />

      <main className="relative z-10 p-8">
        <h1>My React App</h1>
      </main>
    </div>
  );
}
