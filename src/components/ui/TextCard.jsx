const HIGHLIGHT_WORDS = ["Operator", "Expert"];

function formatText(text) {
  const regex = new RegExp(`\\b(${HIGHLIGHT_WORDS.join("|")})\\b`, "g");

  return text.split(regex).map((part, i) =>
    HIGHLIGHT_WORDS.includes(part) ? (
      <strong key={i} className="font-bold text-base-content">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

export default function TextCard({ data }) {
  return (
    <div className="bg-base-100 border border-base-content/25 rounded-xl flex flex-col gap-3 px-5 py-7">
      {data.map((item, index) => (
        <p key={index}>{formatText(item)}</p>
      ))}
    </div>
  );
}
