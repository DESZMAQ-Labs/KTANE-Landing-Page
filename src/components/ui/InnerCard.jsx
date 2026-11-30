import { Settings } from "lucide-react";

export default function InnerCard() {
  return (
    <div className="bg-base-300 border border-base-content/25 rounded-lg flex flex-row items-center px-2 py-3">
      <div className="px-3">
        <Settings />
      </div>
      <div className="w-9/10 flex flex-col">
        <h3 className="text-base-content font-semibold">Game Customization</h3>
        <p className="text-base-content/75">
          Configure time limits, strike limits, and active puzzle modules before
          each session.
        </p>
      </div>
    </div>
  );
}
