// app/bossyr/BossyRLearnScreen.js
import React, { useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import * as Speech from "expo-speech";

const exampleWords = {
  ar: ["car", "star", "shark"],
  er: ["her", "term", "fern"],
  ir: ["bird", "shirt", "girl"],
  or: ["fork", "storm", "horse"],
  ur: ["fur", "burn", "turn"],
  mixed: ["car", "storm", "bird", "fruit", "train", "turn"],
};

export default function BossyRLearnScreen({ level, onFinishLearn, onBack }) {
  const words = exampleWords[level] || [];

  useEffect(() => {
    if (level) Speech.speak(`Let's learn the ${level.toUpperCase()} sound!`);
  }, [level]);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📚 Let's Learn "{level?.toUpperCase()}" Sound!</Text>

      {words.map((word, i) => (
        <TouchableOpacity key={i} style={styles.wordBtn} onPress={() => Speech.speak(word)}>
          <Text style={styles.word}>🔊 {word}</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity style={styles.startBtn} onPress={onFinishLearn}>
        <Text style={styles.startText}>🚀 Start Game</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.backBtn} onPress={onBack}>
        <Text style={styles.startText}>⬅ Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center", backgroundColor: "#fff" },
  header: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginBottom: 30 },
  wordBtn: { marginVertical: 8, padding: 12, backgroundColor: "#f0f0f0", borderRadius: 10 },
  word: { fontSize: 20, textAlign: "center" },
  startBtn: { marginTop: 30, backgroundColor: "#4caf50", padding: 15, borderRadius: 10 },
  backBtn: { marginTop: 15, backgroundColor: "#f44336", padding: 15, borderRadius: 10 },
  startText: { color: "#fff", fontSize: 18, textAlign: "center" },
});
