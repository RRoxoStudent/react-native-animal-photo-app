import { StyleSheet } from "react-native";

export const FrameViewStyles = StyleSheet.create({
  outerWrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ECEFF1",
  },
  deviceFrame: {
    width: "100%",
    height: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 10,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 1,
    borderColor: "#CFD8DC",
  },
  screenArea: {
    flex: 1,
    marginTop: 17,
    marginBottom: -1,
    backgroundColor: "#000",
    borderRadius: 30,
    overflow: "hidden",
  },
});
