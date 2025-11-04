"use client";

import { DividerFieldConfig } from "@/lib/types";
import { useBuilderStore } from "@/lib/store/builder-store";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface DividerSettingsProps {
  field: DividerFieldConfig;
}

export function DividerSettings({ field }: DividerSettingsProps) {
  const updateField = useBuilderStore((state) => state.updateField);

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="label">Field Label</Label>
        <Input
          id="label"
          value={field.label}
          onChange={(e) => updateField(field.id, { label: e.target.value })}
          placeholder="Enter label..."
        />
        <p className="text-xs text-muted-foreground mt-1">
          Label is for internal reference only and won&apos;t be displayed.
        </p>
      </div>

      <div>
        <Label htmlFor="helperText">Helper Text (optional)</Label>
        <Input
          id="helperText"
          value={field.helperText || ""}
          onChange={(e) =>
            updateField(field.id, { helperText: e.target.value })
          }
          placeholder="Add helper text..."
        />
      </div>
    </div>
  );
}
