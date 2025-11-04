"use client";

import { FieldConfig, TextareaFieldConfig } from "@/lib/types";
import { useBuilderStore } from "@/lib/store/builder-store";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

interface TextareaSettingsProps {
  field: TextareaFieldConfig;
}

export function TextareaSettings({ field }: TextareaSettingsProps) {
  const updateField = useBuilderStore((state) => state.updateField);

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="label">Label</Label>
        <Input
          id="label"
          value={field.label}
          onChange={(e) => updateField(field.id, { label: e.target.value })}
        />
      </div>

      <div>
        <Label htmlFor="placeholder">Placeholder</Label>
        <Input
          id="placeholder"
          value={field.placeholder || ""}
          onChange={(e) =>
            updateField(field.id, { placeholder: e.target.value })
          }
        />
      </div>

      <div>
        <Label htmlFor="rows">Rows</Label>
        <Input
          id="rows"
          type="number"
          value={field.rows || 4}
          onChange={(e) =>
            updateField(field.id, { rows: parseInt(e.target.value) })
          }
          min={2}
          max={20}
        />
      </div>

      <div>
        <Label htmlFor="maxLength">Max Length</Label>
        <Input
          id="maxLength"
          type="number"
          value={field.maxLength || ""}
          onChange={(e) =>
            updateField(field.id, {
              maxLength: e.target.value ? parseInt(e.target.value) : undefined,
            })
          }
        />
      </div>

      <div>
        <Label htmlFor="helperText">Helper Text</Label>
        <Textarea
          id="helperText"
          value={field.helperText || ""}
          onChange={(e) =>
            updateField(field.id, { helperText: e.target.value })
          }
          rows={2}
        />
      </div>

      <div className="flex items-center justify-between">
        <Label htmlFor="required">Required Field</Label>
        <Switch
          id="required"
          checked={field.required || false}
          onCheckedChange={(checked) =>
            updateField(field.id, { required: checked })
          }
        />
      </div>
    </div>
  );
}
