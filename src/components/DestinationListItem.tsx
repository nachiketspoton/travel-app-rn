
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Destination } from '../models/destination';
import { useNavigation } from '@react-navigation/native';

interface DestinationListItemProps {
  destination: Destination;
}

const DestinationListItem: React.FC<DestinationListItemProps> = ({ destination }) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity onPress={() => navigation.navigate('DestinationDetails', { destinationId: destination.id })}>
      <View style={styles.container}>
        <Text style={styles.name}>{destination.name}</Text>
        <Text style={styles.description}>{destination.description}</Text>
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

export default DestinationListItem;
