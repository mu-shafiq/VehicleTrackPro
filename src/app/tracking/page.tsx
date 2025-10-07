
'use client';

import dynamic from 'next/dynamic';
import 'leaflet/dist/leaflet.css';
import TrackingContainer from '@/components/tracking-container';
import { Skeleton } from '@/components/ui/skeleton';
import { MapContainer, TileLayer } from 'react-leaflet';
import { useMemo, useState } from 'react';
import type { Vehicle } from '@/lib/types';
import { useFirestore, useCollection } from '@/firebase';
import { collection } from 'firebase/firestore';


const MapContent = dynamic(() => import('@/components/map'), {
  ssr: false,
  loading: () => <Skeleton className="w-full h-full" />,
});

export default function TrackingPage() {
  const db = useFirestore();
  const vehiclesCollection = useMemo(
    () => (db ? collection(db, 'vehicles') : null),
    [db]
  );
  const { data: vehicles, loading: vehiclesLoading } = useCollection<Vehicle>(vehiclesCollection);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  const center = useMemo(() => {
    if (selectedVehicle) {
      return {
        lat: selectedVehicle.location.lat,
        lng: selectedVehicle.location.lng,
      };
    }
    if (vehicles && vehicles.length > 0) {
      const totalLat = vehicles.reduce((sum, v) => sum + v.location.lat, 0);
      const totalLng = vehicles.reduce((sum, v) => sum + v.location.lng, 0);
      return { lat: totalLat / vehicles.length, lng: totalLng / vehicles.length };
    }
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
            vehicles={vehicles}
            loading={vehiclesLoading}
            selectedVehicle={selectedVehicle}
            setSelectedVehicle={setSelectedVehicle}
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
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              />
              <MapContent vehicles={vehicles} selectedVehicle={selectedVehicle} center={center} />
            </MapContainer>
        </div>
      </div>
    </div>
  );
}

