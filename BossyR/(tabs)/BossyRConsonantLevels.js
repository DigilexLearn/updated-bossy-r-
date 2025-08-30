// app/(tabs)/BossyRConsonantLevels.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function BossyRConsonantLevels({ onSelectLevel, onBack }) {
  const levels = [
    { label: 'BR Words', level: 'br' },
    { label: 'CR Words', level: 'cr' },
    { label: 'DR Words', level: 'dr' },
    { label: 'FR Words', level: 'fr' },
    { label: 'GR Words', level: 'gr' },
    { label: 'PR Words', level: 'pr' },
    { label: 'TR Words', level: 'tr' },
    { label: 'Mixed', level: 'consonant-mixed' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🧠 Bossy R with Consonants</Text>

      {levels.map(({ label, level }) => (
        <TouchableOpacity
          key={level}
          style={styles.levelButton}
          onPress={() => onSelectLevel(level)}
        >
          <Text style={styles.buttonText}>🔡 {label}</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Text style={styles.buttonText}>⬅ Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 30,
    textAlign: 'center',
  },
  levelButton: {
    padding: 15,
    borderRadius: 10,
    backgroundColor: '#607d8b',
    marginVertical: 10,
  },
  backButton: {
    padding: 15,
    borderRadius: 10,
    backgroundColor: '#f44336',
    marginTop: 20,
  },
  buttonText: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
  },
});
