import InnerCard from "./InnerCard";
export default function NestedCard({ data }) {
  const mappingData = data.innerCards || data.steps || [];
  return (
    <div className="bg-base-100 border border-base-content/25 rounded-xl flex flex-col gap-3 px-5 py-7">
      <div class="text-base-content/75 divider divider-start text-sm">
        {data.sectionLabel}
      </div>
      <div className="flex flex-col gap-3">
        {mappingData.map((item, index) => {
          return (
            <div>
              <InnerCard {...item} index={index} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
