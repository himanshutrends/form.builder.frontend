import { Suspense } from "react";
import { getFormById, getSubmissions } from "@/lib/actions/form";
import { notFound } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SubmissionsTable } from "@/components/analytics/submissions-table";
import { AnalyticsCharts } from "@/components/analytics/analytics-charts";
import { Skeleton } from "@/components/ui/skeleton";

interface PageProps {
  params: Promise<{ formId: string }>;
}

export default async function AnalysisPage({ params }: PageProps) {
  const { formId } = await params;
  const form = await getFormById(formId);

  if (!form) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold tracking-tight">{form.name}</h1>
          <p className="text-muted-foreground mt-1">
            View submissions and analytics
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="submissions" className="w-full">
          <TabsList>
            <TabsTrigger value="submissions">Submissions</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="submissions" className="mt-6">
            <Suspense fallback={<SubmissionsTableSkeleton />}>
              <SubmissionsTableWrapper formId={formId} form={form} />
            </Suspense>
          </TabsContent>

          <TabsContent value="analytics" className="mt-6">
            <Suspense fallback={<AnalyticsChartsSkeleton />}>
              <AnalyticsChartsWrapper formId={formId} form={form} />
            </Suspense>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

async function SubmissionsTableWrapper({ formId, form }: { formId: string; form: any }) {
  const submissions = await getSubmissions(formId);
  return <SubmissionsTable submissions={submissions} form={form} />;
}

async function AnalyticsChartsWrapper({ formId, form }: { formId: string; form: any }) {
  const submissions = await getSubmissions(formId);
  return <AnalyticsCharts submissions={submissions} form={form} />;
}

function SubmissionsTableSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-32 w-full" />
      <Skeleton className="h-32 w-full" />
    </div>
  );
}

function AnalyticsChartsSkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Skeleton className="h-64 w-full" />
      <Skeleton className="h-64 w-full" />
    </div>
  );
}
