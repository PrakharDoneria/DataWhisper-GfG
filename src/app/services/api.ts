import type { ApiResponse, UploadSuccessData, QuerySuccessData } from "@/lib/types";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://gfg-hackathon-5ya3.onrender.com/api";

async function fetchApi<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      ...options,
    });
    
    // The API should always respond with JSON, even on error.
    const body = await response.json();
    return body;

  } catch (error) {
    if (error instanceof Error) {
        return {
            success: false,
            data: null,
            error: error.message,
        };
    }
    return {
        success: false,
        data: null,
        error: 'An unknown network error occurred.',
    };
  }
}


export async function uploadData(file: File): Promise<ApiResponse<UploadSuccessData>> {
    const formData = new FormData();
    formData.append('file', file);
    
    try {
        const response = await fetch(`${BASE_URL}/upload`, {
            method: 'POST',
            body: formData,
        });

        const result = await response.json();
        return result;
    } catch (error) {
        if (error instanceof Error) {
            return {
                success: false,
                data: null,
                error: error.message,
            };
        }
        return {
            success: false,
            data: null,
            error: 'An unknown error occurred during file upload.',
        };
    }
}


export async function postQuery(
  query: string, 
  previous_query?: string, 
  previous_sql?: string
): Promise<ApiResponse<QuerySuccessData>> {
  // `fetchApi` will return the raw ApiResponse. The caller needs to inspect it.
  return fetchApi<QuerySuccessData>('/query', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, previous_query, previous_sql }),
  });
}
