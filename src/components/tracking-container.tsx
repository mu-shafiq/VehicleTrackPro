
'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import type { Vehicle } from '@/lib/types';
import { useFirestore, useCollection } from '@/firebase';
import { collection } from 'firebase/firestore';

interface TrackingContainerProps {
  MapContent: React.ComponentType<any>;
}

export default function TrackingContainer({ MapContent }: TrackingContainerProps) {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  const db = useFirestore();
  const vehiclesCollection = useMemo(
    () => (db ? collection(db, 'vehicles') : null),
    [db]
  );
  const { data: fetchedVehicles, loading: vehiclesLoading } = useCollection<Vehicle>(vehiclesCollection);

  useEffect(() => {
    setVehicles(fetchedVehicles);
    setLoading(vehiclesLoading);
  }, [fetchedVehicles, vehiclesLoading, setVehicles, setLoading]);


  const getStatusVariant = (status: Vehicle['status']) => {
    switch (status) {
      case 'Moving':
        return 'default';
      case 'Idle':
        return 'secondary';
      case 'Emergency':
        return 'destructive';
      default:
        return 'outline';
    }
  };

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
    <>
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
                    data-state={
                      selectedVehicle?.id === vehicle.id ? 'selected' : ''
                    }
                  >
                    <TableCell className="font-medium">
                      {vehicle.make} {vehicle.model}
                    </TableCell>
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
      <div className="col-span-1 lg:col-span-2 relative overflow-hidden rounded-lg border bg-card text-card-foreground shadow-sm">
        <MapContent
          vehicles={vehicles}
          selectedVehicle={selectedVehicle}
          center={center}
        />
      </div>
    </>
  );
}
