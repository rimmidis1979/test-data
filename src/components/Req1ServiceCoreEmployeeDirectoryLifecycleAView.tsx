import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { PlusCircle, Loader2, CheckCircle, XCircle, Lock } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import clsx from 'clsx';
import { tailwindMerge } from 'tailwind-merge';

import { fetchJson } from '../api/apiClient';
import {
  Req1ServiceCoreEmployeeDirectoryLifecycleARecord,
  Req1ServiceCoreEmployeeDirectoryLifecycleACreatePayload,
  UserRole,
} from '../types/domain';

export interface Req1ServiceCoreEmployeeDirectoryLifecycleAViewProps {
  endpointPath?: string;
  activeRole?: UserRole;
  workspaceLocked?: boolean;
}

const employeeCreateSchema = z.object({
  email: z.string().email({ message: 'Invalid email address' }),
  firstName: z.string().min(1, { message: 'First name is required' }),
  lastName: z.string().min(1, { message: 'Last name is required' }),
  baseSalary: z
    .number({ invalid_type_error: 'Base salary must be a number' })
    .min(0, { message: 'Base salary must be >= 0' }),
});

type EmployeeCreateFormData = z.infer<typeof employeeCreateSchema>;

const STATUS_LABELS: Record<
  Req1ServiceCoreEmployeeDirectoryLifecycleARecord['status'],
  string
> = {
  PENDING_VERIFICATION: 'Pending Verification',
  ACTIVE: 'Active',
  ON_LEAVE: 'On Leave',
  SUSPENDED: 'Suspended',
  TERMINATED: 'Terminated',
};

const STATUS_COLORS: Record<
  Req1ServiceCoreEmployeeDirectoryLifecycleARecord['status'],
  string
> = {
  PENDING_VERIFICATION: 'text-yellow-600 bg-yellow-100',
  ACTIVE: 'text-green-700 bg-green-100',
  ON_LEAVE: 'text-blue-700 bg-blue-100',
  SUSPENDED: 'text-orange-700 bg-orange-100',
  TERMINATED: 'text-red-700 bg-red-100',
};

const READONLY_ROLES: UserRole[] = ['EMPLOYEE', 'AUDITOR_READONLY'];

export const Req1ServiceCoreEmployeeDirectoryLifecycleAView: React.FC<
  Req1ServiceCoreEmployeeDirectoryLifecycleAViewProps
> = ({
  endpointPath = '/api/v1/employees',
  activeRole = 'EMPLOYEE',
  workspaceLocked = false,
}) => {
  const queryClient = useQueryClient();

  // Determine if user can write
  const isReadOnly =
    workspaceLocked || READONLY_ROLES.includes(activeRole) || !activeRole;

  // Fetch employees list
  const employeesQuery = useQuery({
    queryKey: ['employees', endpointPath],
    queryFn: () =>
      fetchJson<Req1ServiceCoreEmployeeDirectoryLifecycleARecord[]>(endpointPath, {
        method: 'GET',
        body: undefined,
        activeRole,
      }),
    staleTime: 1000 * 60 * 5, // 5 minutes cache
  });

  // Mutation to create employee
  const createEmployeeMutation = useMutation({
    mutationFn: (payload: Req1ServiceCoreEmployeeDirectoryLifecycleACreatePayload) =>
      fetchJson<Req1ServiceCoreEmployeeDirectoryLifecycleARecord>(endpointPath, {
        method: 'POST',
        body: JSON.stringify(payload),
        activeRole,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employees', endpointPath] });
      reset();
    },
  });

  // Mutation to patch employee status
  const patchStatusMutation = useMutation({
    mutationFn: ({
      id,
      status,
    }: {
      id: number;
      status: Req1ServiceCoreEmployeeDirectoryLifecycleARecord['status'];
    }) =>
      fetchJson<Req1ServiceCoreEmployeeDirectoryLifecycleARecord>(
        `${endpointPath}/${id}/status`,
        {
          method: 'PATCH',
          body: JSON.stringify({ status }),
          activeRole,
        }
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employees', endpointPath] });
    },
  });

  // React Hook Form for create employee
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EmployeeCreateFormData>({
    resolver: zodResolver(employeeCreateSchema),
    mode: 'onTouched',
  });

  // On submit create employee
  const onSubmit = (data: EmployeeCreateFormData) => {
    if (isReadOnly) return;
    // Generate employeeCode format EMP-YYYY-NNNN is backend responsibility,
    // frontend sends email, firstName, lastName, baseSalary, tenantId=1 (fixed)
    const payload: Req1ServiceCoreEmployeeDirectoryLifecycleACreatePayload = {
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      baseSalary: data.baseSalary,
      tenantId: 1,
    };
    createEmployeeMutation.mutate(payload);
  };

  // Handle status change
  const onChangeStatus = (
    id: number,
    newStatus: Req1ServiceCoreEmployeeDirectoryLifecycleARecord['status']
  ) => {
    if (isReadOnly) return;
    patchStatusMutation.mutate({ id, status: newStatus });
  };

  return (
    <div className="max-w-7xl mx-auto p-4">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">
          Employee Directory
        </h1>
        {isReadOnly && (
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Lock className="w-5 h-5" />
            <span>Read-only mode</span>
          </div>
        )}
      </header>

      {/* Create Employee Form */}
      {!isReadOnly && (
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mb-8 rounded border border-gray-300 p-4 shadow-sm bg-white"
          noValidate
          aria-label="Create new employee form"
        >
          <h2 className="text-lg font-medium mb-4 text-gray-800">
            Add New Employee
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                {...register('email')}
                className={tailwindMerge(
                  'block w-full rounded-md border px-3 py-2 shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm',
                  errors.email
                    ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
                    : 'border-gray-300'
                )}
                aria-invalid={errors.email ? 'true' : 'false'}
                aria-describedby={errors.email ? 'email-error' : undefined}
                disabled={isSubmitting || createEmployeeMutation.isPending}
              />
              {errors.email && (
                <p
                  className="mt-1 text-xs text-red-600"
                  role="alert"
                  id="email-error"
                >
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="firstName"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                First Name
              </label>
              <input
                id="firstName"
                type="text"
                {...register('firstName')}
                className={tailwindMerge(
                  'block w-full rounded-md border px-3 py-2 shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm',
                  errors.firstName
                    ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
                    : 'border-gray-300'
                )}
                aria-invalid={errors.firstName ? 'true' : 'false'}
                aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                disabled={isSubmitting || createEmployeeMutation.isPending}
              />
              {errors.firstName && (
                <p
                  className="mt-1 text-xs text-red-600"
                  role="alert"
                  id="firstName-error"
                >
                  {errors.firstName.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="lastName"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Last Name
              </label>
              <input
                id="lastName"
                type="text"
                {...register('lastName')}
                className={tailwindMerge(
                  'block w-full rounded-md border px-3 py-2 shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm',
                  errors.lastName
                    ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
                    : 'border-gray-300'
                )}
                aria-invalid={errors.lastName ? 'true' : 'false'}
                aria-describedby={errors.lastName ? 'lastName-error' : undefined}
                disabled={isSubmitting || createEmployeeMutation.isPending}
              />
              {errors.lastName && (
                <p
                  className="mt-1 text-xs text-red-600"
                  role="alert"
                  id="lastName-error"
                >
                  {errors.lastName.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="baseSalary"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Base Salary
              </label>
              <input
                id="baseSalary"
                type="number"
                step="0.01"
                min="0"
                {...register('baseSalary', { valueAsNumber: true })}
                className={tailwindMerge(
                  'block w-full rounded-md border px-3 py-2 shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm',
                  errors.baseSalary
                    ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
                    : 'border-gray-300'
                )}
                aria-invalid={errors.baseSalary ? 'true' : 'false'}
                aria-describedby={errors.baseSalary ? 'baseSalary-error' : undefined}
                disabled={isSubmitting || createEmployeeMutation.isPending}
              />
              {errors.baseSalary && (
                <p
                  className="mt-1 text-xs text-red-600"
                  role="alert"
                  id="baseSalary-error"
                >
                  {errors.baseSalary.message}
                </p>
              )}
            </div>
          </div>

          <div className="mt-4 flex items-center space-x-2">
            <button
              type="submit"
              disabled={isSubmitting || createEmployeeMutation.isPending}
              className={clsx(
                'inline-flex items-center rounded bg-indigo-600 px-4 py-2 text-white text-sm font-semibold shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
                isSubmitting || createEmployeeMutation.isPending
                  ? 'cursor-wait'
                  : ''
              )}
            >
              {createEmployeeMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <PlusCircle className="mr-2 h-5 w-5" />
                  Add Employee
                </>
              )}
            </button>
            {createEmployeeMutation.isError && (
              <p className="text-sm text-red-600" role="alert">
                {(createEmployeeMutation.error as any)?.message ||
                  'Failed to create employee.'}
              </p>
            )}
          </div>
        </form>
      )}

      {/* Employees Table */}
      <section aria-label="Employee list">
        {employeesQuery.isPending ? (
          <div className="flex justify-center py-10">
            <Loader2 className="h-8 w-8 animate-spin text-gray-500" />
          </div>
        ) : employeesQuery.isError ? (
          <div className="text-center text-red-600 py-10" role="alert">
            Failed to load employees.{' '}
            <button
              onClick={() => employeesQuery.refetch()}
              className="underline hover:text-red-800"
              type="button"
            >
              Retry
            </button>
          </div>
        ) : employeesQuery.data && employeesQuery.data.length === 0 ? (
          <div className="text-center text-gray-600 py-10">No employees found.</div>
        ) : (
          <div className="overflow-x-auto rounded border border-gray-300 shadow-sm bg-white">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th
                    scope="col"
                    className="whitespace-nowrap px-4 py-3 text-left font-semibold text-gray-700"
                  >
                    Employee Code
                  </th>
                  <th
                    scope="col"
                    className="whitespace-nowrap px-4 py-3 text-left font-semibold text-gray-700"
                  >
                    Name
                  </th>
                  <th
                    scope="col"
                    className="whitespace-nowrap px-4 py-3 text-left font-semibold text-gray-700"
                  >
                    Email
                  </th>
                  <th
                    scope="col"
                    className="whitespace-nowrap px-4 py-3 text-right font-semibold text-gray-700"
                  >
                    Base Salary
                  </th>
                  <th
                    scope="col"
                    className="whitespace-nowrap px-4 py-3 text-left font-semibold text-gray-700"
                  >
                    Status
                  </th>
                  {!isReadOnly && (
                    <th
                      scope="col"
                      className="whitespace-nowrap px-4 py-3 text-center font-semibold text-gray-700"
                    >
                      Actions
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {employeesQuery.data?.map((emp) => (
                  <tr
                    key={emp.id}
                    className={emp.isDeleted ? 'opacity-50 italic' : undefined}
                  >
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-gray-900">
                      {emp.employeeCode}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-gray-900">
                      {emp.firstName} {emp.lastName}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-gray-700">
                      {emp.email}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right font-mono text-gray-900">
                      {emp.baseSalary.toFixed(2)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <span
                        className={clsx(
                          'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
                          STATUS_COLORS[emp.status]
                        )}
                      >
                        {STATUS_LABELS[emp.status]}
                      </span>
                    </td>
                    {!isReadOnly && (
                      <td className="whitespace-nowrap px-4 py-3 text-center">
                        <select
                          aria-label={`Change status for employee ${emp.employeeCode}`}
                          className="rounded border border-gray-300 bg-white py-1 px-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                          value={emp.status}
                          onChange={(e) =>
                            onChangeStatus(
                              emp.id,
                              e.target.value as Req1ServiceCoreEmployeeDirectoryLifecycleARecord['status']
                            )
                          }
                          disabled={patchStatusMutation.isPending}
                        >
                          {Object.entries(STATUS_LABELS).map(([key, label]) => (
                            <option key={key} value={key}>
                              {label}
                            </option>
                          ))}
                        </select>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};

export default Req1ServiceCoreEmployeeDirectoryLifecycleAView;