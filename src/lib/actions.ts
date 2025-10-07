"use server";

import { analyzeEmergencyAlert, EmergencyAlertInput, EmergencyAlertOutput } from "@/ai/flows/analyze-emergency-alert";

export async function handleAnalyzeAlert(
  input: EmergencyAlertInput
): Promise<EmergencyAlertOutput> {
  console.log("Analyzing alert:", input);
  try {
    const output = await analyzeEmergencyAlert(input);
    if (!output) {
      throw new Error("AI model returned no output.");
    }
    console.log("Analysis result:", output);
    return output;
  } catch (error) {
    console.error("Error analyzing emergency alert:", error);
    throw new Error("Failed to analyze emergency alert.");
  }
}
