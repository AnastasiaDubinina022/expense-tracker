import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { ExpenseInput } from '../types/types';

type Props = { onSave: (expense: ExpenseInput) => void };

const AddExpenseForm: React.FC<Props> = ({ onSave }) => {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<'Food' | 'Transport' | 'Entertainment' | 'Other'>('Food');

  const handleSave = () => {
    if (!title || !amount) return;
    onSave({ title, amount: Number(amount), category });
    setTitle('');
    setAmount('');
    setCategory('Food');
  };

  return (
    <View>
      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />
      <TextInput
        placeholder="Amount"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
        style={styles.input}
      />
      <Picker
        selectedValue={category}
        onValueChange={(itemValue) =>
          setCategory(itemValue as 'Food' | 'Transport' | 'Entertainment' | 'Other')
        }
      >
        <Picker.Item label="Food" value="Food" />
        <Picker.Item label="Transport" value="Transport" />
        <Picker.Item label="Entertainment" value="Entertainment" />
        <Picker.Item label="Other" value="Other" />
      </Picker>
      <Button title="Save" onPress={handleSave} />
    </View>
  );
};

const styles = StyleSheet.create({
  input: { borderWidth: 1, borderColor: '#ccc', marginBottom: 12, padding: 8, borderRadius: 6 },
});

export default AddExpenseForm;
