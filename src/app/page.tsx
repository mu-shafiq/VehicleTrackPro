"use client";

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
import { recentAlerts, vehicleStatusData, summaryStats } from '@/lib/placeholder-data';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const pieChartConfig = {
  moving: { label: 'Moving', color: 'hsl(var(--chart-1))' },
  idle: { label: 'Idle', color: 'hsl(var(--chart-2))' },
  emergency: { label: 'Emergency', color: 'hsl(var(--destructive))' },
} satisfies ChartConfig

export default function DashboardPage() {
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
            <div className="text-2xl font-bold">{summaryStats.totalVehicles}</div>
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
            <div className="text-2xl font-bold">{summaryStats.driversOnline}</div>
            <p className="text-xs text-muted-foreground">
              {summaryStats.driversOnlinePercentage}% of total drivers
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
            <Siren className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">
              {summaryStats.activeAlerts}
            </div>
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
            <div className="text-2xl font-bold">{summaryStats.fleetActivityPercentage}%</div>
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
          </CardContent>
        </Card>

        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle>Vehicle Status</CardTitle>
          </CardHeader>
          <CardContent>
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
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
