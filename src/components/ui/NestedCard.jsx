import InnerCard from "./InnerCard";
export default function NestedCard() {
  return (
    <div className="bg-base-100 border border-base-content/25 rounded-xl flex flex-col gap-3 px-5 py-7">
      <div class="text-base-content/75 divider divider-start text-sm">
        HOW THE WEBSITE WORKS
      </div>
      <div className="flex flex-col gap-3">
        <InnerCard />
        <InnerCard />
        <InnerCard />
        <InnerCard />
      </div>
    </div>
  );
}
