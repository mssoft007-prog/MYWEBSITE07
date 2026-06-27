/**
 * Elite Core Advisory LLC - Safe API Fetch Utilities
 * Prevents "Unexpected end of JSON input" and other parsing/network crashes.
 */

export async function safeJson<T = any>(response: Response): Promise<T> {
  const text = await response.text();
  if (!text || text.trim() === "") {
    return { success: response.ok } as any;
  }
  try {
    return JSON.parse(text) as T;
  } catch (error) {
    console.error("Failed to parse JSON response:", error, "Response content was:", text);
    if (!response.ok) {
      throw new Error(`API error ${response.status}: ${response.statusText || "Server error"}`);
    }
    throw new Error("Server returned an invalid JSON format response");
  }
}

export async function safeFetch<T = any>(input: RequestInfo | URL, init?: RequestInit): Promise<T> {
  const response = await fetch(input, init);
  
  let data: any;
  const text = await response.text();
  
  if (text && text.trim() !== "") {
    try {
      data = JSON.parse(text);
    } catch (e) {
      console.error("Invalid JSON from server on endpoint:", input, "Response body was:", text);
      if (!response.ok) {
        throw new Error(`Server error ${response.status}: ${text.slice(0, 150)}`);
      }
      throw new Error("Server response format error (Invalid JSON)");
    }
  } else {
    data = { success: response.ok };
  }

  if (!response.ok) {
    const errorMsg = data?.message || data?.error || `Request failed with status ${response.status}`;
    throw new Error(errorMsg);
  }

  return data as T;
}
