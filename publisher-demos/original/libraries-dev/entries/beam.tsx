import { Search } from "lucide-react";
import { BorderBeam } from "border-beam";

export default function BorderBeamDemo() {
  return (
    <BorderBeam>
      <div className="flex items-center gap-2 rounded-xl bg-surface px-5 py-4 text-sm font-medium">
        <Search size={17} aria-hidden="true" /> Search your workspace
      </div>
    </BorderBeam>
  );
}
