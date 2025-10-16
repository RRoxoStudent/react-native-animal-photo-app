import { Image } from "react-native";
import { PhotoViewStyles as styles } from "../styles/PhotoViewStyles";

export default function PhotoView({ uri }) {
  if (!uri) return null;

  return <Image source={{ uri }} style={styles.image} />;
}
