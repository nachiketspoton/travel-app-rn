
import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Button, Platform } from 'react-native';
import DocumentPicker from 'react-native-document-picker';
import { useRoute, useNavigation } from '@react-navigation/native';
import { uploadDocument, getDocumentsForTrip } from '../services/documentService';
import auth from '@react-native-firebase/auth';

const DocumentsScreen = () => {
  const [documents, setDocuments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const route = useRoute();
  const navigation = useNavigation();
  const { tripId } = route.params as { tripId: string };
  const userId = auth().currentUser?.uid;

  useEffect(() => {
    if (userId) {
      getDocumentsForTrip(userId, tripId)
        .then(setDocuments)
        .finally(() => setLoading(false));
    }
  }, [userId, tripId]);

  const handleUploadDocument = async () => {
    try {
      const res = await DocumentPicker.pick({
        type: [DocumentPicker.types.allFiles],
      });

      if (userId) {
        await uploadDocument(userId, tripId, { name: res[0].name, path: res[0].uri });
        // Refresh the document list
        getDocumentsForTrip(userId, tripId).then(setDocuments);
      }
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        // User cancelled the picker
      } else {
        throw err;
      }
    }
  };

  if (loading) {
    return <Text>Loading documents...</Text>;
  }

  return (
    <View>
      <Button title="Upload Document" onPress={handleUploadDocument} />
      <FlatList
        data={documents}
        renderItem={({ item }) => (
          <View style={{ padding: 10 }}>
            <Text>{item.name}</Text>
          </View>
        )}
        keyExtractor={(item) => item.name}
        ListEmptyComponent={<Text>No documents found.</Text>}
      />
    </View>
  );
};

export default DocumentsScreen;
