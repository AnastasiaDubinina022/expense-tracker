import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';
import { Expense } from '../types/types';
import Header from '../components/Header';
import ExpenseList from '../components/ExpenseList';
import AddButton from '../components/AddButton';

type Props = NativeStackScreenProps<RootStackParamList, 'Dashboard'> & {
  expenses: Expense[];
  onDelete: (id: string) => void;
};

const DashboardScreen: React.FC<Props> = ({ navigation, expenses, onDelete }) => {
  const totalAmount = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <View style={styles.container}>
      <Header totalAmount={totalAmount} />
      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ExpenseList expense={item} onDelete={onDelete} />}
      />
      <AddButton onPress={() => navigation.navigate('AddExpense')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
});

export default DashboardScreen;
