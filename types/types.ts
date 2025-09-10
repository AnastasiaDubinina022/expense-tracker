export type Expense = {
  id: string;
  title: string;
  amount: number;
  category: 'Food' | 'Transport' | 'Entertainment' | 'Other';
  date: string;
};

export type ExpenseInput = {
  title: string;
  amount: number;
  category: 'Food' | 'Transport' | 'Entertainment' | 'Other';
};
