"use server";

import { Form, FieldConfig, Submission } from "@/lib/types";
import { redirect } from "next/navigation";

// ============================================================================
// MOCK DATABASE (Replace with real MCP Server/Database)
// ============================================================================

// In-memory storage for development
const formsDB = new Map<string, Form>();
const submissionsDB = new Map<string, Submission[]>();

// Initialize with sample data
const sampleForm: Form = {
  id: "sample-form-1",
  userId: "user-1",
  name: "Customer Feedback Form",
  description: "Help us improve our services",
  published: true,
  schema: [
    {
      id: "field-1",
      type: "input",
      label: "Full Name",
      required: true,
      placeholder: "Enter your name",
    },
    {
      id: "field-2",
      type: "email",
      label: "Email Address",
      required: true,
      placeholder: "your@email.com",
    },
    {
      id: "field-3",
      type: "rating",
      label: "Overall Satisfaction",
      required: true,
      maxRating: 5,
      icon: "star",
    },
  ] as FieldConfig[],
  createdAt: new Date(),
  updatedAt: new Date(),
};

formsDB.set(sampleForm.id, sampleForm);
submissionsDB.set(sampleForm.id, [
  {
    id: "sub-1",
    formId: sampleForm.id,
    data: {
      "field-1": "John Doe",
      "field-2": "john@example.com",
      "field-3": 5,
    },
    submittedAt: new Date(),
  },
  {
    id: "sub-2",
    formId: sampleForm.id,
    data: {
      "field-1": "Jane Smith",
      "field-2": "jane@example.com",
      "field-3": 4,
    },
    submittedAt: new Date(),
  },
]);

// ============================================================================
// FORM CRUD OPERATIONS
// ============================================================================

/**
 * Get all forms for the current user
 */
export async function getFormsForUser(): Promise<Form[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  
  // Mock: Get all forms for user-1
  const userId = "user-1"; // Replace with real auth
  return Array.from(formsDB.values()).filter((form) => form.userId === userId);
}

/**
 * Get a single form by ID
 */
export async function getFormById(formId: string): Promise<Form | null> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return formsDB.get(formId) || null;
}

/**
 * Create a new empty form
 */
export async function createNewForm(): Promise<string> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  
  const userId = "user-1"; // Replace with real auth
  const newForm: Form = {
    id: crypto.randomUUID(),
    userId,
    name: "Untitled Form",
    description: "",
    published: false,
    schema: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  formsDB.set(newForm.id, newForm);
  return newForm.id;
}

/**
 * Update form schema (save fields)
 */
export async function updateFormSchema(
  formId: string,
  schema: FieldConfig[]
): Promise<{ success: boolean; error?: string }> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  
  const form = formsDB.get(formId);
  if (!form) {
    return { success: false, error: "Form not found" };
  }

  // Update the form
  form.schema = schema;
  form.updatedAt = new Date();
  formsDB.set(formId, form);

  return { success: true };
}

/**
 * Update form metadata (name, description)
 */
export async function updateFormMetadata(
  formId: string,
  data: { name?: string; description?: string }
): Promise<{ success: boolean; error?: string }> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  
  const form = formsDB.get(formId);
  if (!form) {
    return { success: false, error: "Form not found" };
  }

  if (data.name !== undefined) form.name = data.name;
  if (data.description !== undefined) form.description = data.description;
  form.updatedAt = new Date();
  
  formsDB.set(formId, form);
  return { success: true };
}

/**
 * Publish/unpublish a form
 */
export async function publishForm(
  formId: string,
  published: boolean = true
): Promise<{ success: boolean; error?: string }> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  
  const form = formsDB.get(formId);
  if (!form) {
    return { success: false, error: "Form not found" };
  }

  form.published = published;
  form.updatedAt = new Date();
  formsDB.set(formId, form);

  return { success: true };
}

/**
 * Delete a form
 */
export async function deleteForm(formId: string): Promise<{ success: boolean }> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  
  formsDB.delete(formId);
  submissionsDB.delete(formId);
  return { success: true };
}

/**
 * Get a published form (for public access)
 */
export async function getPublishedForm(formId: string): Promise<Form | null> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  
  const form = formsDB.get(formId);
  if (!form || !form.published) {
    return null;
  }
  return form;
}

// ============================================================================
// SUBMISSION OPERATIONS
// ============================================================================

/**
 * Submit form data
 */
export async function submitForm(
  formId: string,
  data: Record<string, any>
): Promise<{ success: boolean; error?: string }> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  
  const form = formsDB.get(formId);
  if (!form || !form.published) {
    return { success: false, error: "Form not found or not published" };
  }

  const submission: Submission = {
    id: crypto.randomUUID(),
    formId,
    data,
    submittedAt: new Date(),
  };

  const existingSubmissions = submissionsDB.get(formId) || [];
  submissionsDB.set(formId, [...existingSubmissions, submission]);

  return { success: true };
}

/**
 * Get all submissions for a form
 */
export async function getSubmissions(formId: string): Promise<Submission[]> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return submissionsDB.get(formId) || [];
}

/**
 * Get submission count for a form
 */
export async function getSubmissionCount(formId: string): Promise<number> {
  const submissions = submissionsDB.get(formId) || [];
  return submissions.length;
}

/**
 * Get submission statistics for analytics
 */
export async function getSubmissionAnalytics(formId: string): Promise<{
  totalSubmissions: number;
  fieldAnalytics: Record<string, any>;
}> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  
  const submissions = submissionsDB.get(formId) || [];
  const form = formsDB.get(formId);

  if (!form) {
    return { totalSubmissions: 0, fieldAnalytics: {} };
  }

  // Aggregate field data
  const fieldAnalytics: Record<string, any> = {};

  form.schema.forEach((field) => {
    const fieldValues = submissions.map((sub) => sub.data[field.id]);

    // For choice-based fields, count occurrences
    if (
      field.type === "multiple-choice" ||
      field.type === "dropdown" ||
      field.type === "rating"
    ) {
      const counts: Record<string, number> = {};
      fieldValues.forEach((value) => {
        if (value !== undefined && value !== null) {
          counts[value] = (counts[value] || 0) + 1;
        }
      });
      fieldAnalytics[field.id] = {
        type: field.type,
        label: field.label,
        counts,
      };
    }

    // For checkboxes and multi-select
    if (field.type === "checkboxes" || field.type === "multi-select") {
      const counts: Record<string, number> = {};
      fieldValues.forEach((value) => {
        if (Array.isArray(value)) {
          value.forEach((v) => {
            counts[v] = (counts[v] || 0) + 1;
          });
        }
      });
      fieldAnalytics[field.id] = {
        type: field.type,
        label: field.label,
        counts,
      };
    }

    // For numeric fields, calculate average
    if (field.type === "number" || field.type === "slider") {
      const numericValues = fieldValues
        .filter((v) => typeof v === "number")
        .map(Number);
      const average =
        numericValues.length > 0
          ? numericValues.reduce((a, b) => a + b, 0) / numericValues.length
          : 0;
      fieldAnalytics[field.id] = {
        type: field.type,
        label: field.label,
        average: Math.round(average * 100) / 100,
        count: numericValues.length,
      };
    }
  });

  return {
    totalSubmissions: submissions.length,
    fieldAnalytics,
  };
}
