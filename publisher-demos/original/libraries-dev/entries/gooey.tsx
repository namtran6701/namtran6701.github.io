import { useState } from "react";
import { Bell, Plus, Settings } from "lucide-react";
import { Liquid } from "liquid-gooey";

export default function LiquidDemo() {
  const [open, setOpen] = useState(false);
  const buttons = [
    { Icon: Bell, label: "Notifications", offset: -54 },
    { Icon: Settings, label: "Settings", offset: 54 },
  ];

  return (
    <div className="relative grid h-28 w-52 place-items-center">
      <Liquid fill="#2870f0" blur={6} contrast={18}>
        {buttons.map(({ Icon, label, offset }) => (
          <Liquid.Item
            key={label}
            x={open ? offset : 0}
            y={0}
            transition="bouncy"
          >
            <button
              aria-label={label}
              aria-hidden={!open}
              tabIndex={open ? 0 : -1}
              type="button"
              onClick={() => setOpen(false)}
              className="grid size-11 place-items-center rounded-full text-white"
            >
              <Icon size={17} aria-hidden="true" />
            </button>
          </Liquid.Item>
        ))}
        <Liquid.Item x={0} y={0} transition="bouncy">
          <button
            type="button"
            aria-label="Toggle quick actions"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="grid size-11 place-items-center rounded-full bg-info text-white"
          >
            <Plus size={19} aria-hidden="true" />
          </button>
        </Liquid.Item>
      </Liquid>
    </div>
  );
}
