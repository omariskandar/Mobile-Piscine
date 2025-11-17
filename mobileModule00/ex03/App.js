import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, Dimensions } from 'react-native';

export default function App() {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('0');

  const handleButtonPress = (value) => {
    console.log(value);

    if (value === 'AC') {
      // Clear all
      setExpression('');
      setResult('0');
    } else if (value === 'C') {
      // Delete last character
      setExpression(expression.slice(0, -1));
      setResult('0');
    } else if (value === '=') {
      // Calculate result
      calculateResult();
    } else {
      // Add to expression
      setExpression(expression + value);
    }
  };

  const calculateResult = () => {
    try {
      if (expression === '') {
        setResult('0');
        return;
      }

      // Evaluate the expression
      // Using Function constructor for safe evaluation
      const evalResult = Function('"use strict"; return (' + expression + ')')();
      
      // Format result (remove unnecessary decimals)
      const formattedResult = Number.isInteger(evalResult) 
        ? evalResult.toString() 
        : parseFloat(evalResult.toFixed(10)).toString();
      
      setResult(formattedResult);
    } catch (error) {
      setResult('Error');
      console.log('Calculation error:', error);
    }
  };

  const renderButton = (value, flex = 1, bgColor = '#505050') => {
    return (
      <TouchableOpacity
        style={[styles.button, { flex, backgroundColor: bgColor }]}
        onPress={() => handleButtonPress(value)}
      >
        <Text style={styles.buttonText}>{value}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* AppBar */}
      <View style={styles.appBar}>
        <Text style={styles.appBarTitle}>Calculator</Text>
      </View>

      {/* Display Area */}
      <View style={styles.displayContainer}>
        <Text 
          style={styles.expressionText}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {expression || '0'}
        </Text>
        <Text 
          style={styles.resultText}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {result}
        </Text>
      </View>

      {/* Buttons */}
      <View style={styles.buttonsContainer}>
        {/* Row 1: AC, C, /, * */}
        <View style={styles.row}>
          {renderButton('AC', 1, '#A5A5A5')}
          {renderButton('C', 1, '#A5A5A5')}
          {renderButton('/', 1, '#FF9500')}
          {renderButton('*', 1, '#FF9500')}
        </View>

        {/* Row 2: 7, 8, 9, - */}
        <View style={styles.row}>
          {renderButton('7')}
          {renderButton('8')}
          {renderButton('9')}
          {renderButton('-', 1, '#FF9500')}
        </View>

        {/* Row 3: 4, 5, 6, + */}
        <View style={styles.row}>
          {renderButton('4')}
          {renderButton('5')}
          {renderButton('6')}
          {renderButton('+', 1, '#FF9500')}
        </View>

        {/* Row 4: 1, 2, 3, = */}
        <View style={styles.row}>
          {renderButton('1')}
          {renderButton('2')}
          {renderButton('3')}
          {renderButton('=', 1, '#FF9500')}
        </View>

        {/* Row 5: 0, . */}
        <View style={styles.row}>
          {renderButton('0', 2)}
          {renderButton('.')}
        </View>
      </View>
    </View>
  );
}

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  appBar: {
    width: '100%',
    height: 60,
    backgroundColor: '#1C1C1C',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 10,
  },
  appBarTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  displayContainer: {
    flex: 2,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: 20,
    backgroundColor: '#000',
  },
  expressionText: {
    color: '#A5A5A5',
    fontSize: 30,
    marginBottom: 10,
    maxWidth: '100%',
  },
  resultText: {
    color: '#fff',
    fontSize: 60,
    fontWeight: '300',
    maxWidth: '100%',
  },
  buttonsContainer: {
    flex: 3,
    padding: 10,
  },
  row: {
    flex: 1,
    flexDirection: 'row',
    marginBottom: 10,
  },
  button: {
    margin: 5,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 70,
  },
  buttonText: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '400',
  },
});
