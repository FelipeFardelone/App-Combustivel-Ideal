import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ResultCard({ resultado, porcentagem }) {
  if (!resultado) return null;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Abasteça com: <Text style={styles.highlight}>{resultado}</Text></Text>
      <Text style={styles.text}>O etanol está custando {porcentagem}% da gasolina.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#E2F0D9',
    borderWidth: 1,
    borderColor: '#385723',
    padding: 15,
    borderRadius: 8,
    marginTop: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#385723',
    marginBottom: 5,
  },
  highlight: {
    textTransform: 'uppercase',
  },
  text: {
    fontSize: 14,
    color: '#555',
  },
});