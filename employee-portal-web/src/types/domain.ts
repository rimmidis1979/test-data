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
export interface Req8WebDeleteActionConfirmationModalErrorHViewRecord {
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
export interface Req8WebDeleteActionConfirmationModalErrorHViewCreatePayload {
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
export interface Req8WebDeleteActionConfirmationModalErrorHRecord {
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
export interface Req8WebDeleteActionConfirmationModalErrorHCreatePayload {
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
export interface Req3ProvideDeleteButtonCapabilityViewRecord {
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
export interface Req3ProvideDeleteButtonCapabilityViewCreatePayload {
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
export interface Req3ProvideDeleteButtonCapabilityRecord {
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
export interface Req3ProvideDeleteButtonCapabilityCreatePayload {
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