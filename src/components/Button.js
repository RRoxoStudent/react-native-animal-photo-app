import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { ButtonStyles } from "../styles/ButtonStyles";

export default function Button({ title, onPress, type = "primary" }) {
  return (
    <TouchableOpacity
      style={[styles.button, type === "secondary" && styles.secondary]}
      onPress={onPress}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}
