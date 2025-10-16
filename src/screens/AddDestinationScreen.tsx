
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { createDestination } from '../services/destinationService';
import { Destination } from '../models/destination';
import { useRoute, useNavigation } from '@react-navigation/native';

const AddDestinationScreen = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const route = useRoute();
  const navigation = useNavigation();
  const { tripId } = route.params as { tripId: string };

  const handleAddDestination = async () => {
    const newDestination: Partial<Destination> = {
      name,
      description,
      tripId,
    };
    await createDestination(newDestination as Destination);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Destination Name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
      />
      <Text style={styles.label}>Destination Description</Text>
      <TextInput
        style={styles.input}
        value={description}
        onChangeText={setDescription}
      />
      <Button title="Add Destination" onPress={handleAddDestination} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    marginBottom: 16,
    borderRadius: 4,
  },
});

export default AddDestinationScreen;
