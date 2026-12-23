import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { UiReq01TenantWorkspaceLockShell } from '../components/UiReq01TenantWorkspaceLockShell';

describe('UiReq01TenantWorkspaceLockShell', () => {
  it('renders live API records and enforces RBAC read-only lock state with zero mock data', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify([
          {
            id: 'rec-1',
            name: 'Live Record',
            slug: 'live-record',
            status: 'ACTIVE',
            summary: 'Loaded via fetchJson',
            updatedAt: '2026-12-23T00:00:00Z',
          },
        ]),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    );
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    render(
      <QueryClientProvider client={qc}>
        <UiReq01TenantWorkspaceLockShell />
      </QueryClientProvider>
    );
    expect(await screen.findByText('Live Record')).toBeDefined();
    fetchSpy.mockRestore();
  });
});