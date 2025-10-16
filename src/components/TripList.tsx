
import React, { useState, useEffect } from 'react';
import { View, Text, FlatList } from 'react-native';
import { getTripsForUser } from '../services/tripService';
import { Trip } from '../models/trip';
import TripListItem from './TripListItem';
import { auth } from '../services/firebase';

const TripList = () => {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const user = auth().currentUser;

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        if (user) {
          const userTrips = await getTripsForUser(user.uid);
          setTrips(userTrips);
        }
      } catch (err) {
        setError('Error fetching trips');
      } finally {
        setLoading(false);
      }
    };

    fetchTrips();
  }, [user]);

  if (loading) {
    return <Text>Loading trips...</Text>;
  }

  if (error) {
    return <Text>{error}</Text>;
  }

  return (
    <FlatList
      data={trips}
      renderItem={({ item }) => <TripListItem trip={item} />}
      keyExtractor={(item) => item.id}
      ListEmptyComponent={<Text>No trips found.</Text>}
    />
  );
};

export default TripList;
