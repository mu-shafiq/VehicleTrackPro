
'use client';

import dynamic from 'next/dynamic';
import 'leaflet/dist/leaflet.css';
import TrackingContainer from '@/components/tracking-container';
import { Skeleton } from '@/components/ui/skeleton';

// Dynamically import the MapContent component to ensure it's only client-side
const MapContent = dynamic(() => import('@/components/map'), {
  ssr: false,
  loading: () => <Skeleton className="w-full h-full" />,
});

export default function TrackingPage() {
  return (
    <div className="flex flex-col gap-8">
      <section>
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Real-time Location Tracking
        </h1>
        <p className="text-muted-foreground">
          Live vehicle tracking with interactive map.
        </p>
      </section>
      <div className="grid h-[calc(100vh-14rem)] grid-cols-1 gap-6 lg:grid-cols-3">
        <TrackingContainer MapContent={MapContent} />
      </div>
    </div>
  );
}
