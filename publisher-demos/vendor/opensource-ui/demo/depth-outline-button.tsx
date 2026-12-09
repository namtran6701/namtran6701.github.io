// @ts-nocheck
import { ArrowRight } from "lucide-react";
import { DepthOutlineButton } from "../components/buttons/depth-outline-button.tsx";
export default function Demo() { return (<div className="flex flex-wrap items-center justify-center gap-3">
        <DepthOutlineButton>Learn more</DepthOutlineButton>
        <DepthOutlineButton size="lg">
          Continue
          <ArrowRight size={15} strokeWidth={2} aria-hidden />
        </DepthOutlineButton>
      </div>); }
