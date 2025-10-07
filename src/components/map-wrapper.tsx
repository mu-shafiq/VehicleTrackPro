'use client';

import { MapContainer } from 'react-leaflet';
import type { Vehicle } from '@/lib/types';
import MapContent from './map';
import { useMemo } from 'react';

interface MapWrapperProps {
    vehicles: Vehicle[];
    selectedVehicle: Vehicle | null;
}

export function MapWrapper({ vehicles, selectedVehicle }: MapWrapperProps) {
    const center = useMemo(() => {
        if (vehicles && vehicles.length > 0) {
            const totalLat = vehicles.reduce((sum, v) => sum + v.location.lat, 0);
            const totalLng = vehicles.reduce((sum, v) => sum + v.location.lng, 0);
            return { lat: totalLat / vehicles.length, lng: totalLng / vehicles.length };
        }
        return { lat: 34.0522, lng: -118.2437 };
    }, [vehicles]);

    return (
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
            <MapContent vehicles={vehicles} selectedVehicle={selectedVehicle} />
        </MapContainer>
    )
}
