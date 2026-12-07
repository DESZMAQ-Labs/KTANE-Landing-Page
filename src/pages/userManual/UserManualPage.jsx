import Header from "./Header";
import PDFCard from "./PDFCard";
import LinkCard from "./LinkCard";
import { useLocation } from "react-router";
import { userManualData } from "./data/data";

export default function UserManualPage() {
  const currentPath = useLocation();

  return (
    <div className="mx-5 px-3 lg:mx-70">
      <Header />
      <div className="w-full mt-10 aura aura-glow text-primary">
        <PDFCard />
      </div>
      <div className="mt-10">
        {userManualData.map((item, index) => {
          return (
            <div key={index} className="my-7 shadow-md">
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
