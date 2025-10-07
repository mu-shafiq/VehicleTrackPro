
'use client';

import dynamic from 'next/dynamic';
import 'leaflet/dist/leaflet.css';
import { useMemo, useState } from 'react';
import type { Vehicle } from '@/lib/types';
import { useFirestore, useCollection } from '@/firebase';
import { collection } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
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


const Map = dynamic(() => import('@/components/map'), {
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
            {vehiclesLoading ? (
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
            <Map vehicles={vehicles} selectedVehicle={selectedVehicle} />
        </div>
      </div>
    </div>
  );
}

