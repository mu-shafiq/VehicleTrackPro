
"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2, Sparkles, Bot } from "lucide-react";
import type { EmergencyAlert } from "@/lib/types";
import { handleAnalyzeAlert } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "../ui/badge";

type EmergencyAlertAnalyzerProps = {
  alert: EmergencyAlert;
  onAnalysisComplete: (alertId: string, analysis: NonNullable<EmergencyAlert['analysis']>) => void;
};

export function EmergencyAlertAnalyzer({
  alert,
  onAnalysisComplete,
}: EmergencyAlertAnalyzerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<EmergencyAlert['analysis']>(null);
  const { toast } = useToast();

  const onAnalyze = async () => {
    setIsLoading(true);
    setAnalysisResult(null);
    try {
      const result = await handleAnalyzeAlert({
        alertDetails: alert.details,
        vehicleId: alert.vehicleId,
        driverId: alert.driverId,
      });
      setAnalysisResult(result);
      if (result) {
        onAnalysisComplete(alert.id, result);
      }
    } catch (error) {
      console.error("Analysis failed:", error);
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "Could not get a response from the AI model.",
      });
    } finally {
      setIsLoading(false);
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
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="w-full">
          <Sparkles className="mr-2 h-4 w-4" /> Analyze with AI
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Analyze Emergency Alert</DialogTitle>
          <DialogDescription>
            Use GenAI to assess the situation and recommend actions for alert{" "}
            <span className="font-mono font-medium">{alert.id}</span>.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="rounded-md border bg-background p-4">
            <h4 className="mb-2 font-semibold">Incoming Alert Details</h4>
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Vehicle:</span> {alert.vehicleId}
            </p>
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Driver:</span> {alert.driverId}
            </p>
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Location:</span> {alert.location.lat.toFixed(4)}°, {alert.location.lng.toFixed(4)}°
            </p>
            <p className="mt-2 text-sm">{alert.details}</p>
          </div>

          {analysisResult && (
            <div className="space-y-4 rounded-lg border border-primary/50 bg-secondary/30 p-4">
              <div className="flex items-center gap-2">
                <Bot className="h-5 w-5 text-primary"/>
                <h4 className="font-semibold text-primary">AI Analysis Complete</h4>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground">PRIORITY</p>
                <Badge variant={getPriorityVariant(analysisResult.priority)} className={analysisResult.priority === 'medium' ? 'bg-accent text-accent-foreground' : ''}>
                    {analysisResult.priority}
                </Badge>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground">SUGGESTED ACTIONS</p>
                <p className="text-sm">{analysisResult.suggestedActions}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground">REASONING</p>
                <p className="text-sm font-light">{analysisResult.reasoning}</p>
              </div>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => setIsOpen(false)}>
            Close
          </Button>
          {!analysisResult && (
            <Button onClick={onAnalyze} disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              {isLoading ? "Analyzing..." : "Run AI Analysis"}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
