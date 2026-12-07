import TechnicalLabel from "../../components/TechnicalLabel";

export default function Header() {
  return (
    <div className="flex flex-col w-full mt-20">
      <div class="text-primary divider divider-start">
        <TechnicalLabel>// FIELD REFERENCE</TechnicalLabel>
      </div>
      <div>
        <h1 className="text-5xl font-black text-white">USER MANUAL</h1>
        <p className="text-base-content/75 mt-3">
          Setup, connection, and session instructions for the KTANE V1.0
          physical game system.
        </p>
      </div>
    </div>
  );
}
