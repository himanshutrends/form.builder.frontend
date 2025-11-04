"use client";

import {
  MultipleChoiceFieldConfig,
  CheckboxesFieldConfig,
  DropdownFieldConfig,
  MultiSelectFieldConfig,
} from "@/lib/types";
import { useBuilderStore } from "@/lib/store/builder-store";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";

type ChoiceField =
  | MultipleChoiceFieldConfig
  | CheckboxesFieldConfig
  | DropdownFieldConfig
  | MultiSelectFieldConfig;

interface ChoiceFieldSettingsProps {
  field: ChoiceField;
}

export function ChoiceFieldSettings({ field }: ChoiceFieldSettingsProps) {
  const updateField = useBuilderStore((state) => state.updateField);

  const addOption = () => {
    const newOption = {
      id: crypto.randomUUID(),
      label: `Option ${field.options.length + 1}`,
      value: `option${field.options.length + 1}`,
    };
    updateField(field.id, { options: [...field.options, newOption] });
  };

  const removeOption = (optionId: string) => {
    if (field.options.length > 1) {
      updateField(field.id, {
        options: field.options.filter((opt) => opt.id !== optionId),
      });
    }
  };

  const updateOption = (
    optionId: string,
    updates: Partial<{ label: string; value: string }>
  ) => {
    updateField(field.id, {
      options: field.options.map((opt) =>
        opt.id === optionId ? { ...opt, ...updates } : opt
      ),
    });
  };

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

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Options</Label>
          <Button size="sm" variant="outline" onClick={addOption}>
            <Plus className="h-3 w-3 mr-1" />
            Add Option
          </Button>
        </div>

        <div className="space-y-2">
          {field.options.map((option, index) => (
            <div key={option.id} className="flex gap-2">
              <Input
                value={option.label}
                onChange={(e) =>
                  updateOption(option.id, { label: e.target.value })
                }
                placeholder={`Option ${index + 1}`}
              />
              <Button
                size="icon"
                variant="ghost"
                onClick={() => removeOption(option.id)}
                disabled={field.options.length === 1}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      </div>

      {field.type === "multi-select" && "maxSelection" in field && (
        <div>
          <Label htmlFor="maxSelection">Max Selection</Label>
          <Input
            id="maxSelection"
            type="number"
            value={field.maxSelection || ""}
            onChange={(e) =>
              updateField(field.id, {
                maxSelection: e.target.value
                  ? parseInt(e.target.value)
                  : undefined,
              })
            }
            min={1}
          />
        </div>
      )}
    </div>
  );
}
