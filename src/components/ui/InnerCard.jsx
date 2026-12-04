import { Settings, SatelliteDish, BookOpenText, Trophy } from "lucide-react";

export default function InnerCard({ title, description, icon, index }) {
  let iconDisplay;
  if (icon) {
    if (icon === "settings") {
      iconDisplay = <Settings />;
    } else if (icon === "satellite-dish") {
      iconDisplay = <SatelliteDish />;
    } else if (icon === "book-open") {
      iconDisplay = <BookOpenText />;
    } else if (icon === "trophy") {
      iconDisplay = <Trophy />;
    }
  }
  return (
    <div
      className={`flex flex-row px-2 py-3 ${icon ? "items-center  bg-base-300 border border-base-content/25" : "items-start"} rounded-lg `}
    >
      <div
        className={`text-sm rounded font-semibold ${icon ? "p-3" : "mr-5 border border-base-content/25 text-primary bg-base-200 py-2 px-3"}`}
      >
        {icon ? iconDisplay : `0${index + 1}`}
      </div>

      <div className="w-9/10 flex flex-col">
        <h3 className="text-base-content font-semibold">{title}</h3>
        <p className="text-base-content/75">{description}</p>
      </div>
    </div>
  );
}
