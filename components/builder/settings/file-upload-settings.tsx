"use client";

import { FileUploadFieldConfig } from "@/lib/types";
import { useBuilderStore } from "@/lib/store/builder-store";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

interface FileUploadSettingsProps {
  field: FileUploadFieldConfig;
}

export function FileUploadSettings({ field }: FileUploadSettingsProps) {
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
        <Label htmlFor="maxSize">Max File Size (MB)</Label>
        <Input
          id="maxSize"
          type="number"
          value={field.maxSize || ""}
          onChange={(e) =>
            updateField(field.id, {
              maxSize: e.target.value ? parseInt(e.target.value) : undefined,
            })
          }
          min={1}
        />
      </div>

      <div>
        <Label htmlFor="maxFiles">Max Files</Label>
        <Input
          id="maxFiles"
          type="number"
          value={field.maxFiles || ""}
          onChange={(e) =>
            updateField(field.id, {
              maxFiles: e.target.value ? parseInt(e.target.value) : undefined,
            })
          }
          min={1}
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
