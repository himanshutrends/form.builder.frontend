"use client";

import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Menu } from "lucide-react";
import { FIELD_TYPES_METADATA } from "@/lib/types";
import { useBuilderStore } from "@/lib/store/builder-store";
import { LucideIcon } from "lucide-react";
import * as Icons from "lucide-react";

export function MobileFieldsToolbar() {
  const [isOpen, setIsOpen] = useState(false);
  const addField = useBuilderStore((state) => state.addField);

  const handleAddField = (type: any) => {
    addField(type);
    setIsOpen(false); // Close sheet after adding field
  };

  // Group fields by category
  const groupedFields = FIELD_TYPES_METADATA.reduce(
    (acc, field) => {
      if (!acc[field.category]) {
        acc[field.category] = [];
      }
      acc[field.category].push(field);
      return acc;
    },
    {} as Record<string, typeof FIELD_TYPES_METADATA>
  );

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="lg:hidden fixed bottom-6 left-6 z-50 h-14 w-14 rounded-full shadow-lg"
        >
          <Menu className="h-6 w-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-80">
        <SheetHeader>
          <SheetTitle>Form Fields</SheetTitle>
          <SheetDescription>
            Select a field type to add to your form
          </SheetDescription>
        </SheetHeader>

        <ScrollArea className="h-[calc(100vh-120px)] mt-6">
          <div className="space-y-6">
            {Object.entries(groupedFields).map(([category, fields]) => (
              <div key={category}>
                <h3 className="font-semibold text-sm uppercase text-muted-foreground mb-3">
                  {category}
                </h3>
                <div className="space-y-2">
                  {fields.map((field) => {
                    const IconComponent = (Icons as any)[field.icon] as LucideIcon;
                    return (
                      <Button
                        key={field.type}
                        variant="outline"
                        className="w-full justify-start h-auto py-3"
                        onClick={() => handleAddField(field.type)}
                      >
                        <div className="flex items-start gap-3">
                          {IconComponent && (
                            <IconComponent className="h-5 w-5 shrink-0 mt-0.5" />
                          )}
                          <div className="flex-1 text-left">
                            <div className="font-medium">{field.label}</div>
                            <div className="text-xs text-muted-foreground">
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
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
