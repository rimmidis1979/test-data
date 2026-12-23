import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Lock, Unlock } from 'lucide-react';
import type { UserRole } from './types/domain';
import { UiReq01TenantWorkspaceLockShell } from './components/UiReq01TenantWorkspaceLockShell';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export const App: React.FC = () => {
  const [activeView, setActiveView] = useState<string>('UiReq01TenantWorkspaceLockShell');
  const [activeRole, setActiveRole] = useState<UserRole>('PLATFORM_ADMIN');
  const [workspaceLocked, setWorkspaceLocked] = useState<boolean>(false);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <nav className="bg-white border-b border-slate-200 px-6 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold tracking-tight text-slate-900">portal-verify-web</span>
            <div className="flex items-center gap-1">
              <button type="button" onClick={() => setActiveView('UiReq01TenantWorkspaceLockShell')} className={`px-3 py-1.5 text-xs font-medium rounded-md ${activeView === 'UiReq01TenantWorkspaceLockShell' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>UiReq01TenantWorkspaceLockShell</button>
            </div>
          </div>
          <div className="flex items-center gap-2.5 text-xs">
            <label className="flex items-center gap-1.5 text-slate-600">
              <span>RBAC Role:</span>
              <select
                aria-label="RBAC Role"
                value={activeRole}
                onChange={(e) => setActiveRole(e.target.value as UserRole)}
                className="px-2 py-1 border border-slate-300 rounded bg-white font-mono text-xs"
              >
                <option value="PLATFORM_ADMIN">PLATFORM_ADMIN</option>
                <option value="TENANT_ADMIN">TENANT_ADMIN</option>
                <option value="HR_MANAGER">HR_MANAGER</option>
                <option value="AUDITOR_READONLY">AUDITOR_READONLY</option>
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
          {activeView === 'UiReq01TenantWorkspaceLockShell' && <UiReq01TenantWorkspaceLockShell activeRole={activeRole} workspaceLocked={workspaceLocked} />}
        </main>
      </div>
    </QueryClientProvider>
  );
};

export default App;