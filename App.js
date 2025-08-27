import React, { useState } from "react";
import {
  Alert,
  Button,
  StyleSheet,
  Text,
  TextInput,
  View,
  Platform,
} from "react-native";

function App() {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [altura, setAltura] = useState(""); // em cm
  const [peso, setPeso] = useState("");
  const [resultado, setResultado] = useState("");

  const calcularIMC = () => {
    const alturaNum = parseFloat(altura) / 100; // converte cm → m
    const pesoNum = parseFloat(peso);

    if (isNaN(alturaNum) || isNaN(pesoNum) || alturaNum <= 0) {
      return "Preencha altura e peso corretamente.";
    }

    const imc = pesoNum / (alturaNum * alturaNum);
    const imcArredondado = imc.toFixed(1);

    if (imc < 18.5) return `IMC: ${imcArredondado} → Abaixo do peso.`;
    if (imc >= 18.5 && imc < 25) return `IMC: ${imcArredondado} → Peso normal.`;
    if (imc >= 25 && imc < 30) return `IMC: ${imcArredondado} → Sobrepeso.`;
    return `IMC: ${imcArredondado} → Obesidade.`;
  };

  const mostrarAlerta = () => {
    const res = calcularIMC();
    setResultado(res);

    if (Platform.OS === "web") {
      window.alert(res); // navegador
    } else {
      Alert.alert("Resultado IMC", res); // mobile
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nome:</Text>
      <TextInput
        style={styles.input}
        value={nome}
        onChangeText={setNome}
        placeholder="Digite seu nome"
      />

      <Text style={styles.label}>Idade:</Text>
      <TextInput
        style={styles.input}
        value={idade}
        onChangeText={setIdade}
        placeholder="Digite sua idade"
        keyboardType="numeric"
      />

      <Text style={styles.label}>Altura (em cm):</Text>
      <TextInput
        style={styles.input}
        value={altura}
        onChangeText={setAltura}
        placeholder="Ex: 175"
        keyboardType="numeric"
      />

      <Text style={styles.label}>Peso (em kg):</Text>
      <TextInput
        style={styles.input}
        value={peso}
        onChangeText={setPeso}
        placeholder="Ex: 70"
        keyboardType="numeric"
      />

      <Button title="Calcular IMC" onPress={mostrarAlerta} />

      {resultado !== "" && (
        <Text style={styles.resultado}>
          {nome ? `${nome}, ${resultado}` : resultado}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    padding: 20,
  },
  label: {
    fontSize: 16,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#888",
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 40,
    marginBottom: 10,
  },
  resultado: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
});

export default App;
