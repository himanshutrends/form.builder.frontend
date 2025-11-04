"use client";

import { useState, useEffect } from "react";
import { useBuilderStore } from "@/lib/store/builder-store";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { FieldSettingsPanel } from "./field-settings-panel";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

interface MobileFieldSettingsProps {
  formId: string;
}

export function MobileFieldSettings({ formId }: MobileFieldSettingsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const selectedFieldId = useBuilderStore((state) => state.selectedFieldId);
  const fields = useBuilderStore((state) => state.fields);

  const selectedField = fields.find((f) => f.id === selectedFieldId);

  // Open drawer when a field is selected
  useEffect(() => {
    if (selectedFieldId) {
      setIsOpen(true);
    }
  }, [selectedFieldId]);

  // Clear selection when drawer closes
  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      useBuilderStore.setState({ selectedFieldId: null });
    }
  };

  return (
    <Drawer open={isOpen} onOpenChange={handleOpenChange}>
      <DrawerContent>
        <DrawerHeader className="text-left">
          <DrawerTitle>
            {selectedField ? "Field Settings" : "Form Settings"}
          </DrawerTitle>
          <DrawerDescription>
            {selectedField
              ? `Configure ${selectedField.label}`
              : "Configure form settings"}
          </DrawerDescription>
          <DrawerClose asChild className="absolute right-4 top-4">
            <Button variant="ghost" size="icon">
              <X className="h-4 w-4" />
            </Button>
          </DrawerClose>
        </DrawerHeader>

        <div className="overflow-y-auto max-h-[70vh] px-4 pb-4">
          <FieldSettingsPanel formId={formId} />
        </div>
      </DrawerContent>
    </Drawer>
  );
}
