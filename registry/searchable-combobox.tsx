"use client";

import { OptionPicker, type PickerOption } from "./option-picker";

export function SearchableCombobox({
  label,
  options,
  value,
  onValueChange,
  placeholder = "Choose an option",
}: {
  label: string;
  options: readonly PickerOption[];
  value: string | null;
  onValueChange: (id: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="grid w-full min-w-0 gap-2">
      <p className="text-sm/5 font-medium text-label">{label}</p>
      <OptionPicker
        label={label}
        options={options}
        selected={value === null ? [] : [value]}
        triggerText={
          options.find((option) => option.id === value)?.label ?? placeholder
        }
        onChoose={onValueChange}
      />
    </div>
  );
}
