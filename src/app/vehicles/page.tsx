
'use client';

import { useState } from 'react';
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { Vehicle } from "@/lib/types";
import { useFirestore, useCollection } from '@/firebase';
import { collection } from 'firebase/firestore';
import { useMemo } from 'react';
import { AddVehicleForm } from '@/components/add-vehicle-form';

export default function VehiclesPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const db = useFirestore();

  const vehiclesCollection = useMemo(
    () => (db ? collection(db, 'vehicles') : null),
    [db]
  );
  const { data: vehicles, loading } = useCollection<Vehicle>(vehiclesCollection);

  const movingVehicles = useMemo(() => vehicles.filter((v) => v.status === "Moving"), [vehicles]);
  const idleVehicles = useMemo(() => vehicles.filter((v) => v.status === "Idle"), [vehicles]);
  const emergencyVehicles = useMemo(() => vehicles.filter((v) => v.status === "Emergency"), [vehicles]);


  return (
    <div className="flex flex-col gap-8">
      <section>
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Vehicle Registration
        </h1>
        <p className="text-muted-foreground">
          Register and manage vehicles with necessary details and documentation.
        </p>
      </section>

      <Tabs defaultValue="all">
        <div className="flex items-center">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="moving">Moving</TabsTrigger>
            <TabsTrigger value="idle">Idle</TabsTrigger>
            <TabsTrigger value="emergency">Emergency</TabsTrigger>
          </TabsList>
          <div className="ml-auto">
             <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button>Add New Vehicle</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Add New Vehicle</DialogTitle>
                  <DialogDescription>
                    Fill in the details below to register a new vehicle in the fleet.
                  </DialogDescription>
                </DialogHeader>
                <AddVehicleForm db={db} setOpen={setIsDialogOpen} />
              </DialogContent>
            </Dialog>
          </div>
        </div>
        <TabsContent value="all">
          <VehicleTable vehicles={vehicles} loading={loading} />
        </TabsContent>
        <TabsContent value="moving">
          <VehicleTable vehicles={movingVehicles} loading={loading} />
        </TabsContent>
        <TabsContent value="idle">
          <VehicleTable vehicles={idleVehicles} loading={loading} />
        </TabsContent>
        <TabsContent value="emergency">
          <VehicleTable vehicles={emergencyVehicles} loading={loading} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function VehicleTable({ vehicles, loading }: { vehicles: Vehicle[]; loading: boolean }) {
    const getBadgeVariant = (status: string) => {
        switch (status) {
            case 'Moving': return 'default';
            case 'Idle': return 'secondary';
            case 'Emergency': return 'destructive';
            default: return 'outline';
        }
    }
  
  return (
    <Card>
      <CardContent className="pt-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Vehicle</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden md:table-cell">
                Assigned Driver
              </TableHead>
              <TableHead className="hidden lg:table-cell">
                License Plate
              </TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center">
                  Loading vehicles...
                </TableCell>
              </TableRow>
            ) : vehicles.length === 0 ? (
                <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center">
                        No vehicles found.
                    </TableCell>
                </TableRow>
            ) : (
              vehicles.map((vehicle) => (
                <TableRow key={vehicle.id}>
                  <TableCell>
                    <div className="font-medium">{vehicle.make} {vehicle.model}</div>
                    <div className="text-sm text-muted-foreground">{vehicle.id}</div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getBadgeVariant(vehicle.status)}>
                      {vehicle.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {vehicle.driverId || "Unassigned"}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell font-code">
                    {vehicle.plateNumber}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Upload Documents</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
