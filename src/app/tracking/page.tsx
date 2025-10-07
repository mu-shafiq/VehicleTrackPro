
'use client';

import { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import 'leaflet/dist/leaflet.css';
import { MapContainer } from 'react-leaflet';
import TrackingContainer from '@/components/tracking-container';
import type { Vehicle } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

// Dynamically import the MapContent component to ensure it's only client-side
const MapContent = dynamic(() => import('@/components/map'), {
  ssr: false,
  loading: () => <Skeleton className="w-full h-full" />,
});

export default function TrackingPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  const center = useMemo(() => {
    if (selectedVehicle) {
      return {
        lat: selectedVehicle.location.lat,
        lng: selectedVehicle.location.lng,
      };
    }
    if (vehicles.length > 0) {
      const totalLat = vehicles.reduce((sum, v) => sum + v.location.lat, 0);
      const totalLng = vehicles.reduce((sum, v) => sum + v.location.lng, 0);
      return { lat: totalLat / vehicles.length, lng: totalLng / vehicles.length };
    }
    // Default center (e.g., Los Angeles)
    return { lat: 34.0522, lng: -118.2437 };
  }, [selectedVehicle, vehicles]);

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
        <TrackingContainer
          setVehicles={setVehicles}
          setLoading={setLoading}
          loading={loading}
          vehicles={vehicles}
          setSelectedVehicle={setSelectedVehicle}
          selectedVehicle={selectedVehicle}
        />
        <div className="col-span-1 lg:col-span-2 relative overflow-hidden rounded-lg border bg-card text-card-foreground shadow-sm">
          <MapContainer
            center={center}
            zoom={12}
            scrollWheelZoom={true}
            style={{
              height: '100%',
              width: '100%',
              backgroundColor: 'hsl(var(--card))',
            }}
          >
            <MapContent
              vehicles={vehicles}
              selectedVehicle={selectedVehicle}
              center={center}
            />
          </MapContainer>
        </div>
      </div>
    </div>
  );
}
