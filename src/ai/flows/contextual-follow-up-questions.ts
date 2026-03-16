'use server';
/**
 * @fileOverview This file implements a Genkit flow for handling conversational BI queries,
 * including follow-up questions and refining previous queries. It generates SQL,
 * chart suggestions, insights, and summaries based on user input and available data schema.
 *
 * - contextualFollowUpQuestions - A function that processes conversational BI queries.
 * - ContextualFollowUpQuestionsInput - The input type for the contextualFollowUpQuestions function.
 * - ContextualFollowUpQuestionsOutput - The return type for the contextualFollowUpQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const ContextualFollowUpQuestionsInputSchema = z.object({
  query: z.string().describe('The natural language query from the user.'),
  previous_query: z
    .string()
    .optional()
    .describe('The previous natural language query from the user, if any.'),
  previous_sql: z
    .string()
    .optional()
    .describe('The SQL generated from the previous query, if any.'),
  current_table_schema: z
    .string()
    .describe(
      'A description of the current active table schema (e.g., "Table name: sales_data, Columns: order_date (DATE), region (STRING), product (STRING), sales (FLOAT), quantity (INTEGER)"). The SQL query generated should reference this table.'
    ),
});
export type ContextualFollowUpQuestionsInput = z.infer<
  typeof ContextualFollowUpQuestionsInputSchema
>;

// Output Schema - closely matches the API response's 'data' field, but without the actual 'data' array
// as the SQL execution happens outside this flow.
const ChartInfoSchema = z.object({
  chart_type: z.enum(['bar', 'line', 'pie', 'scatter', 'table', 'area', 'gauge']).describe('The suggested type of chart for visualizing the data.'),
  x_axis: z.string().describe('The column name to use for the X-axis of the chart.'),
  y_axis: z.array(z.string()).describe('An array of column names to use for the Y-axis (can be multiple for multi-series charts).'),
  title: z.string().describe('A descriptive title for the chart.'),
  description: z.string().describe('A brief description of what the chart represents.'),
  color_palette: z.array(z.string()).describe('An array of hex color codes suitable for the chart series, e.g., ["#8884d8", "#82ca9d", "#ffc658"]').min(1),
});

const SummarySchema = z.object({
  row_count: z.number().int().describe('An estimated number of rows the SQL query would return.'),
  column_count: z.number().int().describe('An estimated number of columns the SQL query would return.'),
  columns: z.array(z.string()).describe('A list of expected column names in the result of the SQL query.'),
});

const ContextualFollowUpQuestionsOutputSchema = z.object({
  user_query: z.string().describe('The original natural language query provided by the user.'),
  generated_sql: z
    .string()
    .describe('The DuckDB SQL query generated based on the user request and context.'),
  chart_info: ChartInfoSchema.describe(
    'Information and suggestions for visualizing the data retrieved by the SQL query.'
  ),
  insight: z
    .string()
    .describe('A brief, data-driven insight or observation based on the expected results of the query.'),
  summary: SummarySchema.describe(
    'A summary of the expected data structure from the SQL query result.'
  ),
});
export type ContextualFollowUpQuestionsOutput = z.infer<
  typeof ContextualFollowUpQuestionsOutputSchema
>;

export async function contextualFollowUpQuestions(
  input: ContextualFollowUpQuestionsInput
): Promise<ContextualFollowUpQuestionsOutput> {
  return contextualFollowUpQuestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contextualFollowUpQuestionsPrompt',
  input: {schema: ContextualFollowUpQuestionsInputSchema},
  output: {schema: ContextualFollowUpQuestionsOutputSchema},
  prompt: `You are an expert Business Intelligence assistant specialized in analyzing data from DuckDB databases. Your task is to interpret natural language queries, generate appropriate SQL, and provide comprehensive visualization and insight metadata.\n\nThe current active table schema is:\n{{{current_table_schema}}}\n\nIf there was a previous query, here is the context to help you understand follow-up questions or refinements:\nPrevious User Query: "{{{previous_query}}}"\nPrevious Generated SQL: "{{{previous_sql}}}"\n\nBased on the User Query and provided context, generate a DuckDB SQL query, relevant chart information, a concise insight, and a summary of the expected data.\nThe SQL should be a single, valid DuckDB SQL query. Use the table name indicated in the current_table_schema.\n\nYour output MUST be a JSON object conforming to the following structure and descriptions:\n{{{output.schema}}}\n\nUser Query: "{{{query}}}"\n`,
});

const contextualFollowUpQuestionsFlow = ai.defineFlow(
  {
    name: 'contextualFollowUpQuestionsFlow',
    inputSchema: ContextualFollowUpQuestionsInputSchema,
    outputSchema: ContextualFollowUpQuestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('LLM failed to generate a valid response.');
    }
    return output;
  }
);
