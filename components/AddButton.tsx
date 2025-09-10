import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

type Props = { onPress: () => void };

const AddButton: React.FC<Props> = ({ onPress }) => (
  <TouchableOpacity style={styles.button} onPress={onPress}>
    <Text style={styles.text}>+ Add Expense</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  text: { color: 'white', fontWeight: 'bold' },
});

export default AddButton;
