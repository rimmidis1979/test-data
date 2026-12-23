export type UserRole = string;

export type EntityLifecycleStatus =
  | 'ACTIVE'
  | 'LOCKED'
  | 'SUSPENDED'
  | 'PENDING'
  | 'ARCHIVED'
  | (string & {});

export interface BaseDomainRecord {
  id: string;
  name?: string;
  title?: string;
  slug?: string;
  domainSlug?: string;
  taxId?: string;
  adminEmail?: string;
  status?: EntityLifecycleStatus;
  summary?: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}

export interface BaseCreatePayload {
  name?: string;
  title?: string;
  slug?: string;
  domainSlug?: string;
  taxId?: string;
  adminEmail?: string;
  summary?: string;
  status?: EntityLifecycleStatus;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}

export interface ApiProblemDetail {
  title?: string;
  detail?: string;
  message?: string;
  status?: number;
}

export interface Req1ServiceCoreEmployeeDirectoryLifecycleAViewRecord {
  id: string;
  name?: string;
  title?: string;
  slug?: string;
  domainSlug?: string;
  taxId?: string;
  adminEmail?: string;
  status?: EntityLifecycleStatus;
  summary?: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}
export interface Req1ServiceCoreEmployeeDirectoryLifecycleAViewCreatePayload {
  name?: string;
  title?: string;
  slug?: string;
  domainSlug?: string;
  taxId?: string;
  adminEmail?: string;
  summary?: string;
  status?: EntityLifecycleStatus;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}
export interface Req1ServiceCoreEmployeeDirectoryLifecycleARecord {
  id: string;
  name?: string;
  title?: string;
  slug?: string;
  domainSlug?: string;
  taxId?: string;
  adminEmail?: string;
  status?: EntityLifecycleStatus;
  summary?: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}
export interface Req1ServiceCoreEmployeeDirectoryLifecycleACreatePayload {
  name?: string;
  title?: string;
  slug?: string;
  domainSlug?: string;
  taxId?: string;
  adminEmail?: string;
  summary?: string;
  status?: EntityLifecycleStatus;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}
export interface Req2WebEmployeeDirectoryOnboardingShellRecord {
  id: string;
  name?: string;
  title?: string;
  slug?: string;
  domainSlug?: string;
  taxId?: string;
  adminEmail?: string;
  status?: EntityLifecycleStatus;
  summary?: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}
export interface Req2WebEmployeeDirectoryOnboardingShellCreatePayload {
  name?: string;
  title?: string;
  slug?: string;
  domainSlug?: string;
  taxId?: string;
  adminEmail?: string;
  summary?: string;
  status?: EntityLifecycleStatus;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}