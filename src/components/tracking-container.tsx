
'use client';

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

interface TrackingContainerProps {
    vehicles: Vehicle[];
    loading: boolean;
    selectedVehicle: Vehicle | null;
    setSelectedVehicle: (vehicle: Vehicle | null) => void;
}

export default function TrackingContainer({ vehicles, loading, selectedVehicle, setSelectedVehicle }: TrackingContainerProps) {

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
  );
}
