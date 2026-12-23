import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { PlusCircle, XCircle, CheckCircle, Loader2, Lock } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import clsx from 'clsx';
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

const onboardingSchema = z.object({
  employeeCode: z.string().min(1, 'Employee code is required'),
  fullName: z.string().min(1, 'Full name is required'),
  email: z.string().email('Invalid email address'),
  jobTitle: z.string().min(1, 'Job title is required'),
  department: z.string().min(1, 'Department is required'),
});

type OnboardingFormData = z.infer<typeof onboardingSchema>;

const READONLY_ROLES = new Set<UserRole>(['EMPLOYEE', 'AUDITOR_READONLY']);

export const Req2WebEmployeeDirectoryOnboardingShell: React.FC<
  Req2WebEmployeeDirectoryOnboardingShellProps
> = ({ endpointPath = '/api/v1/req-2-web-employee-directory-onboarding-shells', activeRole, workspaceLocked }) => {
  const queryClient = useQueryClient();

  // Determine if user has write permissions
  const isReadOnly = workspaceLocked || (activeRole ? READONLY_ROLES.has(activeRole) : true);

  // Fetch employee directory list
  const {
    data: employees,
    isFetching,
    isError,
    error,
    refetch,
  } = useQuery<Req2WebEmployeeDirectoryOnboardingShellRecord[]>({
    queryKey: ['employeeDirectory', endpointPath, activeRole],
    queryFn: () =>
      fetchJson<Req2WebEmployeeDirectoryOnboardingShellRecord[]>(endpointPath, {
        method: 'GET',
        activeRole,
      }),
    staleTime: 1000 * 60 * 5, // 5 minutes cache
    cacheTime: 1000 * 60 * 10,
  });

  // Mutation for creating new employee onboarding record
  const mutation = useMutation({
    mutationFn: (payload: Req2WebEmployeeDirectoryOnboardingShellCreatePayload) =>
      fetchJson<Req2WebEmployeeDirectoryOnboardingShellRecord>(endpointPath, {
        method: 'POST',
        body: JSON.stringify(payload),
        activeRole,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employeeDirectory', endpointPath, activeRole] });
      reset();
    },
  });

  // React Hook Form setup
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<OnboardingFormData>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      employeeCode: `EMP-${Date.now().toString(36).toUpperCase()}`,
      fullName: '',
      email: '',
      jobTitle: '',
      department: '',
    },
  });

  // Submit handler
  const onSubmit = async (data: OnboardingFormData) => {
    if (isReadOnly) return;
    try {
      await mutation.mutateAsync({
        employeeCode: data.employeeCode,
        fullName: data.fullName,
        email: data.email,
        jobTitle: data.jobTitle,
        department: data.department,
        tenantId: 1, // tenantId must be valid and non-zero; adjust as needed
      });
    } catch (err: any) {
      // Handle 409 Conflict for duplicate email
      if (err?.status === 409) {
        setError('email', {
          type: 'conflict',
          message: 'Email already exists. Please use a different email.',
        });
      } else {
        // Generic error handling could be enhanced here
        setError('email', {
          type: 'manual',
          message: 'Submission failed. Please try again.',
        });
      }
    }
  };

  // Render read-only banner if workspace locked or role is read-only
  const renderReadOnlyBanner = () => {
    if (!isReadOnly) return null;
    return (
      <div className="flex items-center gap-2 bg-yellow-100 border border-yellow-400 text-yellow-800 px-4 py-2 rounded mb-4">
        <Lock className="w-5 h-5" aria-hidden="true" />
        <span className="text-sm font-semibold">Read-only mode: Editing is disabled.</span>
      </div>
    );
  };

  // Render loading state
  if (isFetching) {
    return (
      <div className="flex justify-center items-center p-8">
        <Loader2 className="animate-spin w-8 h-8 text-gray-500" aria-label="Loading" />
      </div>
    );
  }

  // Render error state
  if (isError) {
    return (
      <div className="p-8 text-center text-red-600" role="alert">
        <XCircle className="mx-auto mb-2 w-10 h-10" aria-hidden="true" />
        <p>Failed to load employee directory. Please try again later.</p>
        <button
          type="button"
          onClick={() => refetch()}
          className="mt-4 inline-flex items-center gap-2 rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
        >
          Retry
        </button>
      </div>
    );
  }

  // Render empty state
  const isEmpty = !employees || employees.length === 0;

  return (
    <section className="max-w-4xl mx-auto p-4">
      {renderReadOnlyBanner()}

      <header className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold text-gray-900">Employee Directory</h2>
        {!isReadOnly && (
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-1 rounded bg-blue-600 px-3 py-1.5 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Reset onboarding form"
          >
            <XCircle className="w-5 h-5" aria-hidden="true" />
            Reset Form
          </button>
        )}
      </header>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mb-8 space-y-4 border border-gray-200 rounded p-4 shadow-sm bg-white"
        noValidate
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="employeeCode" className="block text-sm font-medium text-gray-700">
              Employee Code
            </label>
            <input
              id="employeeCode"
              type="text"
              {...register('employeeCode')}
              disabled={isReadOnly || mutation.isPending}
              className={clsx(
                'mt-1 block w-full rounded border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
                errors.employeeCode ? 'border-red-500' : 'border-gray-300',
                isReadOnly && 'bg-gray-100 cursor-not-allowed'
              )}
              aria-invalid={errors.employeeCode ? 'true' : 'false'}
              aria-describedby={errors.employeeCode ? 'employeeCode-error' : undefined}
              autoComplete="off"
            />
            {errors.employeeCode && (
              <p className="mt-1 text-xs text-red-600" id="employeeCode-error" role="alert">
                {errors.employeeCode.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              {...register('fullName')}
              disabled={isReadOnly || mutation.isPending}
              className={clsx(
                'mt-1 block w-full rounded border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
                errors.fullName ? 'border-red-500' : 'border-gray-300',
                isReadOnly && 'bg-gray-100 cursor-not-allowed'
              )}
              aria-invalid={errors.fullName ? 'true' : 'false'}
              aria-describedby={errors.fullName ? 'fullName-error' : undefined}
              autoComplete="off"
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-red-600" id="fullName-error" role="alert">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              {...register('email')}
              disabled={isReadOnly || mutation.isPending}
              className={clsx(
                'mt-1 block w-full rounded border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
                errors.email ? 'border-red-500' : 'border-gray-300',
                isReadOnly && 'bg-gray-100 cursor-not-allowed'
              )}
              aria-invalid={errors.email ? 'true' : 'false'}
              aria-describedby={errors.email ? 'email-error' : undefined}
              autoComplete="off"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-600" id="email-error" role="alert">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="jobTitle" className="block text-sm font-medium text-gray-700">
              Job Title
            </label>
            <input
              id="jobTitle"
              type="text"
              {...register('jobTitle')}
              disabled={isReadOnly || mutation.isPending}
              className={clsx(
                'mt-1 block w-full rounded border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
                errors.jobTitle ? 'border-red-500' : 'border-gray-300',
                isReadOnly && 'bg-gray-100 cursor-not-allowed'
              )}
              aria-invalid={errors.jobTitle ? 'true' : 'false'}
              aria-describedby={errors.jobTitle ? 'jobTitle-error' : undefined}
              autoComplete="off"
            />
            {errors.jobTitle && (
              <p className="mt-1 text-xs text-red-600" id="jobTitle-error" role="alert">
                {errors.jobTitle.message}
              </p>
            )}
          </div>

          <div className="md:col-span-2">
            <label htmlFor="department" className="block text-sm font-medium text-gray-700">
              Department
            </label>
            <input
              id="department"
              type="text"
              {...register('department')}
              disabled={isReadOnly || mutation.isPending}
              className={clsx(
                'mt-1 block w-full rounded border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
                errors.department ? 'border-red-500' : 'border-gray-300',
                isReadOnly && 'bg-gray-100 cursor-not-allowed'
              )}
              aria-invalid={errors.department ? 'true' : 'false'}
              aria-describedby={errors.department ? 'department-error' : undefined}
              autoComplete="off"
            />
            {errors.department && (
              <p className="mt-1 text-xs text-red-600" id="department-error" role="alert">
                {errors.department.message}
              </p>
            )}
          </div>
        </div>

        {!isReadOnly && (
          <button
            type="submit"
            disabled={mutation.isPending || isSubmitting}
            className={clsx(
              'inline-flex items-center gap-2 rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed',
              mutation.isPending && 'cursor-wait'
            )}
          >
            {mutation.isPending ? (
              <Loader2 className="animate-spin w-5 h-5" aria-hidden="true" />
            ) : (
              <PlusCircle className="w-5 h-5" aria-hidden="true" />
            )}
            Add Employee
          </button>
        )}
      </form>

      <div className="overflow-x-auto rounded border border-gray-200 shadow-sm bg-white">
        {isEmpty ? (
          <div className="p-8 text-center text-gray-500">No employees found.</div>
        ) : (
          <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold text-gray-700">
                  Employee Code
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-gray-700">
                  Full Name
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-gray-700">
                  Email
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-gray-700">
                  Job Title
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-gray-700">
                  Department
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {employees!.map((emp) => (
                <tr key={emp.employeeCode} className="hover:bg-gray-50">
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-gray-900">{emp.employeeCode}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-gray-900">{emp.fullName}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-gray-700">{emp.email}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-gray-700">{emp.jobTitle}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-gray-700">{emp.department}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
};

export default Req2WebEmployeeDirectoryOnboardingShell;