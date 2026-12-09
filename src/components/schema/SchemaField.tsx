import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { FieldDefinition } from "@/lib/schema-definitions";

interface SchemaFieldProps {
  field: FieldDefinition;
  value: string;
  error: string | undefined;
  onChange: (value: string) => void;
}

export function SchemaField({ field, value, error, onChange }: SchemaFieldProps) {
  const id = `schema-field-${field.key}`;
  const helpId = `${id}-help`;
  const errorId = `${id}-error`;
  const describedBy = error ? errorId : field.help ? helpId : undefined;
  const sharedClassName = "min-h-11 border-input bg-background shadow-none focus-visible:ring-2 focus-visible:ring-ring/25";

  return (
    <div className={cn("space-y-2", field.full && "sm:col-span-2")}>
      <div className="flex items-baseline justify-between gap-3">
        <Label htmlFor={id} className="text-sm font-semibold text-foreground">
          {field.label}
          {field.required && (
            <>
              <span className="ml-1 text-destructive" aria-hidden="true">*</span>
              <span className="sr-only"> (required)</span>
            </>
          )}
        </Label>
        {!field.required && <span className="text-xs text-muted-foreground">Optional</span>}
      </div>

      {field.kind === "select" ? (
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={cn(sharedClassName, "w-full rounded-md border px-3 text-sm text-foreground outline-none")}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
        >
          {field.options?.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      ) : field.kind === "textarea" || field.kind === "urlList" ? (
        <Textarea
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={field.placeholder}
          maxLength={field.maxLength}
          rows={field.kind === "urlList" ? 3 : 3}
          className={cn(sharedClassName, "resize-y")}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
        />
      ) : (
        <Input
          id={id}
          type={field.kind === "searchTemplate" ? "url" : field.kind}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={field.placeholder}
          maxLength={field.maxLength}
          min={field.min}
          max={field.max}
          step={field.step}
          className={sharedClassName}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
        />
      )}

      {error ? (
        <p id={errorId} className="text-xs font-medium text-destructive">{error}</p>
      ) : field.help ? (
        <p id={helpId} className="text-xs leading-5 text-muted-foreground">{field.help}</p>
      ) : null}
    </div>
  );
}
