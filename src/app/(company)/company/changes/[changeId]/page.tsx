import { notFound } from 'next/navigation';
import { PremiumChangeDetail } from '@/components/company/PremiumChangeDetail';
import { companyRepository } from '@/modules/company';
export function generateStaticParams() {
  return companyRepository
    .getLatestChanges(100)
    .map((change) => ({ changeId: change.id }));
}
export default async function ChangePage({
  params,
}: {
  params: Promise<{ changeId: string }>;
}) {
  const { changeId } = await params;
  const change = companyRepository.getChange(changeId);
  if (!change) notFound();
  return <PremiumChangeDetail change={change} />;
}
