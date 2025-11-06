import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, FlatList, TouchableOpacity } from 'react-native';

export default function App() {
  const [item, setItem] = useState('');
  const [groceryList, setGroceryList] = useState([]);

  const addItem = () => {
    if (item.trim() !== '') {
      setGroceryList([...groceryList, item]);
      setItem('');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛒 My Grocery List</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter Item"
          placeholderTextColor="#8b7e74"
          value={item}
          onChangeText={setItem}
        />

        <TouchableOpacity style={styles.addButton} onPress={addItem}>
          <Text style={styles.addButtonText}>ADD</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={groceryList}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <Text style={styles.itemText}>{item}</Text>
          </View>
        )}
        keyExtractor={(item, index) => index.toString()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e7d5c4', // Beige Mocha background
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#6b4f3f', // Dark mocha brown
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    backgroundColor: '#f7efe6',
    borderColor: '#d6c3b2',
    borderWidth: 1,
    padding: 12,
    borderRadius: 10,
    fontSize: 16,
    color: '#6b4f3f',
  },
  addButton: {
    backgroundColor: '#8b5e3c', // Brown
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12, // Rounded corners
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  listItem: {
    backgroundColor: '#fffaf5',
    borderRadius: 10,
    padding: 15,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: '#d6c3b2',
   
  },
  itemText: {
    fontSize: 18,
    color: '#6b4f3f',
    fontWeight: 'bold'
  },
});
