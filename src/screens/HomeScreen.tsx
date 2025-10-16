
import React from 'react';
import { View, Text, Button } from 'react-native';
import { auth } from '../services/firebase';
import TripList from '../components/TripList';
import { useNavigation } from '@react-navigation/native';

const HomeScreen = () => {
  const navigation = useNavigation();

  return (
    <View>
      <Text>Welcome to the Travel Planner App!</Text>
      <TripList />
      <Button title="Add Trip" onPress={() => navigation.navigate('AddTrip')} />
      <Button title="Sign Out" onPress={() => auth().signOut()} />
    </View>
  );
};

export default HomeScreen;
