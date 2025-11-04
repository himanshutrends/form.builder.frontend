"use client";

import { RatingFieldConfig } from "@/lib/types";
import { useBuilderStore } from "@/lib/store/builder-store";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface RatingSettingsProps {
  field: RatingFieldConfig;
}

export function RatingSettings({ field }: RatingSettingsProps) {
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
        <Label htmlFor="maxRating">Max Rating</Label>
        <Input
          id="maxRating"
          type="number"
          value={field.maxRating || 5}
          onChange={(e) =>
            updateField(field.id, { maxRating: parseInt(e.target.value) })
          }
          min={1}
          max={10}
        />
      </div>

      <div>
        <Label htmlFor="icon">Icon Style</Label>
        <Select
          value={field.icon || "star"}
          onValueChange={(value) =>
            updateField(field.id, { icon: value as "star" | "heart" })
          }
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="star">Star ⭐</SelectItem>
            <SelectItem value="heart">Heart ❤️</SelectItem>
          </SelectContent>
        </Select>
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
