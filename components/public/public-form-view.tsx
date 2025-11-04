"use client";

import { Form } from "@/lib/types";
import { FormRenderer } from "./form-renderer";
import { FormHeader } from "./form-header";
import { Card } from "@/components/ui/card";
import Link from "next/link";

interface PublicFormViewProps {
  form: Form;
}

export function PublicFormView({ form }: PublicFormViewProps) {
  return (
    <div className="min-h-screen bg-linear-to-br from-background via-muted/20 to-background ">
      <FormHeader form={form} />
      <div className="max-w-2xl mx-auto py-12 px-4">
          <FormRenderer form={form} />
      </div>
      <div className="text-center py-6 text-sm text-muted-foreground">
        Powered by <Link href="https://form.builder">Form.builder</Link>
      </div>
    </div>
  );
}
