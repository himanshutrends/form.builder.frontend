"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Plus, Loader2 } from "lucide-react";
import { createNewForm } from "@/lib/actions/form";
import { toast } from "sonner";

export function CreateNewFormButton() {
  const [isCreating, setIsCreating] = useState(false);
  const router = useRouter();

  const handleCreateForm = async () => {
    try {
      setIsCreating(true);
      const newFormId = await createNewForm();
      toast.success("Form created successfully!");
      router.push(`/form/${newFormId}/edit`);
    } catch (error) {
      toast.error("Failed to create form");
      console.error(error);
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <Button onClick={handleCreateForm} disabled={isCreating}>
      {isCreating ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Creating...
        </>
      ) : (
        <>
          <Plus className="mr-2 h-4 w-4" />
          Create New Form
        </>
      )}
    </Button>
  );
}
