import { getPublishedForm } from "@/lib/actions/form";
import { notFound } from "next/navigation";
import { PublicFormView } from "@/components/public/public-form-view";

interface PageProps {
  params: Promise<{ formId: string }>;
}

export default async function PublicFormPage({ params }: PageProps) {
  const { formId } = await params;
  const form = await getPublishedForm(formId);

  if (!form) {
    notFound();
  }

  return <PublicFormView form={form} />;
}
