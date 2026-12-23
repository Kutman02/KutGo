import { useId, type ComponentProps, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

const CONTROL =
  'w-full rounded-[16px] border-0 bg-surface-2 px-4 text-[16px] text-ink placeholder:text-muted/80 ' +
  'transition focus:bg-surface focus:outline-none focus:ring-2 focus:ring-brand ' +
  'aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-red-500';

interface FieldWrapperProps {
  id: string;
  label?: string;
  hint?: ReactNode;
  error?: string;
  required?: boolean;
  children: ReactNode;
}

function FieldWrapper({ id, label, hint, error, required, children }: FieldWrapperProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-semibold text-ink">
          {label}
          {required && <span className="ml-0.5 text-red-500">*</span>}
        </label>
      )}
      {children}
      {error ? (
        <p className="text-xs font-medium text-red-500">{error}</p>
      ) : (
        hint && <p className="text-xs text-muted">{hint}</p>
      )}
    </div>
  );
}

interface InputProps extends ComponentProps<'input'> {
  label?: string;
  hint?: ReactNode;
  error?: string;
}

export function Input({ label, hint, error, className, id, required, ...rest }: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <FieldWrapper id={inputId} label={label} hint={hint} error={error} required={required}>
      <input
        id={inputId}
        aria-invalid={Boolean(error)}
        required={required}
        className={cn(CONTROL, 'h-12', className)}
        {...rest}
      />
    </FieldWrapper>
  );
}

interface TextareaProps extends ComponentProps<'textarea'> {
  label?: string;
  hint?: ReactNode;
  error?: string;
}

export function Textarea({ label, hint, error, className, id, required, rows = 3, ...rest }: TextareaProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <FieldWrapper id={inputId} label={label} hint={hint} error={error} required={required}>
      <textarea
        id={inputId}
        rows={rows}
        aria-invalid={Boolean(error)}
        required={required}
        className={cn(CONTROL, 'resize-none py-3', className)}
        {...rest}
      />
    </FieldWrapper>
  );
}
