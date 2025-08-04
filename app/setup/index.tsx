import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { ActivityIndicator, Button, Card, HelperText, TextInput } from 'react-native-paper';

const SetupBudgetScreen: React.FC = () => {
  const navigation = useNavigation();
  const [clothing, setClothing] = useState('');
  const [food, setFood] = useState('');
  const [entertainment, setEntertainment] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isNumeric = (val: string) => /^\d+(\.\d{1,2})?$/.test(val);

  const handleSave = async () => {
    setError('');
    if (!clothing || !food || !entertainment) {
      setError('Please fill all fields.');
      return;
    }
    if (!isNumeric(clothing) || !isNumeric(food) || !isNumeric(entertainment)) {
      setError('All budgets must be numeric values.');
      return;
    }
    setLoading(true);
    try {
      await AsyncStorage.setItem(
        '@user_budget',
        JSON.stringify({ clothing, food, entertainment })
      );
      setLoading(false);
      // navigation.navigate('Home');
    } catch (e) {
      setLoading(false);
      setError('Failed to save budget. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Title title="Setup Your Monthly Budget" />
        <Card.Content>
          <TextInput
            label="Clothing"
            value={clothing}
            onChangeText={setClothing}
            keyboardType="numeric"
            style={styles.input}
          />
          <TextInput
            label="Food"
            value={food}
            onChangeText={setFood}
            keyboardType="numeric"
            style={styles.input}
          />
          <TextInput
            label="Entertainment"
            value={entertainment}
            onChangeText={setEntertainment}
            keyboardType="numeric"
            style={styles.input}
          />
          {error ? <HelperText type="error" visible>{error}</HelperText> : null}
          {loading ? (
            <ActivityIndicator animating size="large" style={styles.loading} />
          ) : (
            <Button mode="contained" onPress={handleSave} style={styles.button}>
              Save
            </Button>
          )}
        </Card.Content>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#f6f6f6',
  },
  card: {
    padding: 8,
    elevation: 4,
  },
  input: {
    marginBottom: 12,
    backgroundColor: 'white',
  },
  button: {
    marginTop: 8,
  },
  loading: {
    marginTop: 8,
  },
});

export default SetupBudgetScreen;
