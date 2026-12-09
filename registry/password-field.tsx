"use client";

import { Eye, EyeOff } from "lucide-react";
import { useId, useState, type InputHTMLAttributes } from "react";
import { actionClass, fieldClass } from "./app-controls";

export interface PasswordFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> {
  label: string;
}

export function PasswordField({
  label,
  id,
  disabled,
  ...props
}: PasswordFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeOff : Eye;
  const action = visible ? "Hide password" : "Show password";
  return (
    <div className="grid w-full min-w-0 gap-2">
      <label htmlFor={inputId} className="text-sm/5 font-medium text-label">
        {label}
      </label>
      <div className="flex min-w-0 items-center gap-2">
        <input
          {...props}
          id={inputId}
          type={visible ? "text" : "password"}
          disabled={disabled}
          className={fieldClass}
        />
        <button
          type="button"
          title={action}
          aria-label={action}
          aria-controls={inputId}
          onClick={() => setVisible(!visible)}
          disabled={disabled}
          className={actionClass}
        >
          <Icon size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
