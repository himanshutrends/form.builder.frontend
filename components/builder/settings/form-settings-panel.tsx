"use client";

import { useState } from "react";
import { updateFormMetadata } from "@/lib/actions/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

interface FormSettingsPanelProps {
  formId: string;
}

export function FormSettingsPanel({ formId }: FormSettingsPanelProps) {
  return (
    <div className="p-4">
      <h3 className="font-semibold mb-4">Form Settings</h3>
      <p className="text-sm text-muted-foreground">
        Select a field to edit its settings
      </p>
    </div>
  );
}
