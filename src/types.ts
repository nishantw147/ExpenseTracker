export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  description: string;
  date: string;
}

export interface FormValues {
  type: TransactionType;
  amount: string;
  category: string;
  description: string;
  date: string;
}
