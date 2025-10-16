
import storage from '@react-native-firebase/storage';

export const uploadDocument = async (userId: string, tripId: string, file: any) => {
  const reference = storage().ref(`documents/${userId}/${tripId}/${file.name}`);
  await reference.putFile(file.path);
  return await reference.getDownloadURL();
};

export const getDocumentsForTrip = async (userId: string, tripId: string) => {
  const reference = storage().ref(`documents/${userId}/${tripId}`);
  const list = await reference.listAll();
  return Promise.all(list.items.map(async (item) => ({
    name: item.name,
    url: await item.getDownloadURL(),
  })));
};
