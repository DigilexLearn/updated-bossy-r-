// app/bossyr/BossyRLevels.js
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function BossyRLevels({ onSelectLevel, onBack }) {
  const levels = [
    { label: "🟢 AR Words", level: "ar", color: "#9acd32" },
    { label: "🟡 ER Words", level: "er", color: "#f0ad4e" },
    { label: "🔵 IR Words", level: "ir", color: "#87ceeb" },
    { label: "🟣 OR Words", level: "or", color: "#9370db" },
    { label: "🔴 UR Words", level: "ur", color: "#d9534f" },
    { label: "⭐ Mixed (All)", level: "mixed", color: "#20c997" },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎯 Choose Your Level</Text>

      {levels.map(({ label, level, color }) => (
        <TouchableOpacity
          key={level}
          style={[styles.levelButton, { backgroundColor: color }]}
          onPress={() => onSelectLevel(level)}
        >
          <Text style={styles.buttonText}>{label}</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity style={styles.backBtn} onPress={onBack}>
        <Text style={styles.buttonText}>⬅ Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "600", marginBottom: 30, textAlign: "center" },
  levelButton: { padding: 15, borderRadius: 10, marginVertical: 10 },
  buttonText: { fontSize: 18, textAlign: "center", color: "#fff" },
  backBtn: { marginTop: 20, padding: 12, backgroundColor: "#FF5722", borderRadius: 10 },
});
