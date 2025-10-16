
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { createExpense } from '../services/expenseService';
import { Expense } from '../models/expense';
import { useRoute, useNavigation } from '@react-navigation/native';

const AddExpenseScreen = () => {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const route = useRoute();
  const navigation = useNavigation();
  const { destinationId } = route.params as { destinationId: string };

  const handleAddExpense = async () => {
    const newExpense: Partial<Expense> = {
      name,
      amount: parseFloat(amount),
      destinationId,
    };
    await createExpense(newExpense as Expense);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Expense Name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
      />
      <Text style={styles.label}>Amount</Text>
      <TextInput
        style={styles.input}
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
      />
      <Button title="Add Expense" onPress={handleAddExpense} />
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

export default AddExpenseScreen;
