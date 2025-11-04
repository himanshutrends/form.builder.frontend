"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { FieldConfig } from "@/lib/types";
import { useBuilderStore } from "@/lib/store/builder-store";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GripVertical, Copy, Trash2 } from "lucide-react";
import { FieldPreview } from "./field-preview";
import { cn } from "@/lib/utils";

interface DroppableFieldProps {
  field: FieldConfig;
}

export function DroppableField({ field }: DroppableFieldProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: field.id });

  const selectedFieldId = useBuilderStore((state) => state.selectedFieldId);
  const setSelectedField = useBuilderStore((state) => state.setSelectedField);
  const removeField = useBuilderStore((state) => state.removeField);
  const duplicateField = useBuilderStore((state) => state.duplicateField);

  const isSelected = selectedFieldId === field.id;

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style}>
      <Card
        className={cn(
          "p-4 cursor-pointer transition-all",
          isSelected && "ring-2 ring-primary",
          isDragging && "opacity-50"
        )}
        onClick={() => setSelectedField(field.id)}
      >
        <div className="flex items-start gap-3">
          {/* Drag Handle - Larger touch target on mobile */}
          <button
            className="cursor-grab active:cursor-grabbing mt-1 text-muted-foreground hover:text-foreground touch-none p-1 -m-1"
            {...attributes}
            {...listeners}
          >
            <GripVertical className="h-6 w-6 md:h-5 md:w-5" />
          </button>

          {/* Field Preview */}
          <div className="flex-1 min-w-0">
            <FieldPreview field={field} />
          </div>

          {/* Actions - Larger touch targets on mobile */}
          <div className="flex gap-1">
            <Button
              size="icon"
              variant="ghost"
              className="h-9 w-9 md:h-8 md:w-8"
              onClick={(e) => {
                e.stopPropagation();
                duplicateField(field.id);
              }}
            >
              <Copy className="h-5 w-5 md:h-4 md:w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-9 w-9 md:h-8 md:w-8"
              onClick={(e) => {
                e.stopPropagation();
                removeField(field.id);
              }}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
