export interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  error: string | null;
  meta?: object | null;
}

export interface UploadSuccessData {
  message: string;
  table_name: string;
  rows_loaded: number;
  columns: string[];
}

export type ChartType = 'bar' | 'line' | 'pie' | 'scatter' | 'table' | 'area' | 'gauge';

export interface ChartInfo {
  chart_type: ChartType;
  x_axis: string;
  y_axis: string[];
  title: string;
  description: string;
  color_palette: string[];
}

export interface QuerySummary {
  row_count: number;
  column_count: number;
  columns: string[];
}

export interface QuerySuccessData {
  user_query: string;
  generated_sql: string;
  data: Record<string, any>[];
  chart_info: ChartInfo;
  insight: string;
  summary: QuerySummary;
}

export interface QueryErrorData {
    user_query: string;
    generated_sql: string;
}

export type Message = {
    id: string;
    type: 'user' | 'ai';
    content?: string; // for user message or simple AI response
    queryResponse?: QuerySuccessData;
    queryErrorData?: QueryErrorData;
    error?: string;
    isLoading?: boolean;
}
