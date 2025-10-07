'use client';

import { addDoc, collection, doc, DocumentReference, Firestore, serverTimestamp, updateDoc } from 'firebase/firestore';
import type { AddEmergencyAlert, EmergencyAlert } from '@/lib/types';
import { errorEmitter } from '../error-emitter';
import { FirestorePermissionError } from '../errors';

/**
 * Adds a new emergency alert to the 'emergencyAlerts' collection.
 *
 * @param db - The Firestore instance.
 * @param alertData - The data for the new emergency alert.
 */
export const addEmergencyAlert = (db: Firestore, alertData: AddEmergencyAlert) => {
  if (!db) {
    throw new Error('Firestore database instance is not available.');
  }
  
  const alertsCollection = collection(db, 'emergencyAlerts');
  
  const dataWithTimestamp = {
    ...alertData,
    createdAt: serverTimestamp()
  };
  
  addDoc(alertsCollection, dataWithTimestamp).catch(async (serverError) => {
    const permissionError = new FirestorePermissionError({
      path: alertsCollection.path,
      operation: 'create',
      requestResourceData: dataWithTimestamp,
    });
    errorEmitter.emit('permission-error', permissionError);
  });
};

/**
 * Updates an existing emergency alert in the 'emergencyAlerts' collection.
 *
 * @param alertRef - The DocumentReference of the alert to update.
 * @param data - The data to update.
 */
export const updateEmergencyAlert = (alertRef: DocumentReference, data: Partial<EmergencyAlert>) => {
    updateDoc(alertRef, data).catch(async (serverError) => {
        const permissionError = new FirestorePermissionError({
            path: alertRef.path,
            operation: 'update',
            requestResourceData: data,
        });
        errorEmitter.emit('permission-error', permissionError);
    });
};
