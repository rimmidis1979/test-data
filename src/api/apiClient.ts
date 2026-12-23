import type { ApiProblemDetail, UserRole } from '../types/domain';

const API_BASE_URL = (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_API_BASE_URL || '';

export interface RequestContextOptions extends RequestInit {
  activeRole?: UserRole;
  tenantId?: string;
}

export async function fetchJson<T>(path: string, init?: RequestContextOptions): Promise<T> {
  const { activeRole, tenantId, ...restInit } = init ?? {};
  const headers = new Headers(restInit.headers);
  if (!headers.has('Accept')) {
    headers.set('Accept', 'application/json');
  }
  if (restInit.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (activeRole && !headers.has('X-User-Role')) {
    headers.set('X-User-Role', activeRole);
  }
  if (tenantId && !headers.has('X-Tenant-Id')) {
    headers.set('X-Tenant-Id', tenantId);
  }
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...restInit,
    headers,
  });
  if (!response.ok) {
    const raw = await response.text().catch(() => '');
    let detail = `HTTP ${response.status}`;
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as ApiProblemDetail;
        detail = parsed.detail || parsed.message || parsed.title || detail;
      } catch {
        detail = raw.slice(0, 220);
      }
    }
    throw new Error(detail);
  }
  if (response.status === 204) {
    return undefined as unknown as T;
  }
  return (await response.json()) as T;
}