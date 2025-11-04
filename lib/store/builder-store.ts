"use client";

import { create } from "zustand";
import { FieldConfig } from "@/lib/types";

interface BuilderState {
  fields: FieldConfig[];
  selectedFieldId: string | null;
  
  // Actions
  addField: (field: FieldConfig) => void;
  removeField: (fieldId: string) => void;
  updateField: (fieldId: string, updates: Partial<FieldConfig>) => void;
  reorderFields: (startIndex: number, endIndex: number) => void;
  setSelectedField: (fieldId: string | null) => void;
  duplicateField: (fieldId: string) => void;
  setFields: (fields: FieldConfig[]) => void;
  clearFields: () => void;
  getSelectedField: () => FieldConfig | null;
}

export const useBuilderStore = create<BuilderState>((set, get) => ({
  fields: [],
  selectedFieldId: null,

  addField: (field) =>
    set((state) => ({
      fields: [...state.fields, field],
      selectedFieldId: field.id,
    })),

  removeField: (fieldId) =>
    set((state) => ({
      fields: state.fields.filter((f) => f.id !== fieldId),
      selectedFieldId:
        state.selectedFieldId === fieldId ? null : state.selectedFieldId,
    })),

  updateField: (fieldId, updates) =>
    set((state) => ({
      fields: state.fields.map((field) =>
        field.id === fieldId ? { ...field, ...updates } as FieldConfig : field
      ),
    })),

  reorderFields: (startIndex, endIndex) =>
    set((state) => {
      const result = Array.from(state.fields);
      const [removed] = result.splice(startIndex, 1);
      result.splice(endIndex, 0, removed);
      return { fields: result };
    }),

  setSelectedField: (fieldId) =>
    set(() => ({
      selectedFieldId: fieldId,
    })),

  duplicateField: (fieldId) =>
    set((state) => {
      const fieldToDuplicate = state.fields.find((f) => f.id === fieldId);
      if (!fieldToDuplicate) return state;

      const duplicatedField = {
        ...fieldToDuplicate,
        id: crypto.randomUUID(),
        label: `${fieldToDuplicate.label} (Copy)`,
      };

      const fieldIndex = state.fields.findIndex((f) => f.id === fieldId);
      const newFields = [...state.fields];
      newFields.splice(fieldIndex + 1, 0, duplicatedField);

      return {
        fields: newFields,
        selectedFieldId: duplicatedField.id,
      };
    }),

  setFields: (fields) =>
    set(() => ({
      fields,
    })),

  clearFields: () =>
    set(() => ({
      fields: [],
      selectedFieldId: null,
    })),

  getSelectedField: () => {
    const state = get();
    return state.fields.find((f) => f.id === state.selectedFieldId) || null;
  },
}));
