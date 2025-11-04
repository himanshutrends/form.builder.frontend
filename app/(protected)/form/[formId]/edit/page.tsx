import { getFormById } from "@/lib/actions/form";
import { notFound, redirect } from "next/navigation";
import { FormBuilder } from "@/components/builder/form-builder";

interface PageProps {
  params: Promise<{ formId: string }>;
}

export default async function FormEditPage({ params }: PageProps) {
  const { formId } = await params;
  const form = await getFormById(formId);

  if (!form) {
    notFound();
  }

  // TODO: Check if user is owner
  // if (form.userId !== currentUserId) {
  //   redirect("/home");
  // }

  return <FormBuilder form={form} />;
}
