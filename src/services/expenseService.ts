
import { firestore } from './firebase';
import { Expense } from '../models/expense';

const expenseCollection = firestore().collection('expenses');

export const createExpense = async (expense: Expense) => {
  const newExpense = await expenseCollection.add(expense);
  return newExpense.id;
};

export const getExpense = async (expenseId: string) => {
  const expenseDoc = await expenseCollection.doc(expenseId).get();
  return expenseDoc.data() as Expense;
};

export const updateExpense = async (expense: Expense) => {
  await expenseCollection.doc(expense.id).update(expense);
};

export const deleteExpense = async (expenseId: string) => {
  await expenseCollection.doc(expenseId).delete();
};

export const getExpensesForDestination = async (destinationId: string) => {
  const expenses = await expenseCollection.where('destinationId', '==', destinationId).get();
  return expenses.docs.map(doc => doc.data() as Expense);
};
