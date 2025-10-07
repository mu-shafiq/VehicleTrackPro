
'use client'

import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import { Vehicle } from '@/lib/types'
import { Icon } from 'leaflet'
import React, { useEffect, useMemo } from 'react'

const vehicleIcon = new Icon({
  iconUrl: '/car-pin.svg',
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40]
})

const selectedVehicleIcon = new Icon({
    iconUrl: '/car-pin-selected.svg',
    iconSize: [50, 50],
    iconAnchor: [25, 50],
    popupAnchor: [0, -50]
})

const emergencyVehicleIcon = new Icon({
    iconUrl: '/car-pin-emergency.svg',
    iconSize: [40, 40],
    iconAnchor: [20, 40],
    popupAnchor: [0, -40]
})

interface MapUpdaterProps {
    center: { lat: number; lng: number };
}

function MapUpdater({ center }: MapUpdaterProps) {
    const map = useMap();
    useEffect(() => {
        if(center.lat && center.lng) {
            map.flyTo(center, 14, {
                animate: true,
                duration: 1
            });
        }
    }, [center, map]);
    return null;
}

interface MapProps {
    vehicles: Vehicle[];
    selectedVehicle: Vehicle | null;
}

const MapContent = ({ vehicles, selectedVehicle }: MapProps) => {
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
            {vehicles.map(vehicle => (
                <Marker 
                key={vehicle.id} 
                position={[vehicle.location.lat, vehicle.location.lng]}
                icon={vehicle.status === 'Emergency' ? emergencyVehicleIcon : selectedVehicle?.id === vehicle.id ? selectedVehicleIcon : vehicleIcon}
                >
                <Popup>
                    <div className="font-sans">
                    <div className="font-bold text-base mb-1">{vehicle.make} {vehicle.model}</div>
                    <div className="text-sm"><span className="font-semibold">Plate:</span> {vehicle.plateNumber}</div>
                    <div className="text-sm"><span className="font-semibold">Status:</span> {vehicle.status}</div>
                    </div>
                </Popup>
                </Marker>
            ))}
            <MapUpdater center={center} />
        </MapContainer>
    )
}

export default React.memo(MapContent);
