// Text input with label, hint and error message, used by every form.
import { forwardRef, useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  icon?: ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(function Input(props, ref) {
  const { label, hint, error, icon, className, id, ...rest } = props;
  const autoId = useId();
  const inputId = id ?? autoId;
  const messageId = inputId + "-message";

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="mb-1.5 block text-sm font-semibold text-ink-800">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-ink-400">{icon}</span>
        )}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? messageId : undefined}
          className={cn(
            "h-11 w-full rounded-[var(--radius-control)] border bg-white px-3.5 text-sm text-ink-900 placeholder:text-ink-400 transition-colors focus:outline-none focus:ring-2",
            icon ? "pl-10" : "",
            error
              ? "border-danger-600 focus:ring-danger-600/20"
              : "border-ink-200 hover:border-ink-300 focus:border-ink-900 focus:ring-ink-900/10",
            className
          )}
          {...rest}
        />
      </div>
      {(error || hint) && (
        <p id={messageId} className={cn("mt-1.5 text-xs", error ? "text-danger-600" : "text-ink-500")}>
          {error ?? hint}
        </p>
      )}
    </div>
  );
});

export default Input;
