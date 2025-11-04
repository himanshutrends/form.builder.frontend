"use client";

import { Form, Submission } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

interface AnalyticsChartsProps {
  submissions: Submission[];
  form: Form;
}

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8", "#82CA9D"];

export function AnalyticsCharts({ submissions, form }: AnalyticsChartsProps) {
  if (submissions.length === 0) {
    return (
      <Card className="p-12 text-center">
        <p className="text-muted-foreground">
          No data to display. Start collecting responses to see analytics.
        </p>
      </Card>
    );
  }

  // Aggregate data for each field
  const chartableFields = form.schema.filter(
    (field) =>
      field.type === "multiple-choice" ||
      field.type === "dropdown" ||
      field.type === "rating" ||
      field.type === "checkboxes" ||
      field.type === "number" ||
      field.type === "slider"
  );

  if (chartableFields.length === 0) {
    return (
      <Card className="p-12 text-center">
        <p className="text-muted-foreground">
          No chartable fields in this form. Add rating, multiple choice, or number fields to see analytics.
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Responses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{submissions.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Form Fields
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{form.schema.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Completion Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {calculateCompletionRate(submissions, form)}%
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts for each chartable field */}
      <div className="grid gap-6 md:grid-cols-2">
        {chartableFields.map((field) => {
          const fieldData = aggregateFieldData(field, submissions);

          if (!fieldData || fieldData.length === 0) {
            return null;
          }

          // Use Bar Chart for most fields
          if (
            field.type === "multiple-choice" ||
            field.type === "dropdown" ||
            field.type === "rating"
          ) {
            return (
              <Card key={field.id}>
                <CardHeader>
                  <CardTitle className="text-base">{field.label}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={fieldData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="value" fill="#0088FE" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            );
          }

          // Use Pie Chart for checkboxes
          if (field.type === "checkboxes") {
            return (
              <Card key={field.id}>
                <CardHeader>
                  <CardTitle className="text-base">{field.label}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={fieldData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={(entry) => entry.name}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {fieldData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            );
          }

          // Average for number/slider fields
          if (field.type === "number" || field.type === "slider") {
            const average = fieldData[0]?.value || 0;
            return (
              <Card key={field.id}>
                <CardHeader>
                  <CardTitle className="text-base">{field.label}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-center py-12">
                    {average.toFixed(2)}
                  </div>
                  <p className="text-sm text-muted-foreground text-center">
                    Average value
                  </p>
                </CardContent>
              </Card>
            );
          }

          return null;
        })}
      </div>
    </div>
  );
}

function aggregateFieldData(field: any, submissions: Submission[]) {
  const values = submissions.map((sub) => sub.data[field.id]);

  // For choice-based fields
  if (
    field.type === "multiple-choice" ||
    field.type === "dropdown" ||
    field.type === "rating"
  ) {
    const counts: Record<string, number> = {};
    values.forEach((value) => {
      if (value !== undefined && value !== null) {
        counts[String(value)] = (counts[String(value)] || 0) + 1;
      }
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }

  // For checkboxes
  if (field.type === "checkboxes") {
    const counts: Record<string, number> = {};
    values.forEach((value) => {
      if (Array.isArray(value)) {
        value.forEach((v) => {
          counts[v] = (counts[v] || 0) + 1;
        });
      }
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }

  // For numeric fields
  if (field.type === "number" || field.type === "slider") {
    const numericValues = values
      .filter((v) => typeof v === "number")
      .map(Number);
    const average =
      numericValues.length > 0
        ? numericValues.reduce((a, b) => a + b, 0) / numericValues.length
        : 0;
    return [{ name: "Average", value: average }];
  }

  return [];
}

function calculateCompletionRate(submissions: Submission[], form: Form): number {
  if (submissions.length === 0) return 0;

  let totalFields = 0;
  let filledFields = 0;

  submissions.forEach((submission) => {
    form.schema.forEach((field) => {
      totalFields++;
      if (submission.data[field.id] !== undefined && submission.data[field.id] !== null) {
        filledFields++;
      }
    });
  });

  return Math.round((filledFields / totalFields) * 100);
}
