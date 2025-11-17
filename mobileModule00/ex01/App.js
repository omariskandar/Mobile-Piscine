import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';

export default function App() {
  const [isHelloWorld, setIsHelloWorld] = useState(false);

  const handlePress = () => {
    console.log("Button pressed");
    setIsHelloWorld(!isHelloWorld);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        {isHelloWorld ? "Hello World!" : "Initial Text"}
      </Text>
      <View style={styles.buttonContainer}>
        <Button title="Click me" onPress={handlePress} />
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 20,
    marginBottom: 20,
  },
  buttonContainer: {
    marginTop: 10,
  },
});
