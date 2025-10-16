
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Trip } from '../models/trip';
import { useNavigation } from '@react-navigation/native';

interface TripListItemProps {
  trip: Trip;
}

const TripListItem: React.FC<TripListItemProps> = ({ trip }) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity onPress={() => navigation.navigate('TripDetails', { tripId: trip.id })}>
      <View style={styles.container}>
        <Text style={styles.name}>{trip.name}</Text>
        <Text style={styles.description}>{trip.description}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  description: {
    fontSize: 14,
    color: '#666',
  },
});

export default TripListItem;
