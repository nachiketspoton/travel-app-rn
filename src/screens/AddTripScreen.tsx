
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { createTrip } from '../services/tripService';
import { Trip } from '../models/trip';
import { auth } from '../services/firebase';
import { useNavigation } from '@react-navigation/native';

const AddTripScreen = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const user = auth().currentUser;
  const navigation = useNavigation();

  const handleAddTrip = async () => {
    if (user) {
      const newTrip: Partial<Trip> = {
        name,
        description,
        userId: user.uid,
      };
      await createTrip(newTrip as Trip);
      navigation.goBack();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Trip Name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
      />
      <Text style={styles.label}>Trip Description</Text>
      <TextInput
        style={styles.input}
        value={description}
        onChangeText={setDescription}
      />
      <Button title="Add Trip" onPress={handleAddTrip} />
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

export default AddTripScreen;
