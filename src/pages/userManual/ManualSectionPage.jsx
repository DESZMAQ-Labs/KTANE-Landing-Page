import TextCard from "../../components/ui/TextCard";
import NestedCard from "../../components/ui/NestedCard";
import { ChevronLeft } from "lucide-react";
import { Link, useParams } from "react-router";
import { userManualData } from "./data/data";
import TechnicalLabel from "../../components/TechnicalLabel";
export default function ManualSectionPage() {
  //destructure the slug
  const { slug } = useParams();
  //get the same slug match
  const data = userManualData.find((p) => p.slug === slug);

  console.log("text", data.cards[1]);
  return (
    <div className="mt-10 mx-5 lg:mx-70 pt-10 flex flex-col  rounded">
      <div class="text-base-content/75 divider divider-start text-sm">
        <TechnicalLabel>/ {data.slug}</TechnicalLabel>
      </div>
      <div>
        <h1 className="text-4xl font-black text-white">{data.title}</h1>
        <div className="mt-10 mb-5">
          <TextCard data={data.cards[0].paragraphs} />
        </div>
        <div>
          <NestedCard data={data.cards[1]} />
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
