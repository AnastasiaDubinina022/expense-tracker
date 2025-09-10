import React from 'react';
import { View, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';
import { Expense, ExpenseInput } from '../types/types';
import AddExpenseForm from '../components/AddExpenseForm';

type Props = NativeStackScreenProps<RootStackParamList, 'AddExpense'> & {
  onSave: (expense: Expense) => void;
};

const AddExpenseScreen: React.FC<Props> = ({ navigation, onSave }) => {
  const handleSave = (input: ExpenseInput) => {
    const newExpense: Expense = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      ...input,
    };
    onSave(newExpense);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <AddExpenseForm onSave={handleSave} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
});

export default AddExpenseScreen;
