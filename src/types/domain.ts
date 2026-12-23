export type UserRole = 'PLATFORM_ADMIN' | 'TENANT_ADMIN' | 'HR_MANAGER' | 'AUDITOR_READONLY';

export type EntityLifecycleStatus = 'ACTIVE' | 'LOCKED' | 'SUSPENDED' | 'PENDING' | 'ARCHIVED';

export interface UiReq01TenantWorkspaceLockShellRecord {
  id: string;
  name?: string;
  title?: string;
  slug?: string;
  status: EntityLifecycleStatus | string;
  summary?: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
}

export interface UiReq01TenantWorkspaceLockShellCreatePayload {
  name: string;
  title?: string;
  slug?: string;
  summary?: string;
  status?: EntityLifecycleStatus | string;
}

export interface ApiProblemDetail {
  title?: string;
  detail?: string;
  message?: string;
  status?: number;
}