import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  AlertCircle,
  Braces,
  Check,
  CheckCircle2,
  Copy,
  Download,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";

import { BreadcrumbFields } from "@/components/schema/BreadcrumbFields";
import { JsonPreview } from "@/components/schema/JsonPreview";
import { SchemaField } from "@/components/schema/SchemaField";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { generateSchema } from "@/lib/schema-generator";
import {
  SCHEMA_DEFINITIONS,
  SCHEMA_OPTIONS,
  createBreadcrumbs,
  createInitialValues,
  emptyValues,
  type SchemaType,
} from "@/lib/schema-definitions";

export function SchemaGenerator() {
  const [type, setType] = useState<SchemaType>("Organization");
  const [values, setValues] = useState(createInitialValues);
  const [breadcrumbs, setBreadcrumbs] = useState(createBreadcrumbs);
  const [nextBreadcrumbId, setNextBreadcrumbId] = useState(3);
  const [attempted, setAttempted] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [copied, setCopied] = useState(false);

  const definition = SCHEMA_DEFINITIONS[type];
  const result = useMemo(
    () => generateSchema(type, values[type], breadcrumbs),
    [type, values, breadcrumbs],
  );
  const visibleErrors = attempted ? result.errors : {};
  const errorCount = Object.keys(result.errors).length;

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  function changeType(nextType: SchemaType) {
    setType(nextType);
    setAttempted(false);
    setGenerated(false);
    setCopied(false);
  }

  function updateValue(key: string, value: string) {
    setValues((current) => ({
      ...current,
      [type]: { ...current[type], [key]: value },
    }));
    setGenerated(false);
    setCopied(false);
  }

  function updateBreadcrumb(id: number, key: "name" | "item", value: string) {
    setBreadcrumbs((current) =>
      current.map((item) => (item.id === id ? { ...item, [key]: value } : item)),
    );
    setGenerated(false);
    setCopied(false);
  }

  function addBreadcrumb() {
    setBreadcrumbs((current) => [...current, { id: nextBreadcrumbId, name: "", item: "" }]);
    setNextBreadcrumbId((current) => current + 1);
    setGenerated(false);
  }

  function removeBreadcrumb(id: number) {
    setBreadcrumbs((current) => (current.length > 2 ? current.filter((item) => item.id !== id) : current));
    setGenerated(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);
    setGenerated(result.isValid);
    if (result.isValid) {
      toast.success(`${definition.label} schema is valid and ready to use.`);
    } else {
      toast.error("Please correct the highlighted fields before using your schema.");
    }
  }

  function handleReset() {
    setValues((current) => ({ ...current, [type]: emptyValues(type) }));
    if (type === "BreadcrumbList") {
      setBreadcrumbs(createBreadcrumbs());
      setNextBreadcrumbId(3);
    }
    setAttempted(false);
    setGenerated(false);
    setCopied(false);
    toast.success(`${definition.label} form has been reset.`);
  }

  async function handleCopy() {
    if (!result.isValid) return;
    try {
      await navigator.clipboard.writeText(result.json);
      setCopied(true);
      toast.success("JSON-LD copied to your clipboard.");
    } catch {
      toast.error("Your browser blocked clipboard access. Please allow clipboard access and try again.");
    }
  }

  function handleDownload() {
    if (!result.isValid) return;
    const blob = new Blob([result.json], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${type.toLowerCase()}-schema.json`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    toast.success("JSON file downloaded.");
  }

  return (
    <section id="generator" className="scroll-mt-20 border-y bg-muted/35 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-accent-foreground">Schema generator</p>
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">Your markup, ready in minutes</h2>
          <p className="mt-3 leading-7 text-muted-foreground">Choose a schema type and add your details. Your JSON-LD updates instantly as you type.</p>
        </div>

        <div className="overflow-hidden rounded-xl border bg-card shadow-card lg:grid lg:grid-cols-2">
          <div className="p-5 sm:p-8">
            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-7">
                <div className="mb-3 flex items-center gap-2">
                  <span className="flex size-6 items-center justify-center rounded-full bg-accent/15 text-xs font-bold text-accent-foreground">1</span>
                  <Label htmlFor="schema-type" className="text-base font-bold text-primary">Choose a schema type</Label>
                </div>
                <select
                  id="schema-type"
                  value={type}
                  onChange={(event) => {
                    const nextOption = SCHEMA_OPTIONS.find((option) => option.value === event.target.value);
                    if (nextOption) changeType(nextOption.value);
                  }}
                  className="min-h-12 w-full rounded-md border border-input bg-background px-3 text-sm font-medium text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/25"
                >
                  {SCHEMA_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{definition.description}</p>
              </div>

              <div className="mb-6 flex items-center gap-2 border-t pt-6">
                <span className="flex size-6 items-center justify-center rounded-full bg-accent/15 text-xs font-bold text-accent-foreground">2</span>
                <h3 className="text-base font-bold text-primary">Add your details</h3>
              </div>

              {type === "BreadcrumbList" ? (
                <BreadcrumbFields
                  items={breadcrumbs}
                  errors={visibleErrors}
                  onUpdate={updateBreadcrumb}
                  onAdd={addBreadcrumb}
                  onRemove={removeBreadcrumb}
                />
              ) : (
                <div className="grid gap-5 sm:grid-cols-2">
                  {definition.fields.map((field) => (
                    <SchemaField
                      key={field.key}
                      field={field}
                      value={values[type][field.key] ?? ""}
                      error={visibleErrors[field.key]}
                      onChange={(value) => updateValue(field.key, value)}
                    />
                  ))}
                </div>
              )}

              {attempted && !result.isValid && (
                <div className="mt-6 flex gap-3 rounded-lg border border-destructive/20 bg-destructive/5 p-4 text-destructive" role="alert">
                  <AlertCircle className="mt-0.5 size-5 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold">A few details need your attention</p>
                    <p className="mt-1 text-sm leading-6">Correct {errorCount} highlighted {errorCount === 1 ? "field" : "fields"} to enable copying and downloading.</p>
                  </div>
                </div>
              )}

              {generated && result.isValid && (
                <div className="mt-6 flex gap-3 rounded-lg border border-accent/30 bg-accent/10 p-4 text-accent-foreground" role="status">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" />
                  <div>
                    <p className="text-sm font-semibold">Your schema is ready</p>
                    <p className="mt-1 text-sm leading-6">Copy the JSON-LD or download it as a JSON file.</p>
                  </div>
                </div>
              )}

              <div className="mt-7 flex flex-col gap-3 border-t pt-6 sm:flex-row">
                <Button type="submit" size="lg" className="min-h-11 flex-1 font-semibold">
                  {generated && result.isValid ? <CheckCircle2 /> : <Sparkles />}
                  {generated && result.isValid ? "Schema Generated" : "Generate Schema"}
                </Button>
                <Button type="button" variant="outline" size="lg" onClick={handleReset} className="min-h-11 sm:px-5">
                  <RotateCcw /> Reset
                </Button>
              </div>
            </form>
          </div>

          <div id="generated-code" className="flex min-w-0 flex-col bg-code lg:border-l lg:border-code-line">
            <div className="border-b border-code-line bg-code px-5 py-5 sm:px-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Braces className="size-5 text-accent" />
                    <h3 className="font-semibold text-code-foreground">JSON-LD output</h3>
                  </div>
                  <p className="mt-1 flex items-center gap-2 text-xs text-code-muted">
                    <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                    Live preview
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button type="button" variant="code" size="sm" onClick={handleCopy} disabled={!result.isValid}>
                    {copied ? <Check className="text-accent" /> : <Copy />}
                    {copied ? "Copied" : "Copy Code"}
                  </Button>
                  <Button type="button" variant="code" size="sm" onClick={handleDownload} disabled={!result.isValid}>
                    <Download /> Download JSON
                  </Button>
                </div>
              </div>
            </div>

            <JsonPreview json={result.json} />

            <div className="mt-auto border-t border-code-line bg-code px-5 py-4 sm:px-6">
              <div className="flex items-center justify-between gap-4 text-xs">
                <span className="flex items-center gap-2 text-code-muted">
                  {result.isValid ? <CheckCircle2 className="size-4 text-accent" /> : <AlertCircle className="size-4 text-code-muted" />}
                  {result.isValid ? "Valid JSON-LD" : "Complete the required fields"}
                </span>
                <span className="font-medium text-code-muted">{definition.label}</span>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-5 text-center text-sm text-muted-foreground">
          Add the output to your page inside a <code className="rounded bg-secondary px-1.5 py-1 font-mono text-xs text-secondary-foreground">{`<script type="application/ld+json">`}</code> tag.
        </p>
      </div>
    </section>
  );
}
