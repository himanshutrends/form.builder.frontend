"use client";

import { useBuilderStore } from "@/lib/store/builder-store";
import { FormSettingsPanel } from "./settings/form-settings-panel";
import { InputSettings } from "./settings/input-settings";
import { TextareaSettings } from "./settings/textarea-settings";
import { ChoiceFieldSettings } from "./settings/choice-field-settings";
import { NumberSettings } from "./settings/number-settings";
import { FileUploadSettings } from "./settings/file-upload-settings";
import { RatingSettings } from "./settings/rating-settings";
import { SliderSettings } from "./settings/slider-settings";
import { DateTimeSettings } from "./settings/datetime-settings";
import { HeadingSettings } from "./settings/heading-settings";
import { TextSettings } from "./settings/text-settings";
import { DividerSettings } from "./settings/divider-settings";
import { PageBreakSettings } from "./settings/page-break-settings";

interface FieldSettingsPanelProps {
  formId: string;
}

export function FieldSettingsPanel({ formId }: FieldSettingsPanelProps) {
  const selectedFieldId = useBuilderStore((state) => state.selectedFieldId);
  const fields = useBuilderStore((state) => state.fields);

  const selectedField = fields.find((f) => f.id === selectedFieldId);

  if (!selectedField) {
    return <FormSettingsPanel formId={formId} />;
  }

  return (
    <div className="p-4">
      <h3 className="font-semibold mb-4">Field Settings</h3>

      {(selectedField.type === "input" ||
        selectedField.type === "email" ||
        selectedField.type === "phone" ||
        selectedField.type === "url") && <InputSettings field={selectedField} />}

      {selectedField.type === "textarea" && (
        <TextareaSettings field={selectedField} />
      )}

      {(selectedField.type === "multiple-choice" ||
        selectedField.type === "checkboxes" ||
        selectedField.type === "dropdown" ||
        selectedField.type === "multi-select") && (
        <ChoiceFieldSettings field={selectedField} />
      )}

      {selectedField.type === "number" && <NumberSettings field={selectedField} />}

      {selectedField.type === "file-upload" && (
        <FileUploadSettings field={selectedField} />
      )}

      {selectedField.type === "rating" && <RatingSettings field={selectedField} />}

      {selectedField.type === "slider" && <SliderSettings field={selectedField} />}

      {(selectedField.type === "date" || selectedField.type === "time") && (
        <DateTimeSettings field={selectedField} />
      )}

      {selectedField.type === "heading" && (
        <HeadingSettings field={selectedField} />
      )}

      {selectedField.type === "text" && <TextSettings field={selectedField} />}

      {selectedField.type === "divider" && (
        <DividerSettings field={selectedField} />
      )}

      {selectedField.type === "page-break" && (
        <PageBreakSettings field={selectedField} />
      )}
    </div>
  );
}
