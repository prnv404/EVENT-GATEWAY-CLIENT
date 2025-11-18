'use client';

import { SourceDetail } from '@/components/dashboard/sources/source-detail';
import { use } from 'react';

export default function SourceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const sourceId = parseInt(id, 10);

  return <SourceDetail sourceId={sourceId} />;
}
