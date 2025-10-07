
'use client';

import { MapContainer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import TrackingContainer from '@/components/tracking-container';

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
      <TrackingContainer />
    </div>
  );
}
