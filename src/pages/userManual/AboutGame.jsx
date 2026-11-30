import TextCard from "../../components/ui/TextCard";
import NestedCard from "../../components/ui/NestedCard";
import { ChevronLeft } from "lucide-react";
import { Link } from "react-router";
export default function AboutGame() {
  return (
    <div className="mt-10 mx-60 pt-10 flex flex-col  rounded">
      <div class="text-base-content/75 divider divider-start text-sm">
        // MANUAL / ABOUT
      </div>
      <div>
        <h1 className="text-3xl font-bold">About the Game</h1>
        <div className="mt-10 mb-5">
          <TextCard />
        </div>
        <div>
          <NestedCard />
        </div>
      </div>
      <div className="my-5">
        <Link
          to={"/user-manual"}
          className="flex flex-row items-center bg-base-100 border border-base-content/25 rounded-lg w-fit p-3 hover:bg-base-300"
        >
          <ChevronLeft className="pt-1" />
          <h1 className="ml-1 text-base-content font-bold">
            Back to User Manual
          </h1>
        </Link>
      </div>
    </div>
  );
}
