
'use client';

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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import type { Driver } from "@/lib/types";
import { useState, useMemo } from "react";
import { DriverActions } from "@/components/driver-actions";
import { useFirestore, useCollection } from "@/firebase";
import { collection } from 'firebase/firestore';
import { AddDriverForm } from "@/components/add-driver-form";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export default function DriversPage() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const db = useFirestore();
  const driversCollection = useMemo(() => db ? collection(db, 'drivers') : null, [db]);
  const { data: allDrivers, loading } = useCollection<Driver>(driversCollection);

  const onlineDrivers = useMemo(() => allDrivers.filter((d) => d.status === 'Online'), [allDrivers]);
  const offlineDrivers = useMemo(() => allDrivers.filter((d) => d.status === 'Offline'), [allDrivers]);
  
  return (
    <div className="flex flex-col gap-8">
      <section>
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Driver Management
        </h1>
        <p className="text-muted-foreground">
          Securely manage driver profiles and access control.
        </p>
      </section>

      <Tabs defaultValue="all">
        <div className="flex items-center">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="online">Online</TabsTrigger>
            <TabsTrigger value="offline">Offline</TabsTrigger>
          </TabsList>
          <div className="ml-auto">
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button>Add New Driver</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Add New Driver</DialogTitle>
                  <DialogDescription>
                    Fill in the details below to register a new driver.
                  </DialogDescription>
                </DialogHeader>
                <AddDriverForm db={db} setOpen={setIsAddDialogOpen} />
              </DialogContent>
            </Dialog>
          </div>
        </div>
        <TabsContent value="all">
          <DriverTable drivers={allDrivers} loading={loading} />
        </TabsContent>
        <TabsContent value="online">
          <DriverTable drivers={onlineDrivers} loading={loading} />
        </TabsContent>
        <TabsContent value="offline">
          <DriverTable drivers={offlineDrivers} loading={loading} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function DriverTable({ drivers, loading }: { drivers: Driver[], loading: boolean }) {
  if (loading) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p>Loading drivers...</p>
        </CardContent>
      </Card>
    );
  }
  return (
    <Card>
      <CardContent className="pt-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Driver</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden md:table-cell">
                Assigned Vehicle
              </TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {drivers.map((driver) => (
              <TableRow key={driver.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage
                        src={driver.photoUrl}
                        alt={driver.legalName}
                        data-ai-hint="driver avatar"
                      />
                      <AvatarFallback>
                        {driver.legalName
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="font-medium">{driver.legalName}</div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge
                    variant={driver.status === 'Online' ? "default" : "secondary"}
                    className={driver.status === 'Online' ? 'bg-green-500/20 text-green-700 dark:bg-green-500/10 dark:text-green-400 border-green-500/20' : ''}
                  >
                    {driver.status}
                  </Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  {driver.activeVehicleId || 'N/A'}
                </TableCell>
                <TableCell>
                  <DriverActions driver={driver} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
