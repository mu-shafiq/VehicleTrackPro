
"use server";

import { doc, setDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "@/firebase";
import type { EmergencyAlert } from "./types";
import { geofence } from "d3-geo";

export async function createEmergencyAlert(alert: Omit<EmergencyAlert, 'id' | 'timestamp'>) {
    try {
        const alertsCol = collection(db, "emergencyAlerts");
        const newAlertRef = doc(alertsCol);
        
        const newAlert: EmergencyAlert = {
            ...alert,
            id: newAlertRef.id,
            timestamp: new Date().toISOString(),
        }

        await setDoc(newAlertRef, newAlert);
        return newAlert;
    } catch (error) {
        console.error("Error creating emergency alert:", error);
        throw new Error("Could not create emergency alert.");
    }
}
