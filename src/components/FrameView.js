import { View } from "react-native";
import { FrameViewStyles as styles } from "../styles/FrameViewStyles";

export default function FrameView({ children }) {
  return (
    <View style={styles.outerWrapper}>
      <View style={styles.deviceFrame}>
        <View style={styles.screenArea}>{children}</View>
      </View>
    </View>
  );
}
