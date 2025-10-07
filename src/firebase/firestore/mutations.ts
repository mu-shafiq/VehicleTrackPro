
'use client';

import { addDoc, collection, Firestore } from 'firebase/firestore';
import type { AddEmergencyAlert } from '@/lib/types';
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
  
  addDoc(alertsCollection, alertData).catch(async (serverError) => {
    const permissionError = new FirestorePermissionError({
      path: alertsCollection.path,
      operation: 'create',
      requestResourceData: alertData,
    });
    errorEmitter.emit('permission-error', permissionError);
  });
};
