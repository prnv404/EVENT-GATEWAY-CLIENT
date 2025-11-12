/**
 * Playground API Client
 * Handles all HTTP requests to the webhook playground backend
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
const PLAYGROUND_BASE = `${API_BASE_URL}/playground`;

export interface PlaygroundSession {
  sessionId: string;
  url: string;
  createdAt: string;
  name?: string;
}

export interface WebhookLog {
  id: number;
  method: string;
  path: string;
  query: Record<string, any>;
  headers: Record<string, string>;
  body: any;
  rawBody: string;
  ip: string;
  userAgent: string;
  contentType: string;
  contentLength: number;
  createdAt: string;
}

export interface WebhookLogsResponse {
  sessionId: string;
  total: number;
  logs: WebhookLog[];
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

/**
 * Create a new playground session
 */
export async function createSession(name?: string): Promise<PlaygroundSession> {
  const requestOptions: RequestInit = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
  };

  // Only add body if name is provided
  if (name) {
    requestOptions.body = JSON.stringify({ name });
  }

  const response = await fetch(`${PLAYGROUND_BASE}/session`, requestOptions);

  if (!response.ok) {
    throw new Error(`Failed to create session: ${response.statusText}`);
  }

  const result: ApiResponse<PlaygroundSession> = await response.json();
  return result.data;
}

/**
 * Get session details
 */
export async function getSession(sessionId: string): Promise<any> {
  const response = await fetch(`${PLAYGROUND_BASE}/session/${sessionId}`);

  if (!response.ok) {
    throw new Error(`Failed to get session: ${response.statusText}`);
  }

  const result: ApiResponse<any> = await response.json();
  return result.data;
}

/**
 * Get webhook logs for a session
 */
export async function getWebhookLogs(
  sessionId: string,
  options?: { limit?: number; offset?: number },
): Promise<WebhookLogsResponse> {
  const params = new URLSearchParams();
  if (options?.limit) params.append('limit', options.limit.toString());
  if (options?.offset) params.append('offset', options.offset.toString());

  const url = `${PLAYGROUND_BASE}/logs/${sessionId}${params.toString() ? `?${params.toString()}` : ''}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to get webhook logs: ${response.statusText}`);
  }

  const result: ApiResponse<WebhookLogsResponse> = await response.json();
  return result.data;
}

/**
 * Get a single webhook log by ID
 */
export async function getWebhookLog(logId: number): Promise<WebhookLog> {
  const response = await fetch(`${PLAYGROUND_BASE}/log/${logId}`);

  if (!response.ok) {
    throw new Error(`Failed to get webhook log: ${response.statusText}`);
  }

  const result: ApiResponse<WebhookLog> = await response.json();
  return result.data;
}

/**
 * Clear all webhook logs for a session
 */
export async function clearWebhookLogs(sessionId: string): Promise<{ message: string; deletedCount: number }> {
  const response = await fetch(`${PLAYGROUND_BASE}/logs/${sessionId}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error(`Failed to clear webhook logs: ${response.statusText}`);
  }

  const result: ApiResponse<{ message: string; deletedCount: number }> = await response.json();
  return result.data;
}

/**
 * Delete a session and all its webhook logs
 */
export async function deleteSession(sessionId: string): Promise<{ message: string }> {
  const response = await fetch(`${PLAYGROUND_BASE}/session/${sessionId}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error(`Failed to delete session: ${response.statusText}`);
  }

  const result: ApiResponse<{ message: string }> = await response.json();
  return result.data;
}
