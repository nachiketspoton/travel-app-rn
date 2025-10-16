
import { firestore } from './firebase';
import { User } from '../models/user';

const userCollection = firestore().collection('users');

export const createUser = async (user: User) => {
  await userCollection.doc(user.id).set(user);
};

export const getUser = async (userId: string) => {
  const userDoc = await userCollection.doc(userId).get();
  return userDoc.data() as User;
};

export const updateUser = async (user: User) => {
  await userCollection.doc(user.id).update(user);
};

export const deleteUser = async (userId: string) => {
  await userCollection.doc(userId).delete();
};
