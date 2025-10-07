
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
import { AddDriverForm } from "@/components/add-driver-form";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { drivers as placeholderDrivers } from "@/lib/placeholder-data";

export default function DriversPage() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [allDrivers, setAllDrivers] = useState<Driver[]>(placeholderDrivers);

  const onlineDrivers = useMemo(() => allDrivers.filter((d) => d.status === 'Online'), [allDrivers]);
  const offlineDrivers = useMemo(() => allDrivers.filter((d) => d.status === 'Offline'), [allDrivers]);
  
  const handleAddDriver = (newDriverData: Omit<Driver, 'id' | 'createdAt' | 'status' | 'photoUrl' | 'performance' | 'credentials' >) => {
    const newDriver: Driver = {
      id: `DRV${Math.floor(Math.random() * 900) + 100}`,
      status: 'Offline',
      photoUrl: `https://picsum.photos/seed/${Math.random()}/100/100`,
      performance: { score: 0, tripsCompleted: 0, avgSpeed: 0 },
      credentials: [],
      createdAt: new Date().toISOString(),
      ...newDriverData,
    };
    setAllDrivers(prevDrivers => [newDriver, ...prevDrivers]);
  };
  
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
                <AddDriverForm setOpen={setIsAddDialogOpen} onDriverAdded={handleAddDriver} />
              </DialogContent>
            </Dialog>
          </div>
        </div>
        <TabsContent value="all">
          <DriverTable drivers={allDrivers} />
        </TabsContent>
        <TabsContent value="online">
          <DriverTable drivers={onlineDrivers} />
        </TabsContent>
        <TabsContent value="offline">
          <DriverTable drivers={offlineDrivers} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function DriverTable({ drivers }: { drivers: Driver[]}) {
  if (!drivers || drivers.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p>No drivers found.</p>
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
