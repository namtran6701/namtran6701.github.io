// @ts-nocheck
import { ArrowRight } from "lucide-react";
import { SoftUiButton } from "../components/buttons/soft-ui-button.tsx";
export default function Demo() { return (<div className="flex flex-wrap items-center justify-center gap-3 rounded-2xl bg-neutral-100 p-4">
        <SoftUiButton>
          Get started
          <ArrowRight size={15} strokeWidth={2} aria-hidden />
        </SoftUiButton>
        <SoftUiButton size="sm">Cancel</SoftUiButton>
      </div>); }
