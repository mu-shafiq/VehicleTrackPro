
// Using a client component to manage state of alerts
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { emergencyAlerts as initialAlerts } from "@/lib/placeholder-data";
import { EmergencyAlertAnalyzer } from "@/components/gen-ai/emergency-alert-analyzer";
import type { EmergencyAlert } from "@/lib/types";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function EmergencyPage() {
  const [alerts, setAlerts] = useState<EmergencyAlert[]>(initialAlerts);
  
  const handleCreateAlert = () => {
    const newAlert: EmergencyAlert = {
      id: `ALT${(alerts.length + 1).toString().padStart(3, '0')}`,
      vehicleId: 'VH-MANUAL',
      driverId: 'DISPATCH',
      timestamp: new Date().toISOString(),
      location: { lat: 0, lng: 0 },
      details: 'Manual alert triggered by dispatcher.',
      status: 'New',
      priority: 'high',
    };
    setAlerts(prevAlerts => [newAlert, ...prevAlerts]);
  };

  const handleAnalysisComplete = (alertId: string, analysis: EmergencyAlert['analysis']) => {
    setAlerts(prevAlerts => 
      prevAlerts.map(alert => 
        alert.id === alertId ? { ...alert, analysis, status: 'Resolved' } : alert
      )
    );
  };
  
  const getPriorityVariant = (priority: 'high' | 'medium' | 'low') => {
    switch (priority) {
      case 'high': return 'destructive';
      case 'medium': return 'default';
      case 'low': return 'secondary';
      default: return 'outline';
    }
  }

  return (
    <div className="flex flex-col gap-8">
      <section className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight">
            Emergency Alerts Center
          </h1>
          <p className="text-muted-foreground">
            Monitor and respond to critical vehicle alerts.
          </p>
        </div>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive">Manual Alert</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure you want to trigger a manual alert?</AlertDialogTitle>
              <AlertDialogDescription>
                This action will create a new high-priority emergency alert and should only be used in a real emergency.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleCreateAlert}>Confirm</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </section>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {alerts.map((alert) => (
          <Card key={alert.id} className={alert.status === 'New' ? 'border-primary' : ''}>
            <CardHeader>
              <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                        <span>{alert.vehicleId}</span>
                        <Badge variant={getPriorityVariant(alert.priority)} className={alert.priority === 'medium' ? 'bg-accent text-accent-foreground' : ''}>{alert.priority}</Badge>
                    </CardTitle>
                    <CardDescription>{new Date(alert.timestamp).toLocaleString()} - {alert.location.lat.toFixed(4)}°, {alert.location.lng.toFixed(4)}°</CardDescription>
                  </div>
                   <Badge variant="outline">{alert.status}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm">{alert.details}</p>
              
              {alert.analysis && (
                <div className="space-y-3 rounded-lg border bg-secondary/50 p-4">
                    <h4 className="font-semibold">AI Analysis Results</h4>
                    <div>
                        <p className="text-xs font-semibold text-muted-foreground">SUGGESTED ACTIONS</p>
                        <p className="text-sm">{alert.analysis.suggestedActions}</p>
                    </div>
                     <div>
                        <p className="text-xs font-semibold text-muted-foreground">REASONING</p>
                        <p className="text-sm">{alert.analysis.reasoning}</p>
                    </div>
                </div>
              )}

              {alert.status !== 'Resolved' && (
                <EmergencyAlertAnalyzer alert={alert} onAnalysisComplete={handleAnalysisComplete} />
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
