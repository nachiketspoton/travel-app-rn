
import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Button } from 'react-native';
import { getDestination } from '../services/destinationService';
import { getExpensesForDestination } from '../services/expenseService';
import { Destination } from '../models/destination';
import { Expense } from '../models/expense';
import { useRoute, useNavigation } from '@react-navigation/native';

const DestinationDetailsScreen = () => {
  const [destination, setDestination] = useState<Destination | null>(null);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const route = useRoute();
  const navigation = useNavigation();
  const { destinationId } = route.params as { destinationId: string };

  useEffect(() => {
    const fetchDestinationDetails = async () => {
      try {
        const destinationDetails = await getDestination(destinationId);
        setDestination(destinationDetails);
        const destinationExpenses = await getExpensesForDestination(destinationId);
        setExpenses(destinationExpenses);
      } catch (error) {
        console.error('Error fetching destination details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDestinationDetails();
  }, [destinationId]);

  if (loading) {
    return <Text>Loading destination details...</Text>;
  }

  if (!destination) {
    return <Text>Destination not found.</Text>;
  }

  return (
    <View>
      <Text>{destination.name}</Text>
      <Text>{destination.description}</Text>
      <Button title="Add Expense" onPress={() => navigation.navigate('AddExpense', { destinationId })} />
      <FlatList
        data={expenses}
        renderItem={({ item }) => <Text>{item.name}: ${item.amount}</Text>}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text>No expenses found.</Text>}
      />
    </View>
  );
};

export default DestinationDetailsScreen;
