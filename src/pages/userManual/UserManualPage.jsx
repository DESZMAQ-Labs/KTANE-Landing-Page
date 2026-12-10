import { useState } from "react";
import Header from "./Header";
import PDFCard from "./PDFCard";
import LinkCard from "./LinkCard";
import { useLocation } from "react-router";
import { userManualData } from "./data/data";

export default function UserManualPage() {
  const currentPath = useLocation();
  const [showManual, setShowManual] = useState(false);

  return (
    <div className="mx-5 px-3 lg:mx-70">
      <Header />

      {/* PDF Download Card */}
      <div className="w-full mt-10 aura aura-glow text-primary">
        <PDFCard
          isManualOpen={showManual}
          onViewManual={() => setShowManual(!showManual)}
        />
      </div>

      {/* Manual Viewer */}
      {showManual && (
        <div className="mt-10 w-full">

          {/* PDF iframe */}
          <iframe
            src="/ktane-manual.pdf#toolbar=1&navpanes=0&view=FitH"
            title="Keep Talking and Nobody Explodes Manual"
            className="w-full h-[80vh] min-h-[500px] lg:h-[850px] block bg-white rounded-lg shadow-md"
          />

          {/* DaisyUI 3D Hover Zones
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div> */}

        </div>
      )}

      {/* Other Manual Links */}
      <div className="mt-10">
        {userManualData.map((item, index) => (
          <div key={index} className="my-7 shadow-md">
            <LinkCard
              index={index + 1}
              {...item}
              currentPath={currentPath.pathname}
            />
          </div>
        ))}
      </div>
    </div>
  );
}