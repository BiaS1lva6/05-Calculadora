import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';


export default function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");


  return (
    <View style={styles.container}>
     <View style={styles.display}>
        <Text style={styles.inputText}>{input || "0"}</Text>
        <Text style={styles.resultText}>{result}</Text>
     </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#222",
    padding: 10,
    justifyContent: "flex-end",
  },
  display: {
    marginBottom:12,
    alignItems: "flex-end",
  },
  inputText:{
    color: "#fff",
    fontSize: 22,
  },
  resultText:{
    color: "#0f0",
    fontSize: 35,
    fontWeight: "bold",
  }

});

