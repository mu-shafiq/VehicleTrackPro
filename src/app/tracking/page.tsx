// Using a client component to allow for state and interactivity
"use client";

import { useState, useMemo } from "react";
import dynamic from 'next/dynamic';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import type { Vehicle } from "@/lib/types";
import { useFirestore, useCollection } from "@/firebase";
import { collection } from "firebase/firestore";
import { MapContainer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// Dynamically import the MapContent component to ensure it's only client-side
const MapContent = dynamic(() => import('@/components/map'), { 
  ssr: false,
  loading: () => <Skeleton className="w-full h-full" />
});

export default function TrackingPage() {
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  const db = useFirestore();
  const vehiclesCollection = useMemo(() => (db ? collection(db, "vehicles") : null), [db]);
  const { data: vehicles, loading } = useCollection<Vehicle>(vehiclesCollection);

  const getStatusVariant = (status: Vehicle['status']) => {
    switch (status) {
        case 'Moving': return 'default';
        case 'Idle': return 'secondary';
        case 'Emergency': return 'destructive';
        default: return 'outline';
    }
  };

  const center = useMemo(() => {
    if (selectedVehicle) {
      return { lat: selectedVehicle.location.lat, lng: selectedVehicle.location.lng };
    }
    if (vehicles.length > 0) {
      // Default to the average location of all vehicles if no vehicle is selected
      const totalLat = vehicles.reduce((sum, v) => sum + v.location.lat, 0);
      const totalLng = vehicles.reduce((sum, v) => sum + v.location.lng, 0);
      return { lat: totalLat / vehicles.length, lng: totalLng / vehicles.length };
    }
    return { lat: 34.0522, lng: -118.2437 }; // Default center of LA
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
        <Card className="col-span-1 flex flex-col">
          <CardHeader>
            <CardTitle>Vehicles</CardTitle>
          </CardHeader>
          <CardContent className="flex-grow overflow-auto">
            {loading ? (
                <div className="space-y-2">
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                </div>
            ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vehicle</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {vehicles.map((vehicle) => (
                  <TableRow
                    key={vehicle.id}
                    className="cursor-pointer"
                    onClick={() => setSelectedVehicle(vehicle)}
                    data-state={selectedVehicle?.id === vehicle.id ? 'selected' : ''}
                  >
                    <TableCell className="font-medium">{vehicle.make} {vehicle.model}</TableCell>
                    <TableCell>
                       <Badge variant={getStatusVariant(vehicle.status)}>
                        {vehicle.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            )}
          </CardContent>
        </Card>

        <Card className="col-span-1 lg:col-span-2 relative overflow-hidden">
           <MapContainer center={center} zoom={12} scrollWheelZoom={true} style={{ height: '100%', width: '100%', backgroundColor: 'hsl(var(--card))' }}>
            <MapContent vehicles={vehicles} selectedVehicle={selectedVehicle} center={center} />
          </MapContainer>
        </Card>
      </div>
    </div>
  );
}
