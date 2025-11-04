// ============================================================================
// Core Data Models
// ============================================================================

export type FieldType =
  | "input"
  | "textarea"
  | "multiple-choice"
  | "checkboxes"
  | "dropdown"
  | "multi-select"
  | "number"
  | "email"
  | "phone"
  | "url"
  | "file-upload"
  | "date"
  | "time"
  | "rating"
  | "slider"
  | "heading"
  | "text"
  | "divider"
  | "page-break";

// ============================================================================
// Field Configuration Base & Specific Types
// ============================================================================

export interface BaseFieldConfig {
  id: string;
  type: FieldType;
  label: string;
  required?: boolean;
  helperText?: string;
  placeholder?: string;
}

export interface InputFieldConfig extends BaseFieldConfig {
  type: "input";
  maxLength?: number;
}

export interface TextareaFieldConfig extends BaseFieldConfig {
  type: "textarea";
  maxLength?: number;
  rows?: number;
}

export interface MultipleChoiceFieldConfig extends BaseFieldConfig {
  type: "multiple-choice";
  options: { id: string; label: string; value: string }[];
}

export interface CheckboxesFieldConfig extends BaseFieldConfig {
  type: "checkboxes";
  options: { id: string; label: string; value: string }[];
}

export interface DropdownFieldConfig extends BaseFieldConfig {
  type: "dropdown";
  options: { id: string; label: string; value: string }[];
}

export interface MultiSelectFieldConfig extends BaseFieldConfig {
  type: "multi-select";
  options: { id: string; label: string; value: string }[];
  maxSelection?: number;
}

export interface NumberFieldConfig extends BaseFieldConfig {
  type: "number";
  min?: number;
  max?: number;
  step?: number;
}

export interface EmailFieldConfig extends BaseFieldConfig {
  type: "email";
}

export interface PhoneFieldConfig extends BaseFieldConfig {
  type: "phone";
  defaultCountry?: string;
}

export interface UrlFieldConfig extends BaseFieldConfig {
  type: "url";
}

export interface FileUploadFieldConfig extends BaseFieldConfig {
  type: "file-upload";
  maxSize?: number; // in MB
  acceptedFileTypes?: string[];
  maxFiles?: number;
}

export interface DateFieldConfig extends BaseFieldConfig {
  type: "date";
  minDate?: string;
  maxDate?: string;
}

export interface TimeFieldConfig extends BaseFieldConfig {
  type: "time";
}

export interface RatingFieldConfig extends BaseFieldConfig {
  type: "rating";
  maxRating?: number; // default 5
  icon?: "star" | "heart"; // default star
}

export interface SliderFieldConfig extends BaseFieldConfig {
  type: "slider";
  min: number;
  max: number;
  step?: number;
  showValue?: boolean;
}

export interface HeadingFieldConfig extends BaseFieldConfig {
  type: "heading";
  level?: 1 | 2 | 3; // h1, h2, h3
  content: string;
}

export interface TextFieldConfig extends BaseFieldConfig {
  type: "text";
  content: string;
}

export interface DividerFieldConfig extends BaseFieldConfig {
  type: "divider";
}

export interface PageBreakFieldConfig extends BaseFieldConfig {
  type: "page-break";
}

// Union type for all field configurations
export type FieldConfig =
  | InputFieldConfig
  | TextareaFieldConfig
  | MultipleChoiceFieldConfig
  | CheckboxesFieldConfig
  | DropdownFieldConfig
  | MultiSelectFieldConfig
  | NumberFieldConfig
  | EmailFieldConfig
  | PhoneFieldConfig
  | UrlFieldConfig
  | FileUploadFieldConfig
  | DateFieldConfig
  | TimeFieldConfig
  | RatingFieldConfig
  | SliderFieldConfig
  | HeadingFieldConfig
  | TextFieldConfig
  | DividerFieldConfig
  | PageBreakFieldConfig;

// ============================================================================
// Form Model
// ============================================================================

export interface Form {
  id: string;
  userId: string;
  name: string;
  description?: string;
  published: boolean;
  schema: FieldConfig[];
  createdAt: Date;
  updatedAt: Date;
  // Header customization
  headerLogo?: string; // URL or data URI
  headerBackground?: string; // URL or gradient
}

// ============================================================================
// Submission Model
// ============================================================================

export interface Submission {
  id: string;
  formId: string;
  data: Record<string, any>; // Key is field.id, value is the submitted data
  submittedAt: Date;
  ipAddress?: string;
}

// ============================================================================
// UI/Builder State Types
// ============================================================================

export interface BuilderState {
  fields: FieldConfig[];
  selectedFieldId: string | null;
  addField: (field: FieldConfig) => void;
  removeField: (fieldId: string) => void;
  updateField: (fieldId: string, updates: Partial<FieldConfig>) => void;
  reorderFields: (startIndex: number, endIndex: number) => void;
  setSelectedField: (fieldId: string | null) => void;
  duplicateField: (fieldId: string) => void;
  setFields: (fields: FieldConfig[]) => void;
  clearFields: () => void;
}

// ============================================================================
// Field Type Metadata (for UI display)
// ============================================================================

export interface FieldTypeMetadata {
  type: FieldType;
  label: string;
  icon: string; // Lucide icon name
  description: string;
  category: "basic" | "choice" | "advanced";
}

export const FIELD_TYPES_METADATA: FieldTypeMetadata[] = [
  {
    type: "input",
    label: "Short Answer",
    icon: "Type",
    description: "Single line text input",
    category: "basic",
  },
  {
    type: "textarea",
    label: "Long Answer",
    icon: "AlignLeft",
    description: "Multi-line text input",
    category: "basic",
  },
  {
    type: "email",
    label: "Email",
    icon: "Mail",
    description: "Email address with validation",
    category: "basic",
  },
  {
    type: "phone",
    label: "Phone Number",
    icon: "Phone",
    description: "Phone number with country code",
    category: "basic",
  },
  {
    type: "url",
    label: "Website URL",
    icon: "Link",
    description: "URL with validation",
    category: "basic",
  },
  {
    type: "number",
    label: "Number",
    icon: "Hash",
    description: "Numeric input",
    category: "basic",
  },
  {
    type: "multiple-choice",
    label: "Multiple Choice",
    icon: "CircleDot",
    description: "Choose one option",
    category: "choice",
  },
  {
    type: "checkboxes",
    label: "Checkboxes",
    icon: "CheckSquare",
    description: "Choose multiple options",
    category: "choice",
  },
  {
    type: "dropdown",
    label: "Dropdown",
    icon: "ChevronDown",
    description: "Select from dropdown",
    category: "choice",
  },
  {
    type: "multi-select",
    label: "Multi-Select",
    icon: "ListFilter",
    description: "Select multiple from dropdown",
    category: "choice",
  },
  {
    type: "date",
    label: "Date",
    icon: "Calendar",
    description: "Date picker",
    category: "advanced",
  },
  {
    type: "time",
    label: "Time",
    icon: "Clock",
    description: "Time picker",
    category: "advanced",
  },
  {
    type: "file-upload",
    label: "File Upload",
    icon: "Upload",
    description: "File upload with drag & drop",
    category: "advanced",
  },
  {
    type: "rating",
    label: "Rating",
    icon: "Star",
    description: "Star or heart rating",
    category: "advanced",
  },
  {
    type: "slider",
    label: "Slider",
    icon: "SlidersHorizontal",
    description: "Range slider",
    category: "advanced",
  },
  {
    type: "heading",
    label: "Heading",
    icon: "Heading",
    description: "Section heading text",
    category: "basic",
  },
  {
    type: "text",
    label: "Text",
    icon: "Text",
    description: "Paragraph text",
    category: "basic",
  },
  {
    type: "divider",
    label: "Divider",
    icon: "Minus",
    description: "Horizontal line separator",
    category: "basic",
  },
  {
    type: "page-break",
    label: "Page Break",
    icon: "FileStack",
    description: "Multi-page form separator",
    category: "advanced",
  },
];

// ============================================================================
// Helper Functions
// ============================================================================

export function createDefaultFieldConfig(type: FieldType): FieldConfig {
  const baseConfig = {
    id: crypto.randomUUID(),
    label: `${type.charAt(0).toUpperCase() + type.slice(1)} Field`,
    required: false,
  };

  switch (type) {
    case "input":
      return { ...baseConfig, type: "input", placeholder: "Enter text..." };
    case "textarea":
      return {
        ...baseConfig,
        type: "textarea",
        placeholder: "Enter long text...",
        rows: 4,
      };
    case "multiple-choice":
      return {
        ...baseConfig,
        type: "multiple-choice",
        options: [
          { id: crypto.randomUUID(), label: "Option 1", value: "option1" },
          { id: crypto.randomUUID(), label: "Option 2", value: "option2" },
        ],
      };
    case "checkboxes":
      return {
        ...baseConfig,
        type: "checkboxes",
        options: [
          { id: crypto.randomUUID(), label: "Option 1", value: "option1" },
          { id: crypto.randomUUID(), label: "Option 2", value: "option2" },
        ],
      };
    case "dropdown":
      return {
        ...baseConfig,
        type: "dropdown",
        options: [
          { id: crypto.randomUUID(), label: "Option 1", value: "option1" },
          { id: crypto.randomUUID(), label: "Option 2", value: "option2" },
        ],
      };
    case "multi-select":
      return {
        ...baseConfig,
        type: "multi-select",
        options: [
          { id: crypto.randomUUID(), label: "Option 1", value: "option1" },
          { id: crypto.randomUUID(), label: "Option 2", value: "option2" },
        ],
      };
    case "number":
      return { ...baseConfig, type: "number", placeholder: "Enter number..." };
    case "email":
      return {
        ...baseConfig,
        type: "email",
        placeholder: "your@email.com",
      };
    case "phone":
      return {
        ...baseConfig,
        type: "phone",
        placeholder: "+1 (555) 000-0000",
        defaultCountry: "US",
      };
    case "url":
      return {
        ...baseConfig,
        type: "url",
        placeholder: "https://example.com",
      };
    case "file-upload":
      return {
        ...baseConfig,
        type: "file-upload",
        maxSize: 10,
        maxFiles: 5,
      };
    case "date":
      return { ...baseConfig, type: "date" };
    case "time":
      return { ...baseConfig, type: "time" };
    case "rating":
      return { ...baseConfig, type: "rating", maxRating: 5, icon: "star" };
    case "slider":
      return {
        ...baseConfig,
        type: "slider",
        min: 0,
        max: 100,
        step: 1,
        showValue: true,
      };
    case "heading":
      return {
        ...baseConfig,
        type: "heading",
        level: 2,
        content: "Heading Text",
        label: "Heading",
        required: false,
      };
    case "text":
      return {
        ...baseConfig,
        type: "text",
        content: "Add your text here...",
        label: "Text Block",
        required: false,
      };
    case "divider":
      return {
        ...baseConfig,
        type: "divider",
        label: "Divider",
        required: false,
      };
    case "page-break":
      return {
        ...baseConfig,
        type: "page-break",
        label: "Page Break",
        required: false,
      };
    default:
      return { ...baseConfig, type: "input" } as FieldConfig;
  }
}
