import { useEffect } from "react";
import { View } from "react-native";
import PhotoView from "../components/PhotoView";
import { usePhoto } from "../hooks/usePhoto";
import * as Sharing from "expo-sharing";
import * as FileSystem from "expo-file-system/legacy";
import { TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";
import { PreviewScreenStyles as styles } from "../styles/PreviewScreenStyles";

export default function PreviewScreen({ navigation }) {
  const { photo, clearPhoto } = usePhoto();

  useEffect(() => {
    if (!photo) {
      navigation.navigate("Camera");
    }
  }, [photo]);

  const handleShare = async () => {
    try {
      if (photo.startsWith("https://")) {
        // Download da imagem para o armazenamento local
        const localPath = FileSystem.cacheDirectory + "shared-image.jpg";
        const downloadedFile = await FileSystem.downloadAsync(photo, localPath);

        await Sharing.shareAsync(downloadedFile.uri);
      } else {
        // Caso seja uma imagem local tirada com a câmara
        await Sharing.shareAsync(photo);
      }
    } catch (error) {
      console.log("Erro ao partilhar:", error);
    }
  };

  const handleDiscard = () => {
    clearPhoto();
    navigation.navigate("Camera");
  };

  if (!photo) return null;

  return (
    <View style={styles.container}>
      <PhotoView uri={photo} />
      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.iconButton, styles.discardButton]}
          onPress={handleDiscard}
        >
          <Feather name="trash-2" size={30} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.iconButton, styles.shareButton]}
          onPress={handleShare}
        >
          <Feather name="share-2" size={30} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
