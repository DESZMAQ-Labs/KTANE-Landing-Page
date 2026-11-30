import TextCard from "../../components/ui/TextCard";
export default function AboutGame() {
  return (
    <div className="mt-10 mx-60 pt-10 flex flex-col  rounded">
      <div class="text-base-content/75 divider divider-start text-sm">
        // MANUAL / ABOUT
      </div>
      <div>
        <h1 className="text-3xl font-bold">About the Game</h1>
        <div className="mt-5">
          <TextCard />
        </div>
      </div>
    </div>
  );
}
