"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Form } from "@/lib/types";
import { useBuilderStore } from "@/lib/store/builder-store";
import { updateFormSchema, publishForm } from "@/lib/actions/form";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Save, Eye, Send, Loader2, Copy, Check, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

interface BuilderHeaderProps {
  form: Form;
}

export function BuilderHeader({ form }: BuilderHeaderProps) {
  const router = useRouter();
  const fields = useBuilderStore((state) => state.fields);
  
  const [isSaving, setIsSaving] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [showPublishDialog, setShowPublishDialog] = useState(false);
  const [showPreviewDialog, setShowPreviewDialog] = useState(false);
  const [copied, setCopied] = useState(false);

  const publicUrl = `${typeof window !== "undefined" ? window.location.origin : ""}/form/public/${form.id}`;
  const embedCode = `<iframe src="${publicUrl}" width="100%" height="600" frameborder="0"></iframe>`;

  const handleSave = async () => {
    try {
      setIsSaving(true);
      const result = await updateFormSchema(form.id, fields);
      if (result.success) {
        toast.success("Form saved successfully!");
        router.refresh();
      } else {
        toast.error(result.error || "Failed to save form");
      }
    } catch (error) {
      toast.error("Failed to save form");
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  const handlePublish = async () => {
    try {
      setIsPublishing(true);
      // Save first
      const saveResult = await updateFormSchema(form.id, fields);
      if (!saveResult.success) {
        toast.error("Failed to save form");
        return;
      }

      // Then publish
      const publishResult = await publishForm(form.id, true);
      if (publishResult.success) {
        toast.success("Form published successfully!");
        setShowPublishDialog(true);
        router.refresh();
      } else {
        toast.error(publishResult.error || "Failed to publish form");
      }
    } catch (error) {
      toast.error("Failed to publish form");
      console.error(error);
    } finally {
      setIsPublishing(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <header className="border-b bg-background px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.push("/home")}
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="font-semibold text-lg">{form.name}</h1>
              <p className="text-xs text-muted-foreground">
                {fields.length} field{fields.length !== 1 ? "s" : ""}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={() => setShowPreviewDialog(true)}
              disabled={fields.length === 0}
            >
              <Eye className="mr-2 h-4 w-4" />
              Preview
            </Button>

            <Button
              variant="outline"
              onClick={handleSave}
              disabled={isSaving || fields.length === 0}
            >
              {isSaving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save
                </>
              )}
            </Button>

            <Button
              onClick={handlePublish}
              disabled={isPublishing || fields.length === 0}
            >
              {isPublishing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Publishing...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Publish
                </>
              )}
            </Button>
          </div>
        </div>
      </header>

      {/* Preview Dialog */}
      <Dialog open={showPreviewDialog} onOpenChange={setShowPreviewDialog}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Form Preview</DialogTitle>
            <DialogDescription>
              This is how your form will appear to respondents
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4">
            <div className="space-y-4">
              {fields.map((field) => (
                <div key={field.id} className="space-y-2">
                  <Label>
                    {field.label}
                    {field.required && <span className="text-red-500 ml-1">*</span>}
                  </Label>
                  {field.helperText && (
                    <p className="text-sm text-muted-foreground">{field.helperText}</p>
                  )}
                  {/* Simplified preview - actual rendering done in FormRenderer */}
                  <div className="text-sm text-muted-foreground italic">
                    [{field.type} field]
                  </div>
                </div>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Publish Dialog */}
      <Dialog open={showPublishDialog} onOpenChange={setShowPublishDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>🎉 Form Published Successfully!</DialogTitle>
            <DialogDescription>
              Your form is now live and ready to accept responses
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            <div>
              <Label htmlFor="public-url">Public URL</Label>
              <div className="flex gap-2 mt-2">
                <Input
                  id="public-url"
                  value={publicUrl}
                  readOnly
                  className="font-mono text-sm"
                />
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => copyToClipboard(publicUrl)}
                >
                  {copied ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>

            <div>
              <Label htmlFor="embed-code">Embed Code</Label>
              <div className="flex gap-2 mt-2">
                <textarea
                  id="embed-code"
                  value={embedCode}
                  readOnly
                  className="flex min-h-20 w-full rounded-md border border-input bg-background px-3 py-2 text-sm font-mono"
                />
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => copyToClipboard(embedCode)}
                >
                  {copied ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>

            <div className="flex gap-2 justify-end">
              <Button
                variant="outline"
                onClick={() => window.open(publicUrl, "_blank")}
              >
                Open Form
              </Button>
              <Button onClick={() => setShowPublishDialog(false)}>
                Done
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
