
'use client';

import {
  Card,
  CardContent,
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
import { reports, vehicles, drivers, emergencyAlerts } from "@/lib/placeholder-data";
import { Button } from "@/components/ui/button";
import { Download, FileText } from "lucide-react";
import type { Report } from "@/lib/types";

export default function ReportsPage() {
  const handleExport = (report: Report) => {
    let data: any[] = [];
    let headers: string[] = [];

    // Create sample data based on report type
    switch (report.type) {
      case 'Usage':
        data = vehicles.map(v => ({ id: v.id, make: v.make, model: v.model, driver: v.driverId, status: v.status }));
        headers = ['ID', 'Make', 'Model', 'Driver ID', 'Status'];
        break;
      case 'Activity':
         data = drivers.map(d => ({ id: d.id, name: d.legalName, trips: d.performance.tripsCompleted, performance_score: d.performance.score, status: d.status }));
         headers = ['ID', 'Name', 'Trips Completed', 'Performance Score', 'Status'];
        break;
      case 'Alerts':
        data = emergencyAlerts.map(a => ({ id: a.id, vehicle: a.vehicleId, timestamp: a.timestamp, priority: a.priority, status: a.status, details: a.details }));
        headers = ['ID', 'Vehicle ID', 'Timestamp', 'Priority', 'Status', 'Details'];
        break;
      default:
        data = [{ message: "No data available for this report type." }];
        headers = ['message'];
    }

    // Convert to CSV
    const csvContent = [
      headers.join(','),
      ...data.map(row => headers.map(header => {
        const key = header.toLowerCase().replace(/ /g, '_');
        let cell = row[key as keyof typeof row] ?? row[header as keyof typeof row] ?? '';
        if(typeof cell === 'object') cell = JSON.stringify(cell);
        const strCell = String(cell);
        // Escape commas and quotes
        return `"${strCell.replace(/"/g, '""')}"`;
      }).join(','))
    ].join('\n');

    // Create blob and trigger download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", `${report.title.replace(/\s+/g, '_')}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <section>
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Report Generation
        </h1>
        <p className="text-muted-foreground">
          Generate and export reports on vehicle usage, location history, and driver activity.
        </p>
      </section>

      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Report Title</TableHead>
                <TableHead className="hidden sm:table-cell">Type</TableHead>
                <TableHead className="hidden md:table-cell">Date Generated</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports.map((report) => (
                <TableRow key={report.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-muted-foreground"/>
                      <span className="font-medium">{report.title}</span>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge variant="outline">{report.type}</Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{new Date(report.generatedAt).toLocaleDateString()}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm" onClick={() => handleExport(report)}>
                      <Download className="mr-2 h-4 w-4" />
                      Export
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
