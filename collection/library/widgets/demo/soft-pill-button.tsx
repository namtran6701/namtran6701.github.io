// @ts-nocheck
import { ArrowRight } from "lucide-react";
import { SoftPillButton } from "../components/buttons/soft-pill-button.tsx";
export default function Demo() { return (<div className="flex flex-wrap items-center justify-center gap-3">
        <SoftPillButton>
          Book now
          <ArrowRight size={15} strokeWidth={2} aria-hidden />
        </SoftPillButton>
        <SoftPillButton variant="dark">Subscribe</SoftPillButton>
      </div>); }
