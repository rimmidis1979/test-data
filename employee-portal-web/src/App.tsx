import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Lock, Unlock } from 'lucide-react';
import type { UserRole } from './types/domain';
import { Req2WebEmployeeDirectoryOnboardingShell } from './components/Req2WebEmployeeDirectoryOnboardingShell';
import { Req8WebDeleteActionConfirmationModalErrorHView } from './components/Req8WebDeleteActionConfirmationModalErrorHView';
import { Req3ProvideDeleteButtonCapabilityView } from './components/Req3ProvideDeleteButtonCapabilityView';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export const App: React.FC = () => {
  const [activeView, setActiveView] = useState<string>('Req3ProvideDeleteButtonCapabilityView');
  const [activeRole, setActiveRole] = useState<UserRole | undefined>('HR_MANAGER');
  const [workspaceLocked, setWorkspaceLocked] = useState<boolean>(false);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <nav className="bg-white border-b border-slate-200 px-6 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold tracking-tight text-slate-900">employee-portal-web</span>
            <div className="flex flex-wrap items-center gap-1">
              <button type="button" onClick={() => setActiveView('Req2WebEmployeeDirectoryOnboardingShell')} className={`px-3 py-1.5 text-xs font-medium rounded-md ${activeView === 'Req2WebEmployeeDirectoryOnboardingShell' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>Req2WebEmployeeDirectoryOnboardingShell</button>
              <button type="button" onClick={() => setActiveView('Req8WebDeleteActionConfirmationModalErrorHView')} className={`px-3 py-1.5 text-xs font-medium rounded-md ${activeView === 'Req8WebDeleteActionConfirmationModalErrorHView' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>Req8WebDeleteActionConfirmationModalErrorHView</button>
              <button type="button" onClick={() => setActiveView('Req3ProvideDeleteButtonCapabilityView')} className={`px-3 py-1.5 text-xs font-medium rounded-md ${activeView === 'Req3ProvideDeleteButtonCapabilityView' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>Req3ProvideDeleteButtonCapabilityView</button>
            </div>
          </div>
          <div className="flex items-center gap-2.5 text-xs">
            <label className="flex items-center gap-1.5 text-slate-600">
              <span>Role:</span>
              <select
                aria-label="RBAC Role"
                value={activeRole || ''}
                onChange={(e) => setActiveRole(e.target.value as UserRole)}
                className="px-2 py-1 border border-slate-300 rounded bg-white font-mono text-xs"
              >
                <option value="HR_MANAGER">HR_MANAGER</option>
                <option value="TENANT_ADMIN">TENANT_ADMIN</option>
                <option value="LINE_MANAGER">LINE_MANAGER</option>
                <option value="PLATFORM_SUPER_ADMIN">PLATFORM_SUPER_ADMIN</option>
                <option value="EMPLOYEE">EMPLOYEE</option>
              </select>
            </label>
            <button
              type="button"
              onClick={() => setWorkspaceLocked((prev) => !prev)}
              className={`px-2.5 py-1 rounded border font-medium inline-flex items-center gap-1 ${
                workspaceLocked
                  ? 'bg-amber-100 border-amber-300 text-amber-900'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {workspaceLocked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
              <span>{workspaceLocked ? 'Locked (Read-Only)' : 'Unlocked'}</span>
            </button>
          </div>
        </nav>
        <main>
          {activeView === 'Req2WebEmployeeDirectoryOnboardingShell' && <Req2WebEmployeeDirectoryOnboardingShell activeRole={activeRole} workspaceLocked={workspaceLocked} />}
          {activeView === 'Req8WebDeleteActionConfirmationModalErrorHView' && <Req8WebDeleteActionConfirmationModalErrorHView activeRole={activeRole} workspaceLocked={workspaceLocked} />}
          {activeView === 'Req3ProvideDeleteButtonCapabilityView' && <Req3ProvideDeleteButtonCapabilityView activeRole={activeRole} workspaceLocked={workspaceLocked} />}
        </main>
      </div>
    </QueryClientProvider>
  );
};

export default App;