import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = { totalAmount: number };

const Header: React.FC<Props> = ({ totalAmount }) => (
  <View style={styles.container}>
    <Text style={styles.text}>Total Expenses: ${totalAmount}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { marginBottom: 16 },
  text: { fontSize: 20, fontWeight: 'bold' },
});

export default Header;
