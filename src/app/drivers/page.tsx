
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
import { drivers } from "@/lib/placeholder-data";
import { Button } from "@/components/ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import type { Driver } from "@/lib/types";
import { useState }from "react";
import { DriverActions } from "@/components/driver-actions";


export default function DriversPage() {
  const [allDrivers] = useState<Driver[]>(drivers);
  const onlineDrivers = allDrivers.filter((d) => d.status === 'Online');
  const offlineDrivers = allDrivers.filter((d) => d.status === 'Offline');
  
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
            <Button>Add New Driver</Button>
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

function DriverTable({ drivers }: { drivers: Driver[] }) {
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
