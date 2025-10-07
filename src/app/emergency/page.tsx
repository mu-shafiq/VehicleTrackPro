
// Using a client component to manage state of alerts
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmergencyAlertAnalyzer } from "@/components/gen-ai/emergency-alert-analyzer";
import type { EmergencyAlert } from "@/lib/types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useFirestore, useCollection } from "@/firebase";
import { collection, doc } from "firebase/firestore";
import { AddEmergencyAlertForm } from "@/components/add-emergency-alert-form";
import { updateEmergencyAlert } from "@/firebase/firestore/mutations";
import { useToast } from "@/hooks/use-toast";
import { emergencyAlerts as placeholderAlerts } from "@/lib/placeholder-data";

export default function EmergencyPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();
  const db = useFirestore();
  // Using placeholder data for now
  const { data: alerts, loading } = { data: placeholderAlerts, loading: false };

  const handleAnalysisComplete = (alertId: string, analysis: EmergencyAlert['analysis']) => {
    if (!db) {
      toast({
        variant: "destructive",
        title: "Database not connected",
        description: "Please connect to Firebase to update the alert.",
      });
      return;
    }
    const alertRef = doc(db, "emergencyAlerts", alertId);
    updateEmergencyAlert(alertRef, { analysis, status: 'Analyzing' });
    
    // This is a placeholder for updating local state.
    const index = alerts.findIndex(a => a.id === alertId);
    if(index !== -1) {
      alerts[index].analysis = analysis;
      alerts[index].status = 'Analyzing';
    }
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
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>Add New Alert</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Emergency Alert</DialogTitle>
              <DialogDescription>
                Manually create a new emergency alert.
              </DialogDescription>
            </DialogHeader>
            <AddEmergencyAlertForm db={db} setOpen={setIsDialogOpen} />
          </DialogContent>
        </Dialog>
      </section>

      {loading && <p>Loading alerts...</p>}
      
      {!loading && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {alerts.map((alert) => (
            <Card key={alert.id} id={alert.id} className={`scroll-mt-20 target:animate-highlight ${alert.status === 'New' ? 'border-primary' : ''}`}>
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
      )}
    </div>
  );
}
