import type { ApiProblemDetail, UserRole } from '../types/domain';

interface RuntimeServicePortConfig {
  productSlug?: string;
  tenantId?: string;
  backendServiceName?: string;
  backendContainerName?: string;
  backendHostPort?: number;
  backendServiceUrl?: string;
  declaredRoles?: string[];
}

declare global {
  interface Window {
    __RUNTIME_CONFIG__?: RuntimeServicePortConfig;
  }
}

const ENV_API_BASE_URL =
  (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_API_BASE_URL || '';
const ENV_TENANT_ID =
  (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_TENANT_ID || '';

let cachedDynamicBackendBaseUrl: string | null = null;

/**
 * Resolves the live Backend Service Container base URL (e.g. `http://localhost:18102`)
 * from `window.__RUNTIME_CONFIG__` (`/runtime-config.js`) so the React UI container
 * calls the Backend Service container on its dedicated Service Container Port instead
 * of calling the UI container's own port.
 */
export function resolveBackendServiceBaseUrl(): string {
  if (cachedDynamicBackendBaseUrl !== null) {
    return cachedDynamicBackendBaseUrl;
  }
  if (typeof window !== 'undefined' && window.__RUNTIME_CONFIG__) {
    const cfg = window.__RUNTIME_CONFIG__;
    if (typeof cfg.backendHostPort === 'number' && cfg.backendHostPort > 0) {
      const proto = window.location?.protocol || 'http:';
      const host = window.location?.hostname || 'localhost';
      return `${proto}//${host}:${cfg.backendHostPort}`;
    }
    if (cfg.backendServiceUrl && cfg.backendServiceUrl.trim()) {
      return cfg.backendServiceUrl.trim().replace(/\/+$/, '');
    }
  }
  return ENV_API_BASE_URL.replace(/\/+$/, '');
}

async function refreshRuntimeConfigOnPortChange(): Promise<string> {
  if (typeof window === 'undefined' || !window.__RUNTIME_CONFIG__) {
    return '';
  }
  try {
    const r = await fetch('/runtime-config.json', { cache: 'no-store' });
    if (r.ok) {
      const fresh = (await r.json()) as RuntimeServicePortConfig;
      window.__RUNTIME_CONFIG__ = fresh;
      if (typeof fresh.backendHostPort === 'number' && fresh.backendHostPort > 0) {
        const proto = window.location?.protocol || 'http:';
        const host = window.location?.hostname || 'localhost';
        cachedDynamicBackendBaseUrl = `${proto}//${host}:${fresh.backendHostPort}`;
        return cachedDynamicBackendBaseUrl;
      }
    }
  } catch {
    // ignore runtime-config refresh errors
  }
  return '';
}

export interface RequestContextOptions extends RequestInit {
  activeRole?: UserRole;
  role?: UserRole;
  tenantId?: string;
}

export interface FetchJsonRequestConfig extends Omit<RequestContextOptions, 'body'> {
  url?: string;
  path?: string;
  endpoint?: string;
  uri?: string;
  body?: BodyInit | Record<string, unknown> | unknown[] | null;
  data?: unknown;
  params?: Record<string, string | number | boolean | undefined | null>;
}

export interface TanStackQueryFnContextLike {
  queryKey: readonly unknown[];
  signal?: AbortSignal;
}

export async function fetchJson<T>(path: string | URL, init?: RequestContextOptions): Promise<T>;
export async function fetchJson<T>(config: FetchJsonRequestConfig): Promise<T>;
export async function fetchJson<T>(queryCtx: TanStackQueryFnContextLike): Promise<T>;
export async function fetchJson<T>(
  pathOrConfig: string | URL | FetchJsonRequestConfig | TanStackQueryFnContextLike,
  init?: RequestContextOptions
): Promise<T> {
  let resolvedPath = '';
  let mergedOptions: RequestContextOptions & {
    data?: unknown;
    params?: Record<string, string | number | boolean | undefined | null>;
  } = { ...(init ?? {}) };

  if (typeof pathOrConfig === 'string') {
    resolvedPath = pathOrConfig.trim();
  } else if (typeof URL !== 'undefined' && pathOrConfig instanceof URL) {
    resolvedPath = pathOrConfig.toString();
  } else if (pathOrConfig && typeof pathOrConfig === 'object') {
    if ('queryKey' in pathOrConfig && Array.isArray(pathOrConfig.queryKey)) {
      const pathFromKey = pathOrConfig.queryKey.find(
        (k): k is string =>
          typeof k === 'string' && (k.startsWith('/') || /^https?:\/\//i.test(k))
      );
      resolvedPath = pathFromKey ? pathFromKey.trim() : '';
      if (pathOrConfig.signal && !mergedOptions.signal) {
        mergedOptions.signal = pathOrConfig.signal;
      }
    } else {
      const cfg = pathOrConfig as FetchJsonRequestConfig;
      const rawTarget = cfg.url || cfg.path || cfg.endpoint || cfg.uri || '';
      resolvedPath = typeof rawTarget === 'string' ? rawTarget.trim() : '';
      const { url: _u, path: _p, endpoint: _e, uri: _uri, body: cfgBody, data: cfgData, ...restCfg } = cfg;
      mergedOptions = {
        ...restCfg,
        ...(init ?? {}),
      };
      const effectivePayload = init?.body !== undefined ? init.body : (cfgBody !== undefined ? cfgBody : cfgData);
      if (effectivePayload !== undefined && effectivePayload !== null) {
        if (
          typeof effectivePayload === 'string' ||
          (typeof FormData !== 'undefined' && effectivePayload instanceof FormData) ||
          (typeof Blob !== 'undefined' && effectivePayload instanceof Blob) ||
          (typeof URLSearchParams !== 'undefined' && effectivePayload instanceof URLSearchParams)
        ) {
          mergedOptions.body = effectivePayload as BodyInit;
        } else {
          mergedOptions.body = JSON.stringify(effectivePayload);
        }
      }
    }
  }

  if (mergedOptions.params && typeof mergedOptions.params === 'object') {
    const usp = new URLSearchParams();
    for (const [k, v] of Object.entries(mergedOptions.params)) {
      if (v !== undefined && v !== null) {
        usp.append(k, String(v));
      }
    }
    const qs = usp.toString();
    if (qs) {
      resolvedPath += (resolvedPath.includes('?') ? '&' : '?') + qs;
    }
  }

  if (!resolvedPath || resolvedPath.includes('[object Object]')) {
    throw new Error('Invalid API endpoint path passed to fetchJson');
  }

  const { activeRole, role, tenantId, data: _unusedData, params: _unusedParams, ...restInit } = mergedOptions;
  const effectiveRole = activeRole || role;
  const runtimeTenantId =
    typeof window !== 'undefined'
      ? window.__RUNTIME_CONFIG__?.tenantId || window.__RUNTIME_CONFIG__?.productSlug || ''
      : '';
  const effectiveTenantId = (tenantId && tenantId.trim()) || runtimeTenantId.trim() || ENV_TENANT_ID.trim();
  const headers = new Headers(restInit.headers);
  if (!headers.has('Accept')) {
    headers.set('Accept', 'application/json');
  }
  if (restInit.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (effectiveRole && !headers.has('X-User-Role')) {
    headers.set('X-User-Role', effectiveRole);
  }
  if (effectiveTenantId && !headers.has('X-Tenant-ID') && !headers.has('X-Tenant-Id')) {
    headers.set('X-Tenant-ID', effectiveTenantId);
  }

  const isAbsolute = /^https?:\/\//i.test(resolvedPath);
  const normalizedPath = isAbsolute || resolvedPath.startsWith('/') ? resolvedPath : `/${resolvedPath}`;
  const baseUrl = isAbsolute ? '' : resolveBackendServiceBaseUrl();
  let response: Response;
  try {
    response = await fetch(`${baseUrl}${normalizedPath}`, {
      ...restInit,
      headers,
    });
  } catch (netErr) {
    if (!isAbsolute) {
      const refreshedBase = await refreshRuntimeConfigOnPortChange();
      if (refreshedBase && refreshedBase !== baseUrl) {
        response = await fetch(`${refreshedBase}${normalizedPath}`, {
          ...restInit,
          headers,
        });
      } else {
        throw netErr;
      }
    } else {
      throw netErr;
    }
  }

  if (!response.ok) {
    const raw = await response.text().catch(() => '');
    let detail = `HTTP ${response.status}`;
    if (raw) {
      const trimmed = raw.trim();
      if (/^<!doctype\s+html|<html[\s>]/i.test(trimmed)) {
        detail = `Backend API service (${baseUrl}${normalizedPath}) is unavailable (HTTP ${response.status}). Ensure the backend microservice container is running.`;
      } else {
        try {
          const parsed = JSON.parse(trimmed) as ApiProblemDetail;
          detail = parsed.detail || parsed.message || parsed.title || detail;
        } catch {
          detail = trimmed.slice(0, 220);
        }
      }
    }
    throw new Error(detail);
  }
  if (response.status === 204) {
    return undefined as unknown as T;
  }
  const parsed = await response.json();
  // Transparently normalize Spring Data Page<T> envelopes ({ content: [...] }) so both
  // direct Array consumers (items.map) and Page consumers (data.content) succeed seamlessly
  if (
    parsed &&
    typeof parsed === 'object' &&
    !Array.isArray(parsed) &&
    Array.isArray((parsed as Record<string, unknown>).content)
  ) {
    const pageObj = parsed as Record<string, unknown>;
    const arr = [...(pageObj.content as unknown[])];
    Object.defineProperty(arr, 'content', { value: arr, enumerable: false });
    Object.defineProperty(arr, 'items', { value: arr, enumerable: false });
    if (pageObj.page !== undefined) {
      Object.defineProperty(arr, 'page', { value: pageObj.page, enumerable: false });
    }
    return arr as unknown as T;
  }
  return parsed as T;
}