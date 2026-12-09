"use client";

import { X } from "lucide-react";
import { OptionPicker, type PickerOption } from "./option-picker";

export function MultiSelect({
  label,
  options,
  value,
  onValueChange,
}: {
  label: string;
  options: readonly PickerOption[];
  value: readonly string[];
  onValueChange: (ids: string[]) => void;
}) {
  const selected = options.filter((option) => value.includes(option.id));
  function remove(id: string) {
    onValueChange(value.filter((key) => key !== id));
  }
  return (
    <div className="grid w-full min-w-0 gap-2">
      <p className="text-sm/5 font-medium text-label">{label}</p>
      <OptionPicker
        label={label}
        options={options}
        selected={value}
        multiple
        triggerText={
          selected.length ? selected.length + " selected" : "Choose options"
        }
        onChoose={(id) =>
          value.includes(id) ? remove(id) : onValueChange([...value, id])
        }
      />
      {selected.length > 0 && (
        <ul aria-label={"Selected " + label} className="flex flex-wrap gap-2">
          {selected.map((option) => (
            <li
              key={option.id}
              className="flex max-w-full items-center rounded-lg bg-fill ps-3 text-sm/5 text-label"
            >
              <span className="min-w-0 wrap-anywhere">{option.label}</span>
              <button
                type="button"
                title={"Remove " + option.label}
                aria-label={"Remove " + option.label}
                onClick={() => remove(option.id)}
                className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg hover:bg-separator focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
              >
                <X size={14} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
