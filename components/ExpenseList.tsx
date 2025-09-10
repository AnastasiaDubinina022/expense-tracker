import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Expense } from '../types/types';

type Props = { expense: Expense; onDelete: (id: string) => void };

const ExpenseList: React.FC<Props> = ({ expense, onDelete }) => (
  <View style={styles.item}>
    <View>
      <Text style={styles.title}>{expense.title}</Text>
      <Text>${expense.amount} - {expense.category}</Text>
    </View>
    <TouchableOpacity onPress={() => onDelete(expense.id)}>
      <Text style={styles.delete}>Delete</Text>
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  item: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  title: { fontWeight: 'bold', fontSize: 16 },
  delete: { color: 'red', fontWeight: 'bold' },
});

export default ExpenseList;
