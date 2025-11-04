"use client";

import { useEffect } from "react";
import { Form } from "@/lib/types";
import { useBuilderStore } from "@/lib/store/builder-store";
import { BuilderHeader } from "./builder-header";
import { FieldsToolbar } from "./fields-toolbar";
import { BuilderCanvas } from "./builder-canvas";
import { FieldSettingsPanel } from "./field-settings-panel";
import { MobileFieldSettings } from "./mobile-field-settings";
import { MobileFieldsToolbar } from "./mobile-fields-toolbar";

interface FormBuilderProps {
  form: Form;
}

export function FormBuilder({ form }: FormBuilderProps) {
  const setFields = useBuilderStore((state) => state.setFields);

  // Initialize the builder with the form's schema
  useEffect(() => {
    setFields(form.schema);
  }, [form.schema, setFields]);

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <BuilderHeader form={form} />

      {/* Main Builder Area - 3 Column Layout (Desktop) or Single Column (Mobile) */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Fields Toolbar (Desktop Only) */}
        <aside className="w-64 border-r bg-card overflow-y-auto hidden lg:block">
          <FieldsToolbar />
        </aside>

        {/* Center Panel - Canvas */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-muted/20">
          <BuilderCanvas />
        </main>

        {/* Right Panel - Settings (Desktop Only) */}
        <aside className="w-80 border-l bg-card overflow-y-auto hidden lg:block">
          <FieldSettingsPanel formId={form.id} />
        </aside>
      </div>

      {/* Mobile Components */}
      <div className="lg:hidden">
        <MobileFieldsToolbar />
        <MobileFieldSettings formId={form.id} />
      </div>
    </div>
  );
}
