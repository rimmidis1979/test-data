import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AlertTriangle, XCircle, CheckCircle } from 'lucide-react';
import { fetchJson } from '../api/apiClient';
import {
  Req8WebDeleteActionConfirmationModalErrorHRecord,
  Req8WebDeleteActionConfirmationModalErrorHCreatePayload,
  UserRole,
} from '../types/domain';
import { twMerge } from 'tailwind-merge';
import clsx from 'clsx';

export interface Req8WebDeleteActionConfirmationModalErrorHViewProps {
  endpointPath?: string;
  activeRole?: UserRole;
  workspaceLocked?: boolean;
}

const HTTP_STATUS_CONFLICT = 409;
const HTTP_STATUS_FORBIDDEN = 403;
const HTTP_STATUS_LOCKED = 423;

export const Req8WebDeleteActionConfirmationModalErrorHView: React.FC<
  Req8WebDeleteActionConfirmationModalErrorHViewProps
> = ({ endpointPath, activeRole, workspaceLocked }) => {
  const queryClient = useQueryClient();

  // Local UI state
  const [isOpen, setIsOpen] = useState(false);
  const [confirmationInput, setConfirmationInput] = useState('');
  const [explicitReason, setExplicitReason] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Guard: Only TENANT_ADMIN or HR_MANAGER can delete
  const canDelete =
    !workspaceLocked &&
    (activeRole === 'TENANT_ADMIN' || activeRole === 'HR_MANAGER');

  // Guard: endpointPath must be provided
  const employeeId = endpointPath?.split('/').pop();

  // Mutation: Delete employee soft-delete with idempotency key header
  const mutation = useMutation({
    mutationFn: async () => {
      if (!endpointPath) {
        throw new Error('Missing endpointPath for deletion');
      }
      if (!employeeId) {
        throw new Error('Invalid employee ID in endpointPath');
      }
      const idempotencyKey = crypto.randomUUID();
      const res = await fetchJson<null>(endpointPath, {
        method: 'DELETE',
        body: undefined,
        activeRole,
        headers: {
          'X-Tenant-ID': '', // Tenant ID header must be set by fetchJson internally or context
          'Idempotency-Key': idempotencyKey,
        },
      });
      return res;
    },
    onSuccess: () => {
      setSuccessMessage('Employee record archived successfully.');
      setErrorMessage(null);
      setIsOpen(false);
      // Invalidate and remove caches related to employees
      queryClient.invalidateQueries({ queryKey: ['employees'] });
      if (employeeId) {
        queryClient.removeQueries({ queryKey: ['employee', employeeId] });
      }
    },
    onError: (error: any) => {
      setSuccessMessage(null);
      if (error?.status === HTTP_STATUS_CONFLICT) {
        // 409 Conflict: Active payroll or shift lock
        setErrorMessage(
          'Cannot delete employee: active payroll or shift lock exists.'
        );
      } else if (error?.status === HTTP_STATUS_FORBIDDEN) {
        setErrorMessage('Access denied: insufficient permissions.');
      } else if (error?.status === HTTP_STATUS_LOCKED) {
        setErrorMessage(
          'Tenant is suspended. Deletion is disabled and workspace is locked.'
        );
      } else if (error?.message) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage('Unknown error occurred during deletion.');
      }
    },
  });

  // Confirmation validation: require exact typed confirmation or explicit reason
  const isConfirmValid =
    confirmationInput.trim().toLowerCase() === 'delete' ||
    explicitReason.trim().length > 0;

  // Handlers
  const openModal = () => {
    setIsOpen(true);
    setConfirmationInput('');
    setExplicitReason('');
    setErrorMessage(null);
    setSuccessMessage(null);
  };
  const closeModal = () => {
    if (!mutation.isPending) {
      setIsOpen(false);
      setErrorMessage(null);
      setSuccessMessage(null);
    }
  };
  const onConfirmDelete = () => {
    if (!isConfirmValid) return;
    mutation.mutate();
  };

  return (
    <>
      <button
        type="button"
        disabled={!canDelete || mutation.isPending}
        onClick={openModal}
        className={twMerge(
          'inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed',
          !canDelete && 'hidden'
        )}
        aria-label="Delete employee"
        title={
          !canDelete
            ? 'Delete action is disabled for your role or workspace is locked'
            : 'Delete employee record'
        }
      >
        <XCircle className="mr-1 h-4 w-4" aria-hidden="true" />
        Delete
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4"
        >
          <div className="bg-white rounded-lg shadow-xl max-w-lg w-full p-6 relative">
            <h2
              id="delete-modal-title"
              className="text-lg font-semibold text-red-700 flex items-center gap-2"
            >
              <AlertTriangle className="h-6 w-6" aria-hidden="true" />
              Confirm Archive Employee
            </h2>
            <p className="mt-2 text-sm text-gray-700">
              This action will archive (soft-delete) the employee record. Audit
              history will be preserved and the record will be removed from the
              active directory list.
            </p>

            {errorMessage && (
              <div
                role="alert"
                className="mt-4 flex items-center gap-2 rounded border border-red-400 bg-red-50 p-3 text-red-700"
              >
                <XCircle className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                <p className="text-sm">{errorMessage}</p>
              </div>
            )}

            {successMessage && (
              <div
                role="alert"
                className="mt-4 flex items-center gap-2 rounded border border-green-400 bg-green-50 p-3 text-green-700"
              >
                <CheckCircle
                  className="h-5 w-5 flex-shrink-0"
                  aria-hidden="true"
                />
                <p className="text-sm">{successMessage}</p>
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                onConfirmDelete();
              }}
              className="mt-4 space-y-4"
            >
              <div>
                <label
                  htmlFor="confirmationInput"
                  className="block text-sm font-medium text-gray-700"
                >
                  Type <code>delete</code> to confirm or provide a reason:
                </label>
                <input
                  id="confirmationInput"
                  name="confirmationInput"
                  type="text"
                  autoComplete="off"
                  value={confirmationInput}
                  onChange={(e) => setConfirmationInput(e.target.value)}
                  disabled={mutation.isPending}
                  className={twMerge(
                    'mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 sm:text-sm',
                    errorMessage ? 'border-red-500' : ''
                  )}
                  aria-describedby="confirmationHelp"
                />
                <p
                  id="confirmationHelp"
                  className="mt-1 text-xs text-gray-500"
                >
                  This prevents accidental deletion.
                </p>
              </div>

              <div>
                <label
                  htmlFor="explicitReason"
                  className="block text-sm font-medium text-gray-700"
                >
                  Or provide an explicit reason for deletion:
                </label>
                <textarea
                  id="explicitReason"
                  name="explicitReason"
                  rows={3}
                  value={explicitReason}
                  onChange={(e) => setExplicitReason(e.target.value)}
                  disabled={mutation.isPending}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 sm:text-sm"
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={mutation.isPending}
                  className="inline-flex justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!isConfirmValid || mutation.isPending}
                  className={clsx(
                    'inline-flex justify-center rounded-md border border-transparent bg-red-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
                    !isConfirmValid && 'opacity-50 cursor-not-allowed'
                  )}
                >
                  {mutation.isPending ? 'Deleting...' : 'Confirm Delete'}
                </button>
              </div>
            </form>

            <button
              type="button"
              onClick={closeModal}
              aria-label="Close modal"
              disabled={mutation.isPending}
              className="absolute top-3 right-3 rounded-md p-1 text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <XCircle className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Req8WebDeleteActionConfirmationModalErrorHView;