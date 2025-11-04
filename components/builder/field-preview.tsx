"use client";

import { FieldConfig } from "@/lib/types";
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
import { Badge } from "@/components/ui/badge";

interface FieldPreviewProps {
  field: FieldConfig;
}

export function FieldPreview({ field }: FieldPreviewProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <Label className="text-sm font-medium">
          {field.label}
          {field.required && <span className="text-red-500 ml-1">*</span>}
        </Label>
      </div>

      {field.helperText && (
        <p className="text-xs text-muted-foreground">{field.helperText}</p>
      )}

      <div className="pointer-events-none opacity-70">
        {field.type === "input" && (
          <Input placeholder={field.placeholder} disabled />
        )}

        {field.type === "textarea" && (
          <Textarea
            placeholder={field.placeholder}
            rows={field.rows || 4}
            disabled
          />
        )}

        {field.type === "email" && (
          <Input type="email" placeholder={field.placeholder} disabled />
        )}

        {field.type === "phone" && (
          <Input placeholder={field.placeholder} disabled />
        )}

        {field.type === "url" && (
          <Input type="url" placeholder={field.placeholder} disabled />
        )}

        {field.type === "number" && (
          <Input
            type="number"
            placeholder={field.placeholder}
            min={field.min}
            max={field.max}
            step={field.step}
            disabled
          />
        )}

        {field.type === "multiple-choice" && (
          <RadioGroup disabled>
            {field.options.map((option) => (
              <div key={option.id} className="flex items-center space-x-2">
                <RadioGroupItem value={option.value} id={option.id} />
                <Label htmlFor={option.id}>{option.label}</Label>
              </div>
            ))}
          </RadioGroup>
        )}

        {field.type === "checkboxes" && (
          <div className="space-y-2">
            {field.options.map((option) => (
              <div key={option.id} className="flex items-center space-x-2">
                <Checkbox id={option.id} disabled />
                <Label htmlFor={option.id}>{option.label}</Label>
              </div>
            ))}
          </div>
        )}

        {field.type === "dropdown" && (
          <Select disabled>
            <SelectTrigger>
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

        {field.type === "multi-select" && (
          <div className="border rounded-md p-2 min-h-10 flex flex-wrap gap-1">
            <Badge variant="secondary">Option 1</Badge>
            <Badge variant="secondary">Option 2</Badge>
          </div>
        )}

        {field.type === "date" && <Input type="date" disabled />}

        {field.type === "time" && <Input type="time" disabled />}

        {field.type === "rating" && (
          <div className="flex gap-1">
            {Array.from({ length: field.maxRating || 5 }).map((_, i) => (
              <span key={i} className="text-2xl text-gray-300">
                ★
              </span>
            ))}
          </div>
        )}

        {field.type === "slider" && (
          <div className="space-y-2">
            <Slider
              min={field.min}
              max={field.max}
              step={field.step}
              disabled
              defaultValue={[field.min + (field.max - field.min) / 2]}
            />
            {field.showValue && (
              <div className="text-sm text-center text-muted-foreground">
                {field.min} - {field.max}
              </div>
            )}
          </div>
        )}

        {field.type === "file-upload" && (
          <div className="border-2 border-dashed rounded-lg p-8 text-center">
            <p className="text-sm text-muted-foreground">
              Click to upload or drag and drop
            </p>
            {field.maxSize && (
              <p className="text-xs text-muted-foreground mt-1">
                Max size: {field.maxSize}MB
              </p>
            )}
          </div>
        )}

        {field.type === "heading" && (
          <div className="pointer-events-auto opacity-100">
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
          <div className="pointer-events-auto opacity-100">
            <p className="text-sm text-muted-foreground">{field.content}</p>
          </div>
        )}

        {field.type === "divider" && (
          <div className="pointer-events-auto opacity-100">
            <hr className="border-t border-border my-4" />
          </div>
        )}

        {field.type === "page-break" && (
          <div className="pointer-events-auto opacity-100 border-2 border-dashed border-primary rounded-lg p-4 text-center">
            <Badge variant="outline" className="text-xs">
              Page Break
            </Badge>
          </div>
        )}
      </div>
    </div>
  );
}
