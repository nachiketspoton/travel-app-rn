
import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Button } from 'react-native';
import { getTrip } from '../services/tripService';
import { getDestinationsForTrip } from '../services/destinationService';
import { Trip } from '../models/trip';
import { Destination } from '../models/destination';
import { useRoute, useNavigation } from '@react-navigation/native';
import DestinationListItem from '../components/DestinationListItem';

const TripDetailsScreen = () => {
  const [trip, setTrip] = useState<Trip | null>(null);
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const route = useRoute();
  const navigation = useNavigation();
  const { tripId } = route.params as { tripId: string };

  useEffect(() => {
    const fetchTripDetails = async () => {
      try {
        const tripDetails = await getTrip(tripId);
        setTrip(tripDetails);
        const tripDestinations = await getDestinationsForTrip(tripId);
        setDestinations(tripDestinations);
      } catch (error) {
        console.error('Error fetching trip details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTripDetails();
  }, [tripId]);

  if (loading) {
    return <Text>Loading trip details...</Text>;
  }

  if (!trip) {
    return <Text>Trip not found.</Text>;
  }

  return (
    <View>
      <Text>{trip.name}</Text>
      <Text>{trip.description}</Text>
      <Button title="Add Destination" onPress={() => navigation.navigate('AddDestination', { tripId })} />
      <FlatList
        data={destinations}
        renderItem={({ item }) => <DestinationListItem destination={item} />}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text>No destinations found.</Text>}
      />
    </View>
  );
};

export default TripDetailsScreen;
