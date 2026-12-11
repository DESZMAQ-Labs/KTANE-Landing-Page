import TechnicalLabel from "../../components/TechnicalLabel";

export default function PDFCard({ onViewManual, isManualOpen }) {
  return (
    <div className="w-full border border-primary card flex flex-col lg:flex-row bg-base-100 px-5 py-8">
      <div className="lg:w-3/4">
        <h3 className="text-primary text-sm">
          <TechnicalLabel>SECOND PLAYER / EXPERT</TechnicalLabel>
        </h3>

        <h1 className="text-white text-lg font-bold my-2">
          EXPERT DEFUSAL FIELD GUIDE
        </h1>

        <p className="text-base-content/75 text-sm">
          Open the Expert field guide in the app or download a PDF copy for a
          separate screen or offline reference.
        </p>
      </div>

      <div className="lg:w-1/4 flex flex-col gap-2 mt-2 lg:pl-10">
        <button
          onClick={onViewManual}
          className="btn btn-primary font-bold"
        >
          {isManualOpen ? "Hide Manual" : "View Manual"}
        </button>

        <a
          href="/ktane-manual.pdf"
          download="ktane-manual.pdf"
          className="btn btn-outline btn-primary font-bold"
        >
          Download PDF
        </a>
      </div>
    </div>
  );
}