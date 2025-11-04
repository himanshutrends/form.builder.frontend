"use client";

import { Form } from "@/lib/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Pill, PillIndicator } from "@/components/kibo-ui/pill";
import { MoreHorizontal, Edit, BarChart3, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { deleteForm } from "@/lib/actions/form";
import { toast } from "sonner";
import { format } from "date-fns";

interface FormsListProps {
  forms: Form[];
}

export function FormsList({ forms }: FormsListProps) {
  const router = useRouter();

  const handleDelete = async (formId: string, formName: string) => {
    if (confirm(`Are you sure you want to delete "${formName}"?`)) {
      try {
        await deleteForm(formId);
        toast.success("Form deleted successfully");
        router.refresh();
      } catch (error) {
        toast.error("Failed to delete form");
      }
    }
  };

  if (forms.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">
          No forms yet. Create your first form to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Created</TableHead>
            <TableHead>Updated</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {forms.map((form) => (
            <TableRow key={form.id}>
              <TableCell className="font-medium">{form.name}</TableCell>
              <TableCell>
                <Pill>
                  <PillIndicator
                    variant={form.published ? "success" : "info"}
                    pulse={form.published}
                  />
                  {form.published ? "Published" : "Draft"}
                </Pill>
              </TableCell>
              <TableCell className="text-muted-foreground">
                {format(new Date(form.createdAt), "MMM d, yyyy")}
              </TableCell>
              <TableCell className="text-muted-foreground">
                {format(new Date(form.updatedAt), "MMM d, yyyy")}
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      onClick={() => router.push(`/form/${form.id}/edit`)}
                    >
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => router.push(`/form/${form.id}/analysis`)}
                    >
                      <BarChart3 className="mr-2 h-4 w-4" />
                      Analytics
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="text-red-600"
                      onClick={() => handleDelete(form.id, form.name)}
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
