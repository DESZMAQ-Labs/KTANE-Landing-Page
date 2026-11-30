import { ChevronRight } from "lucide-react";
import { Link } from "react-router";
export default function LinkCard({
  currentPath,
  index,
  title,
  subtitle,
  path,
}) {
  return (
    <Link
      className="group w-full bg-base-100 border border-base-content/25 flex items-center flex-row px-5 py-7 rounded-md hover:border-base-content/50"
      to={currentPath + path} //get parent url then append path
    >
      <div className="group-hover:border-primary bg-base-300 border border-base-content/25 px-3 py-2 rounded-md transition-all">
        <p className="group-hover:text-primary text-base-content/25 transition-all">
          0{index}
        </p>
      </div>
      <div className="flex flex-col pl-5 w-full">
        <h2 className="text-base-content text-md font-semibold">{title}</h2>
        <p className="text-base-content/75 text-sm mt-1">{subtitle}</p>
      </div>
      <ChevronRight className="text-base-content group-hover:text-primary group-hover:scale-125 group-hover:pl-1 transition-all" />
    </Link>
  );
}
