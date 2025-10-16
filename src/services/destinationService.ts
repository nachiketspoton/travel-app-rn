
import { firestore } from './firebase';
import { Destination } from '../models/destination';

const destinationCollection = firestore().collection('destinations');

export const createDestination = async (destination: Destination) => {
  const newDestination = await destinationCollection.add(destination);
  return newDestination.id;
};

export const getDestination = async (destinationId: string) => {
  const destinationDoc = await destinationCollection.doc(destinationId).get();
  return destinationDoc.data() as Destination;
};

export const updateDestination = async (destination: Destination) => {
  await destinationCollection.doc(destination.id).update(destination);
};

export const deleteDestination = async (destinationId: string) => {
  await destinationCollection.doc(destinationId).delete();
};

export const getDestinationsForTrip = async (tripId: string) => {
  const destinations = await destinationCollection.where('tripId', '==', tripId).get();
  return destinations.docs.map(doc => doc.data() as Destination);
};
