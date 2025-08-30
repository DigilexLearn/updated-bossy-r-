// app/(tabs)/BossyRModeSelect.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function BossyRModeSelect({ onSelectMode }) {
  console.log('BossyRModeSelect - onSelectMode type:', typeof onSelectMode);
  
  const handlePress = (mode) => {
    console.log('Button pressed, calling onSelectMode with:', mode);
    if (typeof onSelectMode === 'function') {
      onSelectMode(mode);
    } else {
      console.error('onSelectMode is not a function!');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👋 What would you like to learn?</Text>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: '#4caf50' }]}
        onPress={() => handlePress('vowel')}
      >
        <Text style={styles.buttonText}>🟢 Bossy R with Vowels</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: '#2196f3' }]}
        onPress={() => handlePress('consonant')}
      >
        <Text style={styles.buttonText}>🔵 Bossy R with Consonants</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "600", marginBottom: 40, textAlign: "center" },
  button: { padding: 16, borderRadius: 10, marginVertical: 12 },
  buttonText: { color: "#fff", fontSize: 18, textAlign: "center" },
});