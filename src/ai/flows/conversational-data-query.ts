'use server';
/**
 * @fileOverview A Genkit flow for conversational data querying.
 *
 * - conversationalDataQuery - A function that allows users to query uploaded data using natural language.
 * - ConversationalDataQueryInput - The input type for the conversationalDataQuery function.
 * - ConversationalDataQueryOutput - The return type for the conversationalDataQuery function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {fetchApi} from '@/app/services/http-client';

const ConversationalDataQueryInputSchema = z.object({
  query: z.string().describe('The natural language query from the user.'),
  previous_query: z
    .string()
    .optional()
    .describe('The previous natural language query, for context.'),
  previous_sql: z
    .string()
    .optional()
    .describe('The SQL generated from the previous query, for context.'),
});
export type ConversationalDataQueryInput = z.infer<
  typeof ConversationalDataQueryInputSchema
>;

const ChartInfoSchema = z.object({
  chart_type: z.string().describe('The suggested type of chart (e.g., "bar", "line").'),
  x_axis: z.string().describe('The data key for the x-axis.'),
  y_axis: z.array(z.string()).describe('An array of data keys for the y-axis.'),
  title: z.string().describe('The title for the chart.'),
  description: z.string().describe('A description of the chart.'),
  color_palette: z
    .array(z.string())
    .describe('An array of hex color codes for the chart elements.'),
});

const SummarySchema = z.object({
  row_count: z.number().describe('The number of rows in the queried data.'),
  column_count: z.number().describe('The number of columns in the queried data.'),
  columns: z.array(z.string()).describe('An array of column names in the queried data.'),
});

const ConversationalDataQueryOutputSchema = z.object({
  user_query: z.string().describe('The original natural language query from the user.'),
  generated_sql: z.string().describe('The SQL query generated from the natural language input.'),
  data: z.array(z.record(z.any())).describe('The data returned from executing the generated SQL.'),
  chart_info: ChartInfoSchema.describe('Information and suggestions for rendering a chart.'),
  insight: z.string().describe('A natural language insight derived from the queried data.'),
  summary: SummarySchema.describe('Summary statistics about the queried data.'),
});
export type ConversationalDataQueryOutput = z.infer<
  typeof ConversationalDataQueryOutputSchema
>;

export async function conversationalDataQuery(
  input: ConversationalDataQueryInput
): Promise<ConversationalDataQueryOutput> {
  return conversationalDataQueryFlow(input);
}

const conversationalDataQueryFlow = ai.defineFlow(
  {
    name: 'conversationalDataQueryFlow',
    inputSchema: ConversationalDataQueryInputSchema,
    outputSchema: ConversationalDataQueryOutputSchema,
  },
  async input => {
    const responseData = await fetchApi<ConversationalDataQueryOutput>(
      '/query',
      {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(input),
      }
    );
    return responseData;
  }
);
