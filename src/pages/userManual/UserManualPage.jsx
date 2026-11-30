import Header from "./Header";
import PDFCard from "./PDFCard";
import LinkCard from "./LinkCard";
import { useLocation } from "react-router";

export default function UserManualPage() {
  const currentPath = useLocation();

  const links = [
    {
      title: "About the Game",
      subtitle:
        "What KTANE is and how the web interface works with the physical hardware.",
      path: "/about-game",
    },
    {
      title: "Connecting Core Module to the Network",
      subtitle:
        "How to connect the Core module to your local network via the web interface.",
      path: "/",
    },
    {
      title: "Connecting Puzzle Modules to the Core Module",
      subtitle:
        "How the physical puzzle modules communicate with and register to the Core Module.",
      path: "/",
    },
    {
      title: "Starting a Game",
      subtitle:
        "The complete step-by-step process for launching a defusal session.",
      path: "/",
    },
    {
      title: "Customizing Gameplay",
      subtitle:
        "How to configure time limits, strike limits, difficulty, and active modules.",
      path: "/",
    },
  ];

  return (
    <div className="mx-5 lg:mx-40">
      <Header />
      <PDFCard />
      <div className="mt-10">
        {links.map((item, index) => {
          return (
            <div key={index} className="my-5">
              <LinkCard
                index={index + 1}
                {...item}
                currentPath={currentPath.pathname}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
