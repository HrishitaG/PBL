import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';
import type { PredictionFormType, PredictionResult } from './definitions';

export async function logPrediction(uid: string, data: PredictionFormType & PredictionResult) {
  try {
    const logData = {
      ...data,
      createdAt: serverTimestamp(),
    };
    const docRef = await addDoc(collection(db, `users/${uid}/prediction_log`), logData);
    console.log('Document written with ID: ', docRef.id);
    return docRef.id;
  } catch (e) {
    console.error('Error adding document: ', e);
    throw new Error('Failed to log prediction to Firestore.');
  }
}
