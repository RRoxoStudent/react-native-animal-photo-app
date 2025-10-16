import { StyleSheet } from "react-native";

export const PreviewScreenStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  actions: {
    position: "absolute",
    bottom: 40,
    alignSelf: "center",
  },
  iconButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: "center",
    justifyContent: "center",
  },
  actions: {
    position: "absolute",
    bottom: 40,
    flexDirection: "row",
    justifyContent: "space-evenly",
    width: "100%",
  },
});
