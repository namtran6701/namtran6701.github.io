// @ts-nocheck
import { MessageCircle, Plus, Settings } from "lucide-react";
import { ThreeDIconButton } from "../components/buttons/three-d-icon-button.tsx";
export default function Demo() { return (<div className="flex items-center justify-center gap-3">
        <ThreeDIconButton label="Add" variant="solid">
          <Plus size={16} strokeWidth={2} aria-hidden />
        </ThreeDIconButton>
        <ThreeDIconButton label="Settings" variant="soft">
          <Settings size={16} strokeWidth={2} aria-hidden />
        </ThreeDIconButton>
        <ThreeDIconButton label="Add muted" variant="muted">
          <MessageCircle size={16} strokeWidth={2} aria-hidden />
        </ThreeDIconButton>
      </div>); }
