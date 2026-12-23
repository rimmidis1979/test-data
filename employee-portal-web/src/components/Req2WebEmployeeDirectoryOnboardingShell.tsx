import React, { useEffect, useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { twMerge } from 'tailwind-merge';
import clsx from 'clsx';
import { Plus, X, Loader2, AlertTriangle, CheckCircle, Lock } from 'lucide-react';

import { fetchJson } from '../api/apiClient';
import {
  Req2WebEmployeeDirectoryOnboardingShellRecord,
  Req2WebEmployeeDirectoryOnboardingShellCreatePayload,
  UserRole,
} from '../types/domain';

export interface Req2WebEmployeeDirectoryOnboardingShellProps {
  endpointPath?: string;
  activeRole?: UserRole;
  workspaceLocked?: boolean;
}

const employeeSchema = z.object({
  email: z.string().email({ message: 'Invalid email address' }),
  baseSalary: z
    .number({ invalid_type_error: 'Base salary must be a number' })
    .min(0, { message: 'Base salary must be >= 0' }),
});

type EmployeeFormData = z.infer<typeof employeeSchema>;

const STATUS_SUSPENDED = 'SUSPENDED';
const STATUS_PENDING_VERIFICATION = 'PENDING_VERIFICATION';

function isReadOnlyRole(role?: UserRole): boolean {
  return role === 'EMPLOYEE' || role === 'AUDITOR_READONLY';
}

export const Req2WebEmployeeDirectoryOnboardingShell: React.FC<
  Req2WebEmployeeDirectoryOnboardingShellProps
> = ({ endpointPath = '/api/v1/employees', activeRole = 'EMPLOYEE', workspaceLocked = false }) => {
  const queryClient = useQueryClient();

  // Tenant ID is required for all requests; assume tenantId=1 for demo (should be passed or derived in real app)
  // For demo, tenantId=1 is hardcoded; in real app, tenantId should come from auth context or props
  const tenantId = 1;

  // State to track tenantId changes for cache clearing
  const [currentTenantId, setCurrentTenantId] = useState(tenantId);

  // Clear query cache on tenant switch
  useEffect(() => {
    if (tenantId !== currentTenantId) {
      queryClient.clear();
      setCurrentTenantId(tenantId);
    }
  }, [tenantId, currentTenantId, queryClient]);

  // Fetch employees list
  const {
    data: employees,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery<Req2WebEmployeeDirectoryOnboardingShellRecord[]>({
    queryKey: ['employees', tenantId],
    queryFn: () =>
      fetchJson<Req2WebEmployeeDirectoryOnboardingShellRecord[]>(endpointPath, {
        method: 'GET',
        activeRole,
      }),
    gcTime: 5 * 60 * 1000, // 5 minutes cache garbage collection
  });

  // Detect if workspace is locked or role is read-only
  const readOnly = workspaceLocked || isReadOnlyRole(activeRole);

  // Detect if suspended banner should show (any employee with status SUSPENDED)
  const isSuspended = employees?.some((e) => e.status === STATUS_SUSPENDED) ?? false;

  // Form setup
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<EmployeeFormData>({
    resolver: zodResolver(employeeSchema),
    mode: 'onTouched',
  });

  // Mutation for creating employee
  const mutation = useMutation({
    mutationFn: (payload: Req2WebEmployeeDirectoryOnboardingShellCreatePayload) =>
      fetchJson<Req2WebEmployeeDirectoryOnboardingShellRecord>(endpointPath, {
        method: 'POST',
        body: JSON.stringify(payload),
        activeRole,
      }),
    onSuccess: () => {
      reset();
      refetch();
    },
  });

  // Handle form submit
  const onSubmit = (data: EmployeeFormData) => {
    if (readOnly) return;

    // Generate employeeCode EMP-YYYY-NNNN (NNNN is random 4 digit base36 uppercase)
    const now = new Date();
    const year = now.getFullYear();
    const randomPart = Math.floor(Math.random() * 1679616) // 36^4
      .toString(36)
      .toUpperCase()
      .padStart(4, '0');
    const employeeCode = `EMP-${year}-${randomPart}`;

    const payload: Req2WebEmployeeDirectoryOnboardingShellCreatePayload = {
      employeeCode,
      tenantId,
      email: data.email,
      baseSalary: data.baseSalary,
      status: STATUS_PENDING_VERIFICATION,
      isDeleted: false,
    };

    mutation.mutate(payload, {
      onError: (err: any) => {
        // Handle 409 Conflict for duplicate email inline error
        if (err?.status === 409) {
          setError('email', {
            type: 'conflict',
            message: 'Email already exists in this tenant',
          });
        } else {
          // Generic error fallback
          setError('email', {
            type: 'server',
            message: 'Failed to create employee. Please try again.',
          });
        }
      },
    });
  };

  // Render 403 Access Denied if role is EMPLOYEE and trying to access restricted mutation UI
  // Mutation buttons are hidden for readOnly roles, so no mutation UI for EMPLOYEE role
  // But if direct call to restricted route, we show 403 state (handled by backend, here we just show message if no data)
  if (isError) {
    if ((error as any)?.status === 403) {
      return (
        <div className="flex flex-col items-center justify-center p-8 text-red-700">
          <AlertTriangle className="w-12 h-12 mb-4" />
          <h2 className="text-2xl font-semibold mb-2">403 Access Denied</h2>
          <p>You do not have permission to view this resource.</p>
        </div>
      );
    }
    return (
      <div className="flex flex-col items-center justify-center p-8 text-red-700">
        <AlertTriangle className="w-12 h-12 mb-4 animate-pulse" />
        <h2 className="text-2xl font-semibold mb-2">Error loading employees</h2>
        <p>{(error as any)?.message ?? 'Unknown error'}</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-4 space-y-6">
      {/* Suspended read-only banner */}
      {isSuspended && (
        <div className="flex items-center space-x-2 bg-yellow-100 border border-yellow-400 text-yellow-800 px-4 py-2 rounded">
          <Lock className="w-5 h-5" />
          <span className="font-semibold">Workspace is suspended and read-only (423 Locked)</span>
        </div>
      )}

      {/* Employees List */}
      <section>
        <h1 className="text-3xl font-bold mb-4">Employee Directory</h1>

        {isLoading ? (
          <div className="flex items-center space-x-2 text-gray-600">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Loading employees...</span>
          </div>
        ) : employees && employees.length > 0 ? (
          <div className="overflow-x-auto border rounded shadow-sm">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Employee Code
                  </th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Base Salary
                  </th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {employees.map((emp) => (
                  <tr key={emp.id}>
                    <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{emp.employeeCode}</td>
                    <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{emp.email}</td>
                    <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">
                      {emp.baseSalary.toFixed(2)}
                    </td>
                    <td
                      className={twMerge(
                        'px-4 py-2 whitespace-nowrap text-sm font-semibold',
                        emp.status === STATUS_SUSPENDED
                          ? 'text-yellow-700'
                          : emp.status === STATUS_PENDING_VERIFICATION
                          ? 'text-blue-700'
                          : 'text-gray-700'
                      )}
                    >
                      {emp.status.replace(/_/g, ' ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-600">No employees found.</p>
        )}
      </section>

      {/* Onboarding Drawer */}
      {!readOnly && (
        <section className="border rounded p-4 shadow-sm max-w-md mx-auto">
          <h2 className="text-xl font-semibold mb-4 flex items-center space-x-2">
            <Plus className="w-5 h-5" />
            <span>Onboard New Employee</span>
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                {...register('email')}
                className={clsx(
                  'block w-full rounded-md border px-3 py-2 shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm',
                  errors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-300'
                )}
                disabled={mutation.isPending}
                aria-invalid={errors.email ? 'true' : 'false'}
                aria-describedby={errors.email ? 'email-error' : undefined}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-600" id="email-error" role="alert">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="baseSalary" className="block text-sm font-medium text-gray-700 mb-1">
                Base Salary
              </label>
              <input
                id="baseSalary"
                type="number"
                step="0.01"
                min={0}
                {...register('baseSalary', { valueAsNumber: true })}
                className={clsx(
                  'block w-full rounded-md border px-3 py-2 shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm',
                  errors.baseSalary ? 'border-red-500 focus:ring-red-500' : 'border-gray-300'
                )}
                disabled={mutation.isPending}
                aria-invalid={errors.baseSalary ? 'true' : 'false'}
                aria-describedby={errors.baseSalary ? 'baseSalary-error' : undefined}
              />
              {errors.baseSalary && (
                <p className="mt-1 text-xs text-red-600" id="baseSalary-error" role="alert">
                  {errors.baseSalary.message}
                </p>
              )}
            </div>

            <div className="flex justify-end space-x-2">
              <button
                type="submit"
                disabled={mutation.isPending}
                className={twMerge(
                  'inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed',
                  mutation.isPending && 'cursor-wait'
                )}
              >
                {mutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  'Submit'
                )}
              </button>
              <button
                type="button"
                onClick={() => reset()}
                disabled={mutation.isPending}
                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <X className="w-4 h-4 mr-1" />
                Reset
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Read-only indicator */}
      {readOnly && (
        <div className="flex items-center justify-center space-x-2 text-gray-500 italic text-sm">
          <Lock className="w-4 h-4" />
          <span>Read-only mode: mutations are disabled for your role or workspace state.</span>
        </div>
      )}
    </div>
  );
};

export default Req2WebEmployeeDirectoryOnboardingShell;