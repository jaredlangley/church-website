import type { ReactNode } from 'react';
import { requireActiveMember } from '@/modules/identity';
export const dynamic = 'force-dynamic';
export default async function AccountLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireActiveMember();
  return children;
}
