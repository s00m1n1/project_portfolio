'use client';

import { useSearchParams } from 'next/navigation';

export type Role = 'publisher' | 'frontend';

export function useRole(): Role {
  const params = useSearchParams();
  const role = params.get('role');
  return role === 'frontend' ? 'frontend' : 'publisher';
}
