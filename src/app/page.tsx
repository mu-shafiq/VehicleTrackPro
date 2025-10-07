
"use client";

import { useMemo } from 'react';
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
import {
  Car,
  Users,
  Siren,
  Activity,
} from 'lucide-react';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from '@/components/ui/chart';
import { Pie, PieChart, Cell } from 'recharts';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useFirestore, useCollection } from '@/firebase';
import { collection } from 'firebase/firestore';
import type { Vehicle, Driver, EmergencyAlert } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

const pieChartConfig = {
  Moving: { label: 'Moving', color: 'hsl(var(--chart-1))' },
  Idle: { label: 'Idle', color: 'hsl(var(--chart-2))' },
  Emergency: { label: 'Emergency', color: 'hsl(var(--destructive))' },
} satisfies ChartConfig

export default function DashboardPage() {
  const db = useFirestore();

  const vehiclesCollection = useMemo(() => db ? collection(db, 'vehicles') : null, [db]);
  const driversCollection = useMemo(() => db ? collection(db, 'drivers') : null, [db]);
  const alertsCollection = useMemo(() => db ? collection(db, 'emergencyAlerts') : null, [db]);
  
  const { data: vehicles, loading: vehiclesLoading } = useCollection<Vehicle>(vehiclesCollection);
  const { data: drivers, loading: driversLoading } = useCollection<Driver>(driversCollection);
  const { data: alerts, loading: alertsLoading } = useCollection<EmergencyAlert>(alertsCollection);

  const summaryStats = useMemo(() => {
    if (vehiclesLoading || driversLoading || alertsLoading) {
      return { totalVehicles: 0, driversOnline: 0, driversOnlinePercentage: 0, activeAlerts: 0, fleetActivityPercentage: 0 };
    }
    const onlineDriversCount = drivers.filter(d => d.status === 'Online').length;
    const movingVehiclesCount = vehicles.filter(v => v.status === 'Moving').length;

    return {
      totalVehicles: vehicles.length,
      driversOnline: onlineDriversCount,
      driversOnlinePercentage: drivers.length > 0 ? Math.round((onlineDriversCount / drivers.length) * 100) : 0,
      activeAlerts: alerts.filter(a => a.status !== 'Resolved').length,
      fleetActivityPercentage: vehicles.length > 0 ? Math.round((movingVehiclesCount / vehicles.length) * 100) : 0
    };
  }, [vehicles, drivers, alerts, vehiclesLoading, driversLoading, alertsLoading]);
  
  const recentAlerts = useMemo(() => {
    return [...alerts]
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, 5);
  }, [alerts]);

  const vehicleStatusData = useMemo(() => {
    return [
      { status: 'Moving', count: vehicles.filter(v => v.status === 'Moving').length, fill: 'var(--color-Moving)' },
      { status: 'Idle', count: vehicles.filter(v => v.status === 'Idle').length, fill: 'var(--color-Idle)' },
      { status: 'Emergency', count: vehicles.filter(v => v.status === 'Emergency').length, fill: 'var(--color-Emergency)' },
    ].filter(item => item.count > 0);
  }, [vehicles]);


  const isLoading = vehiclesLoading || driversLoading || alertsLoading;

  return (
    <div className="flex flex-col gap-8">
      <section>
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Dashboard
        </h1>
        <p className="text-muted-foreground">
          Welcome to your VehicleTrack Pro dashboard.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Vehicles</CardTitle>
            <Car className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {isLoading ? <Skeleton className="h-8 w-1/2" /> : <div className="text-2xl font-bold">{summaryStats.totalVehicles}</div>}
            <p className="text-xs text-muted-foreground">
              Across your entire fleet
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Drivers Online</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {isLoading ? <Skeleton className="h-8 w-1/2" /> : <div className="text-2xl font-bold">{summaryStats.driversOnline}</div>}
            <p className="text-xs text-muted-foreground">
              {isLoading ? '...' : `${summaryStats.driversOnlinePercentage}% of total drivers`}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
            <Siren className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
             {isLoading ? <Skeleton className="h-8 w-1/2" /> : <div className="text-2xl font-bold text-destructive">
              {summaryStats.activeAlerts}
            </div>}
            <p className="text-xs text-muted-foreground">
              Require immediate attention
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Fleet Activity</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
             {isLoading ? <Skeleton className="h-8 w-1/2" /> : <div className="text-2xl font-bold">{summaryStats.fleetActivityPercentage}%</div>}
            <p className="text-xs text-muted-foreground">
              Percentage of vehicles moving
            </p>
          </CardContent>
        </Card>
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <Card className="col-span-1 lg:col-span-3">
          <CardHeader>
            <CardTitle>Recent Emergency Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
                <div className="space-y-4">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                </div>
            ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vehicle</TableHead>
                  <TableHead className="hidden sm:table-cell">Time</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentAlerts.length === 0 && (
                    <TableRow>
                        <TableCell colSpan={4} className="text-center h-24">No recent alerts</TableCell>
                    </TableRow>
                )}
                {recentAlerts.map((alert) => (
                  <TableRow key={alert.id}>
                    <TableCell>
                      <div className="font-medium">{alert.vehicleId}</div>
                      <div className="hidden text-sm text-muted-foreground md:inline">
                        {alert.driverId}
                      </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">{new Date(alert.timestamp).toLocaleTimeString()}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          alert.priority === 'high'
                            ? 'destructive'
                            : alert.priority === 'medium'
                            ? 'secondary'
                            : 'outline'
                        }
                        className={alert.priority === 'medium' ? 'bg-accent text-accent-foreground' : ''}
                      >
                        {alert.priority}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button asChild variant="ghost" size="sm">
                        <Link href="/emergency">View</Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            )}
          </CardContent>
        </Card>

        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle>Vehicle Status</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
                <div className="flex justify-center items-center h-[250px]">
                    <Skeleton className="h-[250px] w-[250px] rounded-full" />
                </div>
            ): vehicleStatusData.length === 0 ? (
                <div className="flex justify-center items-center h-[250px]">
                    <p className="text-muted-foreground">No vehicle data available.</p>
                </div>
            ) : (
             <ChartContainer
                config={pieChartConfig}
                className="mx-auto aspect-square h-[250px]"
              >
                <PieChart>
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent hideLabel />}
                  />
                  <Pie
                    data={vehicleStatusData}
                    dataKey="count"
                    nameKey="status"
                    innerRadius={60}
                    strokeWidth={5}
                  >
                    {vehicleStatusData.map((entry) => (
                       <Cell key={entry.status} fill={pieChartConfig[entry.status as keyof typeof pieChartConfig]?.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ChartContainer>
              )}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
