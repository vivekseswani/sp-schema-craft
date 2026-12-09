import { Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { BreadcrumbItem } from "@/lib/schema-definitions";

interface BreadcrumbFieldsProps {
  items: BreadcrumbItem[];
  errors: Record<string, string>;
  onUpdate: (id: number, key: "name" | "item", value: string) => void;
  onAdd: () => void;
  onRemove: (id: number) => void;
}

export function BreadcrumbFields({ items, errors, onUpdate, onAdd, onRemove }: BreadcrumbFieldsProps) {
  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const nameId = `breadcrumb-${item.id}-name`;
        const urlId = `breadcrumb-${item.id}-item`;
        const nameError = errors[nameId];
        const urlError = errors[urlId];
        return (
          <div key={item.id} className="rounded-lg border bg-muted/35 p-4">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex size-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {index + 1}
                </span>
                <span className="text-sm font-semibold">Page {index + 1}</span>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => onRemove(item.id)}
                disabled={items.length <= 2}
                className="size-8 text-muted-foreground hover:text-destructive"
              >
                <Trash2 />
                <span className="sr-only">Remove page {index + 1}</span>
              </Button>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor={nameId}>Page name <span className="text-destructive" aria-hidden="true">*</span></Label>
                <Input
                  id={nameId}
                  value={item.name}
                  onChange={(event) => onUpdate(item.id, "name", event.target.value)}
                  placeholder={index === 0 ? "Home" : "Guides"}
                  maxLength={200}
                  className="min-h-11 bg-background shadow-none"
                  aria-invalid={Boolean(nameError)}
                  aria-describedby={nameError ? `${nameId}-error` : undefined}
                />
                {nameError && <p id={`${nameId}-error`} className="text-xs font-medium text-destructive">{nameError}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor={urlId}>Page URL <span className="text-destructive" aria-hidden="true">*</span></Label>
                <Input
                  id={urlId}
                  type="url"
                  value={item.item}
                  onChange={(event) => onUpdate(item.id, "item", event.target.value)}
                  placeholder={index === 0 ? "https://example.com" : "https://example.com/guides"}
                  maxLength={500}
                  className="min-h-11 bg-background shadow-none"
                  aria-invalid={Boolean(urlError)}
                  aria-describedby={urlError ? `${urlId}-error` : undefined}
                />
                {urlError && <p id={`${urlId}-error`} className="text-xs font-medium text-destructive">{urlError}</p>}
              </div>
            </div>
          </div>
        );
      })}
      <Button type="button" variant="outline" onClick={onAdd} className="w-full border-dashed">
        <Plus /> Add breadcrumb item
      </Button>
      <p className="text-xs leading-5 text-muted-foreground">List pages from the broadest level to the current page. At least two items are required.</p>
    </div>
  );
}
