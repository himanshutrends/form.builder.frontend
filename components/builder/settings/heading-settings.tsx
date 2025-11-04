"use client";

import { HeadingFieldConfig } from "@/lib/types";
import { useBuilderStore } from "@/lib/store/builder-store";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface HeadingSettingsProps {
  field: HeadingFieldConfig;
}

export function HeadingSettings({ field }: HeadingSettingsProps) {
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
        <Label htmlFor="content">Heading Text</Label>
        <Textarea
          id="content"
          value={field.content}
          onChange={(e) => updateField(field.id, { content: e.target.value })}
          placeholder="Enter heading text..."
          rows={2}
        />
      </div>

      <div>
        <Label htmlFor="level">Heading Level</Label>
        <Select
          value={String(field.level)}
          onValueChange={(value) =>
            updateField(field.id, { level: Number(value) as 1 | 2 | 3 })
          }
        >
          <SelectTrigger id="level">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1">H1 - Large</SelectItem>
            <SelectItem value="2">H2 - Medium</SelectItem>
            <SelectItem value="3">H3 - Small</SelectItem>
          </SelectContent>
        </Select>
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
