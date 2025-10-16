
import { Expense } from './expense';

export interface Destination {
  id: string;
  name: string;
  location: string;
  expenses: Expense[];
}
