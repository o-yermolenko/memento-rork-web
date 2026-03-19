import { useId } from "react";
import "./TextPrompt.css";

interface TextPromptProps {
  label: string;
  placeholder?: string;
  minLength?: number;
  value: string;
  onChange: (value: string) => void;
  helperText?: string;
}

export function TextPrompt({
  label,
  placeholder = "Write your thoughts here...",
  minLength = 10,
  value,
  onChange,
  helperText,
}: TextPromptProps) {
  const id = useId();
  const isValid = value.trim().length >= minLength;
  const charCount = value.trim().length;

  return (
    <div className="text-prompt">
      <label htmlFor={id} className="text-prompt-label">
        {label}
      </label>
      {helperText && <p className="text-prompt-helper">{helperText}</p>}
      <textarea
        id={id}
        className="text-prompt-input"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
      />
      <div className="text-prompt-footer">
        <span className={`text-prompt-count ${isValid ? "valid" : ""}`}>
          {charCount} / {minLength} min
        </span>
        {isValid && <span className="text-prompt-check">Ready to continue</span>}
      </div>
    </div>
  );
}

/** Check if a TextPrompt value meets minimum requirements */
export function isTextPromptValid(value: string, minLength = 10): boolean {
  return value.trim().length >= minLength;
}
