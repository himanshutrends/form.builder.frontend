"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Form, FieldConfig } from "@/lib/types";
import { submitForm } from "@/lib/actions/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";

import { Loader2 } from "lucide-react";
import { toast } from "sonner";

interface FormRendererProps {
  form: Form;
}

export function FormRenderer({ form }: FormRendererProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleFieldChange = (fieldId: string, value: any) => {
    setFormData((prev) => ({ ...prev, [fieldId]: value }));
    // Clear error when user starts typing
    if (errors[fieldId]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[fieldId];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    form.schema.forEach((field) => {
      if (field.required && !formData[field.id]) {
        newErrors[field.id] = "This field is required";
      }

      // Email validation
      if (
        field.type === "email" &&
        formData[field.id] &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData[field.id])
      ) {
        newErrors[field.id] = "Please enter a valid email address";
      }

      // URL validation
      if (
        field.type === "url" &&
        formData[field.id] &&
        !/^https?:\/\/.+/.test(formData[field.id])
      ) {
        newErrors[field.id] = "Please enter a valid URL";
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please fix the errors in the form");
      return;
    }

    startTransition(async () => {
      try {
        const result = await submitForm(form.id, formData);
        if (result.success) {
          toast.success("Form submitted successfully!");
          router.push(`/form/public/${form.id}/success`);
        } else {
          toast.error(result.error || "Failed to submit form");
        }
      } catch (error) {
        toast.error("Failed to submit form");
        console.error(error);
      }
    });
  };

  const renderField = (field: FieldConfig) => {
    const error = errors[field.id];

    return (
      <div key={field.id} className="space-y-2">
        <Label htmlFor={field.id}>
          {field.label}
          {field.required && <span className="text-red-500 ml-1">*</span>}
        </Label>
        {field.helperText && (
          <p className="text-sm text-muted-foreground">{field.helperText}</p>
        )}

        {/* Input field */}
        {field.type === "input" && (
          <Input
            id={field.id}
            placeholder={field.placeholder}
            value={formData[field.id] || ""}
            onChange={(e) => handleFieldChange(field.id, e.target.value)}
            maxLength={field.maxLength}
            className={error ? "border-red-500" : ""}
          />
        )}

        {/* Textarea */}
        {field.type === "textarea" && (
          <Textarea
            id={field.id}
            placeholder={field.placeholder}
            value={formData[field.id] || ""}
            onChange={(e) => handleFieldChange(field.id, e.target.value)}
            rows={field.rows || 4}
            maxLength={field.maxLength}
            className={error ? "border-red-500" : ""}
          />
        )}

        {/* Email */}
        {field.type === "email" && (
          <Input
            id={field.id}
            type="email"
            placeholder={field.placeholder}
            value={formData[field.id] || ""}
            onChange={(e) => handleFieldChange(field.id, e.target.value)}
            className={error ? "border-red-500" : ""}
          />
        )}

        {/* Phone */}
        {field.type === "phone" && (
          <Input
            id={field.id}
            type="tel"
            placeholder={field.placeholder}
            value={formData[field.id] || ""}
            onChange={(e) => handleFieldChange(field.id, e.target.value)}
            className={error ? "border-red-500" : ""}
          />
        )}

        {/* URL */}
        {field.type === "url" && (
          <Input
            id={field.id}
            type="url"
            placeholder={field.placeholder}
            value={formData[field.id] || ""}
            onChange={(e) => handleFieldChange(field.id, e.target.value)}
            className={error ? "border-red-500" : ""}
          />
        )}

        {/* Number */}
        {field.type === "number" && (
          <Input
            id={field.id}
            type="number"
            placeholder={field.placeholder}
            value={formData[field.id] || ""}
            onChange={(e) =>
              handleFieldChange(field.id, parseFloat(e.target.value))
            }
            min={field.min}
            max={field.max}
            step={field.step}
            className={error ? "border-red-500" : ""}
          />
        )}

        {/* Multiple Choice (Radio) */}
        {field.type === "multiple-choice" && (
          <RadioGroup
            value={formData[field.id] || ""}
            onValueChange={(value) => handleFieldChange(field.id, value)}
          >
            {field.options.map((option) => (
              <div key={option.id} className="flex items-center space-x-2">
                <RadioGroupItem value={option.value} id={option.id} />
                <Label htmlFor={option.id} className="font-normal cursor-pointer">
                  {option.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        )}

        {/* Checkboxes */}
        {field.type === "checkboxes" && (
          <div className="space-y-2">
            {field.options.map((option) => (
              <div key={option.id} className="flex items-center space-x-2">
                <Checkbox
                  id={option.id}
                  checked={
                    Array.isArray(formData[field.id]) &&
                    formData[field.id].includes(option.value)
                  }
                  onCheckedChange={(checked) => {
                    const currentValues = formData[field.id] || [];
                    const newValues = checked
                      ? [...currentValues, option.value]
                      : currentValues.filter((v: string) => v !== option.value);
                    handleFieldChange(field.id, newValues);
                  }}
                />
                <Label htmlFor={option.id} className="font-normal cursor-pointer">
                  {option.label}
                </Label>
              </div>
            ))}
          </div>
        )}

        {/* Dropdown */}
        {field.type === "dropdown" && (
          <Select
            value={formData[field.id] || ""}
            onValueChange={(value) => handleFieldChange(field.id, value)}
          >
            <SelectTrigger className={error ? "border-red-500" : ""}>
              <SelectValue placeholder="Select an option" />
            </SelectTrigger>
            <SelectContent>
              {field.options.map((option) => (
                <SelectItem key={option.id} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}

        {/* Multi-Select */}
        {field.type === "multi-select" && (
          <div className="border rounded-md p-2">
            <p className="text-sm text-muted-foreground">Multi-select field (implementation pending)</p>
          </div>
        )}

        {/* Date */}
        {field.type === "date" && (
          <Input
            id={field.id}
            type="date"
            value={formData[field.id] || ""}
            onChange={(e) => handleFieldChange(field.id, e.target.value)}
            min={field.minDate}
            max={field.maxDate}
            className={error ? "border-red-500" : ""}
          />
        )}

        {/* Time */}
        {field.type === "time" && (
          <Input
            id={field.id}
            type="time"
            value={formData[field.id] || ""}
            onChange={(e) => handleFieldChange(field.id, e.target.value)}
            className={error ? "border-red-500" : ""}
          />
        )}

        {/* Rating */}
        {field.type === "rating" && (
          <div className="flex gap-1">
            {Array.from({ length: field.maxRating || 5 }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleFieldChange(field.id, i + 1)}
                className={`text-3xl transition-colors ${
                  formData[field.id] && formData[field.id] > i
                    ? "text-yellow-400"
                    : "text-gray-300"
                }`}
              >
                {field.icon === "heart" ? "♥" : "★"}
              </button>
            ))}
          </div>
        )}

        {/* Slider */}
        {field.type === "slider" && (
          <div className="space-y-2">
            <Slider
              value={[formData[field.id] || field.min]}
              onValueChange={([value]) => handleFieldChange(field.id, value)}
              min={field.min}
              max={field.max}
              step={field.step || 1}
            />
            {field.showValue && (
              <div className="text-sm text-center text-muted-foreground">
                Value: {formData[field.id] || field.min}
              </div>
            )}
          </div>
        )}

        {/* File Upload */}
        {field.type === "file-upload" && (
          <div className={`border-2 border-dashed rounded-lg p-8 text-center ${error ? "border-red-500" : ""}`}>
            <input
              type="file"
              id={field.id}
              onChange={(e) => handleFieldChange(field.id, e.target.files)}
              multiple={field.maxFiles ? field.maxFiles > 1 : false}
              accept={field.acceptedFileTypes?.join(",")}
              className="hidden"
            />
            <label htmlFor={field.id} className="cursor-pointer">
              <p className="text-sm text-muted-foreground">
                Click to upload or drag and drop
              </p>
              {field.maxSize && (
                <p className="text-xs text-muted-foreground mt-1">
                  Max size: {field.maxSize}MB
                </p>
              )}
            </label>
          </div>
        )}

        {error && <p className="text-sm text-red-500">{error}</p>}
      </div>
    );
  };

  const renderContentField = (field: FieldConfig) => {
    // Content fields don't have labels or errors
    return (
      <div key={field.id}>
        {field.type === "heading" && (
          <div>
            {field.level === 1 && (
              <h1 className="text-3xl font-bold">{field.content}</h1>
            )}
            {field.level === 2 && (
              <h2 className="text-2xl font-semibold">{field.content}</h2>
            )}
            {field.level === 3 && (
              <h3 className="text-xl font-medium">{field.content}</h3>
            )}
          </div>
        )}

        {field.type === "text" && (
          <p className="text-sm text-muted-foreground">{field.content}</p>
        )}

        {field.type === "divider" && <hr className="border-t border-border" />}

        {field.type === "page-break" && (
          <div className="border-2 border-dashed border-primary rounded-lg p-4 text-center text-sm text-muted-foreground">
            Continue to next page
          </div>
        )}
      </div>
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {form.schema.map((field) => {
        // Content fields don't need input controls
        if (
          field.type === "heading" ||
          field.type === "text" ||
          field.type === "divider" ||
          field.type === "page-break"
        ) {
          return renderContentField(field);
        }
        return renderField(field);
      })}

      <div className="pt-4">
        <Button type="submit" className="w-full" size="lg" disabled={isPending}>
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            "Submit"
          )}
        </Button>
      </div>
    </form>
  );
}
