"use client";

import { TextFieldConfig } from "@/lib/types";
import { useBuilderStore } from "@/lib/store/builder-store";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface TextSettingsProps {
  field: TextFieldConfig;
}

export function TextSettings({ field }: TextSettingsProps) {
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
      </div>

      <div>
        <Label htmlFor="content">Text Content</Label>
        <Textarea
          id="content"
          value={field.content}
          onChange={(e) => updateField(field.id, { content: e.target.value })}
          placeholder="Enter text content..."
          rows={4}
        />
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
