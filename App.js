import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Image, SafeAreaView, Alert, Keyboard } from 'react-native';
import AppButton from './src/components/AppBotao'; // Ajustado para puxar o seu arquivo AppBotao.js
import ResultCard from './src/components/ResultCard';

export default function App() {
  const [precoEtanol, setPrecoEtanol] = useState('');
  const [precoGasolina, setPrecoGasolina] = useState('');
  const [resultado, setResultado] = useState('');
  const [porcentagem, setPorcentagem] = useState('');

  const calcularVantagem = () => {
    const etanol = parseFloat(precoEtanol.replace(',', '.'));
    const gasolina = parseFloat(precoGasolina.replace(',', '.'));

    if (isNaN(etanol) || isNaN(gasolina) || etanol <= 0 || gasolina <= 0) {
      Alert.alert('Erro', 'Por favor, insira valores válidos para os combustíveis.');
      return;
    }

    const proporcao = (etanol / gasolina) * 100;
    setPorcentagem(proporcao.toFixed(1));

    if (etanol / gasolina < 0.7) {
      setResultado('ETANOL');
    } else {
      setResultado('GASOLINA');
    }

    Keyboard.dismiss();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>ÁLCOOL OU GASOLINA</Text>
      </View>

      <View style={styles.content}>
        <Image 
          source={require('./src/assets/posto.png')} 
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.label}>Preço do Etanol (R$):</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 3.49"
          keyboardType="numeric"
          value={precoEtanol}
          onChangeText={setPrecoEtanol}
        />

        <Text style={styles.label}>Preço da Gasolina (R$):</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 5.59"
          keyboardType="numeric"
          value={precoGasolina}
          onChangeText={setPrecoGasolina}
        />

        <AppButton title="VERIFICAR VANTAGEM" onPress={calcularVantagem} />

        <ResultCard resultado={resultado} porcentagem={porcentagem} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#921616',
  },
  header: {
    backgroundColor: '#26282b',
    padding: 20,
    alignItems: 'center',
  },
  headerText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  content: {
    padding: 20,
  },
  logo: {
    width: '100%',
    height: 120,
    marginBottom: 20,
    alignSelf: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 5,
    color: '#000000',
  },
  input: {
    borderWidth: 1,
    borderColor: '#E2F0D9',
    borderRadius: 6,
    padding: 12,
    fontSize: 16,
    marginBottom: 15,
    backgroundColor: '#fafafa',
  },
});