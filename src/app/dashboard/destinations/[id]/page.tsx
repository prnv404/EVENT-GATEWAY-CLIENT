'use client';

import { DestinationDetail } from '@/components/dashboard/destinations/destination-detail';
import { use } from 'react';

export default function DestinationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const destinationId = parseInt(id, 10);

  return <DestinationDetail destinationId={destinationId} />;
}
