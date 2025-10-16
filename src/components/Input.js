import { View, TextInput } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { InputStyles as styles } from "../styles/InputStyles";

export default function Input({
  value,
  onChangeText,
  placeholder,
  onSubmitEditing,
  returnKeyType = "done",
  height = 40,
  fontSize = 16,
}) {
  return (
    <View style={[styles.container, { height }]}>
      <Ionicons name="search" size={20} color="#666" style={styles.icon} />
      <TextInput
        style={[styles.input, { fontSize }]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#999"
        onSubmitEditing={onSubmitEditing}
        returnKeyType={returnKeyType}
      />
    </View>
  );
}
