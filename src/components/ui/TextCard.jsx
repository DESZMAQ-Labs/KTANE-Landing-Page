export default function TextCard({ data }) {
  return (
    <div className="bg-base-100 border border-base-content/25 rounded-xl flex flex-col gap-3 px-5 py-7">
      {data.map((item, index) => {
        return <p key={index}>{item}</p>;
      })}
    </div>
  );
}
