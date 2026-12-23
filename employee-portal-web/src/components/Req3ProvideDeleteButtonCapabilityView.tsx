import React, { useState } from 'react';
import { Trash2, AlertTriangle, XCircle } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchJson } from '../api/apiClient';
import {
  Req3ProvideDeleteButtonCapabilityRecord,
  Req3ProvideDeleteButtonCapabilityCreatePayload,
  UserRole,
} from '../types/domain';
import { twMerge } from 'tailwind-merge';
import clsx from 'clsx';

export interface Req3ProvideDeleteButtonCapabilityViewProps {
  endpointPath?: string;
  activeRole?: UserRole;
  workspaceLocked?: boolean;
  // Additional props to identify the employee to delete
  employeeId?: string;
  employeeName?: string;
  tenantStatus?: 'ACTIVE' | 'SUSPENDED' | string;
}

const ALLOWED_DELETE_ROLES: UserRole[] = ['TENANT_ADMIN', 'HR_MANAGER'];

export const Req3ProvideDeleteButtonCapabilityView: React.FC<
  Req3ProvideDeleteButtonCapabilityViewProps
> = ({
  endpointPath = '/api/v1/employees',
  activeRole,
  workspaceLocked,
  employeeId,
  employeeName,
  tenantStatus,
}) => {
  const queryClient = useQueryClient();

  // Local UI state for confirmation modal and error display
  const [showConfirm, setShowConfirm] = useState(false);
  const [confirmationInput, setConfirmationInput] = useState('');
  const [deleteReason, setDeleteReason] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Determine if delete button should be disabled or hidden
  const isRoleAllowed = activeRole
    ? ALLOWED_DELETE_ROLES.includes(activeRole)
    : false;
  const isTenantSuspended = tenantStatus === 'SUSPENDED';
  const isDisabled = workspaceLocked || !isRoleAllowed || isTenantSuspended;

  // Handler to open confirmation modal
  const openConfirm = () => {
    setErrorMessage(null);
    setConfirmationInput('');
    setDeleteReason('');
    setShowConfirm(true);
  };

  // Handler to close confirmation modal
  const closeConfirm = () => {
    setShowConfirm(false);
    setErrorMessage(null);
    setConfirmationInput('');
    setDeleteReason('');
  };

  // Mutation to delete employee by ID
  const mutation = useMutation({
    mutationFn: async () => {
      if (!employeeId) {
        throw new Error('Employee ID is required for deletion');
      }
      // Generate Idempotency-Key for safe retries
      const idempotencyKey = crypto.randomUUID();

      // Call DELETE endpoint with activeRole passed in options
      return await fetchJson<void>(`${endpointPath}/${employeeId}`, {
        method: 'DELETE',
        activeRole,
        headers: {
          'Idempotency-Key': idempotencyKey,
        },
      });
    },
    onSuccess: () => {
      // Invalidate and remove employee caches
      queryClient.invalidateQueries(['employees']);
      queryClient.removeQueries(['employee', employeeId]);
      closeConfirm();
    },
    onError: (error: any) => {
      // Handle known HTTP errors with user-friendly messages
      if (error?.status === 403) {
        setErrorMessage(
          'Access denied: You do not have permission to delete this employee.'
        );
      } else if (error?.status === 409) {
        setErrorMessage(
          'Conflict: Employee cannot be deleted due to active payroll or shift lock.'
        );
      } else if (error?.status === 423) {
        setErrorMessage(
          'Tenant is suspended: Deletion is disabled while tenant is suspended.'
        );
      } else if (error?.message) {
        setErrorMessage(`Error: ${error.message}`);
      } else {
        setErrorMessage('An unexpected error occurred during deletion.');
      }
    },
  });

  // Confirm button enabled only if user types employee name exactly or provides a reason
  const isConfirmEnabled =
    (confirmationInput.trim() === employeeName) || deleteReason.trim().length > 0;

  if (!employeeId) {
    // No employee ID provided, render nothing
    return null;
  }

  if (!isRoleAllowed) {
    // Role not allowed to delete: hide button completely
    return null;
  }

  return (
    <>
      <button
        type="button"
        aria-label={`Delete employee ${employeeName ?? ''}`}
        disabled={isDisabled || mutation.isPending}
        onClick={openConfirm}
        className={twMerge(
          'inline-flex items-center justify-center rounded-md p-1 text-red-600 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed',
          clsx({
            'cursor-not-allowed': isDisabled || mutation.isPending,
          })
        )}
        title={
          isDisabled
            ? isTenantSuspended
              ? 'Delete disabled: Tenant is suspended'
              : workspaceLocked
              ? 'Delete disabled: Workspace is locked'
              : 'Delete disabled: Insufficient permissions'
            : 'Delete employee'
        }
      >
        <Trash2 className="h-5 w-5" />
      </button>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-confirmation-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-4"
        >
          <div className="max-w-md w-full rounded-lg bg-white p-6 shadow-lg">
            <h2
              id="delete-confirmation-title"
              className="text-lg font-semibold text-red-700 mb-4 flex items-center gap-2"
            >
              <AlertTriangle className="h-6 w-6" />
              Confirm Delete Employee
            </h2>
            <p className="mb-4 text-sm text-gray-700">
              You are about to archive (soft-delete) employee{' '}
              <strong>{employeeName}</strong>. This action preserves audit history
              and cannot be undone.
            </p>
            <p className="mb-2 text-sm text-gray-700">
              To confirm, please type the employee's full name exactly or provide a
              reason for deletion:
            </p>
            <input
              type="text"
              aria-label="Type employee name to confirm deletion"
              placeholder={employeeName ?? ''}
              value={confirmationInput}
              onChange={(e) => setConfirmationInput(e.target.value)}
              disabled={mutation.isPending}
              className="mb-3 w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
            />
            <textarea
              aria-label="Optional reason for deletion"
              placeholder="Or provide a reason for deletion (optional)"
              value={deleteReason}
              onChange={(e) => setDeleteReason(e.target.value)}
              disabled={mutation.isPending}
              rows={3}
              className="mb-3 w-full resize-none rounded border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
            />
            {errorMessage && (
              <div
                role="alert"
                className="mb-3 flex items-center gap-2 rounded bg-red-100 p-2 text-sm text-red-700"
              >
                <XCircle className="h-5 w-5 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={closeConfirm}
                disabled={mutation.isPending}
                className="rounded border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => mutation.mutate()}
                disabled={!isConfirmEnabled || mutation.isPending}
                className={twMerge(
                  'inline-flex items-center rounded bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed',
                  clsx({
                    'cursor-not-allowed': !isConfirmEnabled || mutation.isPending,
                  })
                )}
              >
                {mutation.isPending ? 'Deleting...' : 'Confirm Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tenant suspended banner if applicable */}
      {isTenantSuspended && (
        <div className="mt-2 flex items-center gap-2 rounded bg-yellow-100 p-2 text-yellow-800">
          <AlertTriangle className="h-5 w-5 flex-shrink-0" />
          <span>Tenant is suspended. Delete action is disabled.</span>
        </div>
      )}
    </>
  );
};

export default Req3ProvideDeleteButtonCapabilityView;