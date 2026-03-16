import type { ApiResponse, UploadSuccessData, QuerySuccessData, QueryErrorData } from "@/lib/types";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://gfg-hackathon-5ya3.onrender.com/api";

async function fetchApi<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      ...options,
    });
    
    if (!response.ok) {
        // Try to parse the error response body
        try {
            const errorBody: ApiResponse<any> = await response.json();
            throw new Error(errorBody.error || `HTTP error! status: ${response.status}`);
        } catch (e) {
            // If parsing fails, throw a generic error
            throw new Error(`HTTP error! status: ${response.status}`);
        }
    }
    
    return await response.json() as ApiResponse<T>;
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
        error: 'An unknown error occurred.',
    };
  }
}


export async function uploadData(file: File): Promise<ApiResponse<UploadSuccessData>> {
    const formData = new FormData();
    formData.append('file', file);
    
    // The fetchApi wrapper is not used here because multipart/form-data requires special handling of headers
    try {
        const response = await fetch(`${BASE_URL}/upload`, {
            method: 'POST',
            body: formData,
        });

        const result = await response.json();
        
        if (!response.ok) {
            throw new Error(result.error || `HTTP error! status: ${response.status}`);
        }
        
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
  return fetchApi<QuerySuccessData>('/query', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, previous_query, previous_sql }),
  });
}
