"use client";

import { FIELD_TYPES_METADATA, createDefaultFieldConfig } from "@/lib/types";
import { useBuilderStore } from "@/lib/store/builder-store";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import * as Icons from "lucide-react";
import { LucideIcon } from "lucide-react";

export function FieldsToolbar() {
  const addField = useBuilderStore((state) => state.addField);

  const handleAddField = (type: any) => {
    const newField = createDefaultFieldConfig(type);
    addField(newField);
  };

  // Group fields by category
  const groupedFields = FIELD_TYPES_METADATA.reduce((acc, field) => {
    if (!acc[field.category]) {
      acc[field.category] = [];
    }
    acc[field.category].push(field);
    return acc;
  }, {} as Record<string, typeof FIELD_TYPES_METADATA>);

  return (
    <div className="p-4 space-y-6">
      <div>
        <h3 className="font-semibold mb-2">Add Fields</h3>
        <p className="text-sm text-muted-foreground">
          Click to add a field to your form
        </p>
      </div>

      {Object.entries(groupedFields).map(([category, fields]) => (
        <div key={category}>
          <h4 className="text-xs font-medium text-muted-foreground uppercase mb-2">
            {category}
          </h4>
          <div className="space-y-1">
            {fields.map((field) => {
              const IconComponent = (Icons as any)[field.icon] as LucideIcon;
              return (
                <Button
                  key={field.type}
                  variant="ghost"
                  className="w-full justify-start h-auto py-2"
                  onClick={() => handleAddField(field.type)}
                >
                  <div className="flex items-start gap-2 text-left">
                    {IconComponent && (
                      <IconComponent className="h-4 w-4 mt-0.5 shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm">{field.label}</div>
                      <div className="text-xs text-muted-foreground truncate">
                        {field.description}
                      </div>
                    </div>
                  </div>
                </Button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
