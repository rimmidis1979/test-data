import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Lock, Unlock, Loader2, AlertTriangle, CheckCircle } from 'lucide-react';
import { fetchJson } from '../api/apiClient';
import {
  UiReq01TenantWorkspaceLockShellRecord,
  UiReq01TenantWorkspaceLockShellCreatePayload,
  UserRole,
} from '../types/domain';

export interface UiReq01TenantWorkspaceLockShellProps {
  endpointPath?: string;
  activeRole?: UserRole;
  workspaceLocked?: boolean;
}

const TENANTS_API_PATH = '/api/v1/tenants';

export const UiReq01TenantWorkspaceLockShell: React.FC<UiReq01TenantWorkspaceLockShellProps> = ({
  endpointPath = TENANTS_API_PATH,
  activeRole,
  workspaceLocked = false,
}) => {
  const queryClient = useQueryClient();

  // Fetch tenants list
  const {
    data: tenants,
    isLoading,
    isError,
    error,
  } = useQuery<UiReq01TenantWorkspaceLockShellRecord[], Error>(
    ['tenants'],
    () => fetchJson<UiReq01TenantWorkspaceLockShellRecord[]>(endpointPath, { method: 'GET', activeRole }),
    {
      staleTime: 1000 * 60 * 2, // 2 minutes cache
      retry: 1,
    }
  );

  // Mutation to toggle tenant status (lock/unlock)
  const toggleStatusMutation = useMutation<
    UiReq01TenantWorkspaceLockShellRecord,
    Error,
    { id: string; newStatus: boolean }
  >(
    ({ id, newStatus }) =>
      fetchJson<UiReq01TenantWorkspaceLockShellRecord>(`${endpointPath}/${id}/status`, {
        method: 'PUT',
        body: JSON.stringify({ locked: newStatus } as UiReq01TenantWorkspaceLockShellCreatePayload),
        activeRole,
        headers: { 'Content-Type': 'application/json' },
      }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['tenants']);
      },
    }
  );

  // Determine if UI is read-only due to workspace lock or role
  const isReadOnly = workspaceLocked || activeRole === 'AUDITOR_READONLY';

  // Handler to toggle tenant lock status
  const handleToggleLock = (tenant: UiReq01TenantWorkspaceLockShellRecord) => {
    if (isReadOnly) return;
    toggleStatusMutation.mutate({ id: tenant.id, newStatus: !tenant.locked });
  };

  return (
    <section className="max-w-5xl mx-auto p-4">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Tenant Workspace Management</h1>
        {isReadOnly && (
          <div
            className="flex items-center space-x-2 text-yellow-600 bg-yellow-100 px-3 py-1 rounded-md select-none"
            aria-label="Workspace is locked or read-only"
            title="Workspace is locked or you have read-only access"
          >
            <Lock className="w-5 h-5" />
            <span className="font-medium text-sm">Read-Only Mode</span>
          </div>
        )}
      </header>

      {isLoading && (
        <div className="flex justify-center py-20" role="status" aria-live="polite" aria-busy="true">
          <Loader2 className="animate-spin w-8 h-8 text-gray-500" />
          <span className="sr-only">Loading tenants...</span>
        </div>
      )}

      {isError && (
        <div
          className="flex items-center space-x-2 text-red-700 bg-red-100 p-4 rounded-md"
          role="alert"
          aria-live="assertive"
        >
          <AlertTriangle className="w-6 h-6" />
          <p className="text-sm font-medium">Failed to load tenants: {error?.message}</p>
        </div>
      )}

      {!isLoading && !isError && tenants && tenants.length === 0 && (
        <div className="text-center text-gray-600 py-12" aria-live="polite">
          No tenants found.
        </div>
      )}

      {!isLoading && !isError && tenants && tenants.length > 0 && (
        <div className="overflow-x-auto border border-gray-200 rounded-md shadow-sm">
          <table className="min-w-full divide-y divide-gray-200" role="table" aria-label="Tenants list">
            <thead className="bg-gray-50">
              <tr>
                <th
                  scope="col"
                  className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider"
                >
                  Tenant ID
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider"
                >
                  Name
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider"
                >
                  Status
                </th>
                <th
                  scope="col"
                  className="relative px-4 py-3"
                  aria-label="Actions"
                />
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {tenants.map((tenant) => (
                <tr key={tenant.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">{tenant.id}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">{tenant.name}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm">
                    {tenant.locked ? (
                      <span className="inline-flex items-center space-x-1 text-red-600 font-semibold">
                        <Lock className="w-4 h-4" />
                        <span>Locked</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center space-x-1 text-green-600 font-semibold">
                        <Unlock className="w-4 h-4" />
                        <span>Unlocked</span>
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      type="button"
                      onClick={() => handleToggleLock(tenant)}
                      disabled={isReadOnly || toggleStatusMutation.isLoading}
                      aria-label={tenant.locked ? `Unlock tenant ${tenant.name}` : `Lock tenant ${tenant.name}`}
                      className={`inline-flex items-center px-3 py-1 rounded-md text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-indigo-500 transition-colors ${
                        isReadOnly || toggleStatusMutation.isLoading
                          ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                          : tenant.locked
                          ? 'bg-green-100 text-green-800 hover:bg-green-200'
                          : 'bg-red-100 text-red-800 hover:bg-red-200'
                      }`}
                    >
                      {toggleStatusMutation.isLoading && toggleStatusMutation.variables?.id === tenant.id ? (
                        <Loader2 className="animate-spin w-4 h-4 mr-1" />
                      ) : tenant.locked ? (
                        <Unlock className="w-4 h-4 mr-1" />
                      ) : (
                        <Lock className="w-4 h-4 mr-1" />
                      )}
                      {tenant.locked ? 'Unlock' : 'Lock'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default UiReq01TenantWorkspaceLockShell;