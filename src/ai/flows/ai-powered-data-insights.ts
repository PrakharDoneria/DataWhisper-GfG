'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating natural language insights and summaries
 * from provided data and chart information.
 *
 * - generateDataInsights - A function that initiates the data insight generation process.
 * - AIPoweredDataInsightsInput - The input type for the generateDataInsights function.
 * - AIPoweredDataInsightsOutput - The return type for the generateDataInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIPoweredDataInsightsInputSchema = z.object({
  data: z
    .array(z.record(z.any()))
    .describe('The raw data points as an array of JSON objects.'),
  chart_info: z.object({
    chart_type: z.string().describe('The type of chart (e.g., "bar", "line", "pie").'),
    x_axis: z.string().describe('The data key for the x-axis.'),
    y_axis: z.array(z.string()).describe('An array of data keys for the y-axes.'),
    title: z.string().describe('The title of the chart.'),
    description: z.string().optional().describe('A description of the chart.'),
    color_palette: z.array(z.string()).optional().describe('Color palette used for the chart.'),
  }).describe('Information about the generated chart.'),
  user_query: z.string().optional().describe('The original natural language query from the user.'),
  generated_sql: z.string().optional().describe('The SQL query used to fetch the data.'),
});
export type AIPoweredDataInsightsInput = z.infer<typeof AIPoweredDataInsightsInputSchema>;

const AIPoweredDataInsightsOutputSchema = z.object({
  insight: z
    .string()
    .describe(
      'A concise natural language insight highlighting important trends, comparisons, or anomalies directly observable from the data and relevant to the chart.'
    ),
  summary: z.object({
    row_count: z.number().describe('The total number of rows in the provided data array.'),
    column_count: z.number().describe('The total number of unique columns across all rows in the data.'),
    columns: z.array(z.string()).describe('An array of all unique column names found in the data.'),
  }).describe('A structured summary of the data.'),
});
export type AIPoweredDataInsightsOutput = z.infer<typeof AIPoweredDataInsightsOutputSchema>;

export async function generateDataInsights(
  input: AIPoweredDataInsightsInput
): Promise<AIPoweredDataInsightsOutput> {
  return aiPoweredDataInsightsFlow(input);
}

const aiPoweredDataInsightsPrompt = ai.definePrompt({
  name: 'aiPoweredDataInsightsPrompt',
  input: {schema: AIPoweredDataInsightsInputSchema},
  output: {schema: AIPoweredDataInsightsOutputSchema},
  prompt: `You are an expert business intelligence analyst. Your task is to analyze the provided data, the chart information, and the user's query to generate a concise natural language insight and a structured summary.

Context:
{{#if user_query}}User's original query: {{{user_query}}}{{/if}}
{{#if generated_sql}}SQL used to generate this data: {{{generated_sql}}}{{/if}}

Chart Visualization Details:
Chart Type: {{{chart_info.chart_type}}}
Chart Title: {{{chart_info.title}}}
{{#if chart_info.description}}Chart Description: {{{chart_info.description}}}{{/if}}
X-Axis represents: {{{chart_info.x_axis}}}
Y-Axes represent: {{#each chart_info.y_axis}} "{{this}}"{{/each}}

The data to analyze is presented below as a JSON array of objects. Each object represents a row in the dataset.
Data:
{{json data}}

Based on the above, provide:
1.  A key \`insight\` from the data. This should be a concise natural language statement highlighting important trends, comparisons, or anomalies directly observable from the data and relevant to the chart's purpose.
2.  A \`summary\` object containing:
    *   \`row_count\`: The total number of rows in the provided data array.
    *   \`column_count\`: The total number of unique columns across all rows in the data.
    *   \`columns\`: An array of all unique column names found in the data.
`,
});

const aiPoweredDataInsightsFlow = ai.defineFlow(
  {
    name: 'aiPoweredDataInsightsFlow',
    inputSchema: AIPoweredDataInsightsInputSchema,
    outputSchema: AIPoweredDataInsightsOutputSchema,
  },
  async (input) => {
    const {output} = await aiPoweredDataInsightsPrompt(input);
    if (!output) {
      throw new Error('Failed to generate data insights.');
    }
    return output;
  }
);
