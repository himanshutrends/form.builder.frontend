"use client";

import { NumberFieldConfig } from "@/lib/types";
import { useBuilderStore } from "@/lib/store/builder-store";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

interface NumberSettingsProps {
  field: NumberFieldConfig;
}

export function NumberSettings({ field }: NumberSettingsProps) {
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
        <Label htmlFor="min">Minimum Value</Label>
        <Input
          id="min"
          type="number"
          value={field.min || ""}
          onChange={(e) =>
            updateField(field.id, {
              min: e.target.value ? parseInt(e.target.value) : undefined,
            })
          }
        />
      </div>

      <div>
        <Label htmlFor="max">Maximum Value</Label>
        <Input
          id="max"
          type="number"
          value={field.max || ""}
          onChange={(e) =>
            updateField(field.id, {
              max: e.target.value ? parseInt(e.target.value) : undefined,
            })
          }
        />
      </div>

      <div>
        <Label htmlFor="step">Step</Label>
        <Input
          id="step"
          type="number"
          value={field.step || ""}
          onChange={(e) =>
            updateField(field.id, {
              step: e.target.value ? parseInt(e.target.value) : undefined,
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
