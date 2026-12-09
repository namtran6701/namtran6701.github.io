// @ts-nocheck
import { ArrowRight } from "lucide-react";
import { ThreeDButton } from "../components/buttons/three-d-button.tsx";
export default function Demo() { return (<div className="flex flex-wrap items-center justify-center gap-3">
        <ThreeDButton>
          Continue
          <ArrowRight size={15} strokeWidth={2} aria-hidden />
        </ThreeDButton>
        <ThreeDButton variant="soft">Cancel</ThreeDButton>
        <ThreeDButton variant="muted" size="sm">
          Learn more
        </ThreeDButton>
      </div>); }
