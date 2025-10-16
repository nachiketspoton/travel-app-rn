
import { firestore } from './firebase';
import { Trip } from '../models/trip';

const tripCollection = firestore().collection('trips');

export const createTrip = async (trip: Trip) => {
  const newTrip = await tripCollection.add(trip);
  return newTrip.id;
};

export const getTrip = async (tripId: string) => {
  const tripDoc = await tripCollection.doc(tripId).get();
  return tripDoc.data() as Trip;
};

export const updateTrip = async (trip: Trip) => {
  await tripCollection.doc(trip.id).update(trip);
};

export const deleteTrip = async (tripId: string) => {
  await tripCollection.doc(tripId).delete();
};

export const getTripsForUser = async (userId: string) => {
  const trips = await tripCollection.where('userId', '==', userId).get();
  return trips.docs.map(doc => doc.data() as Trip);
};
