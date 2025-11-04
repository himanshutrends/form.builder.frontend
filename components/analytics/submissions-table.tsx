"use client";

import { Form, Submission } from "@/lib/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { format } from "date-fns";

interface SubmissionsTableProps {
  submissions: Submission[];
  form: Form;
}

export function SubmissionsTable({ submissions, form }: SubmissionsTableProps) {
  if (submissions.length === 0) {
    return (
      <Card className="p-12 text-center">
        <p className="text-muted-foreground">No submissions yet</p>
      </Card>
    );
  }

  // Get field labels for table headers
  const fieldLabels = form.schema.map((field) => ({
    id: field.id,
    label: field.label,
  }));

  return (
    <Card>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[180px]">Submitted At</TableHead>
              {fieldLabels.map((field) => (
                <TableHead key={field.id}>{field.label}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {submissions.map((submission) => (
              <TableRow key={submission.id}>
                <TableCell className="text-muted-foreground">
                  {format(new Date(submission.submittedAt), "MMM d, yyyy h:mm a")}
                </TableCell>
                {fieldLabels.map((field) => (
                  <TableCell key={field.id}>
                    {formatSubmissionValue(submission.data[field.id])}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="p-4 border-t">
        <p className="text-sm text-muted-foreground">
          Total submissions: {submissions.length}
        </p>
      </div>
    </Card>
  );
}

function formatSubmissionValue(value: any): string {
  if (value === null || value === undefined) {
    return "—";
  }
  
  if (Array.isArray(value)) {
    return value.join(", ");
  }
  
  if (typeof value === "boolean") {
    return value ? "Yes" : "No";
  }
  
  if (typeof value === "object") {
    return JSON.stringify(value);
  }
  
  return String(value);
}
