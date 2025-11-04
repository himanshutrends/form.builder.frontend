import { Suspense } from "react";
import { getFormsForUser } from "@/lib/actions/form";
import { CreateNewFormButton } from "@/components/dashboard/create-new-form-button";
import { FormsList } from "@/components/dashboard/forms-list";
import { FormsListSkeleton } from "@/components/dashboard/forms-list-skeleton";

export default async function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">My Forms</h1>
              <p className="text-muted-foreground mt-1">
                Create and manage your forms
              </p>
            </div>
            <CreateNewFormButton />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Suspense fallback={<FormsListSkeleton />}>
          <FormsListWrapper />
        </Suspense>
      </div>
    </div>
  );
}

async function FormsListWrapper() {
  const forms = await getFormsForUser();
  return <FormsList forms={forms} />;
}
