import { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { CameraView } from "expo-camera";
import Input from "../components/Input";
import { requestCameraPermission } from "../services/camera";
import { usePhoto } from "../hooks/usePhoto";
import { useUnsplash } from "../hooks/useUnsplash";
import { TouchableOpacity } from "react-native";
import { CameraScreenStyles as styles } from "../styles/CameraScreenStyles";

export default function CameraScreen({ navigation }) {
  const [hasPermission, setHasPermission] = useState(null);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const cameraRef = useRef(null);
  const { savePhoto } = usePhoto();
  const { getPhotoByQuery } = useUnsplash();

  useEffect(() => {
    (async () => {
      const granted = await requestCameraPermission();
      setHasPermission(granted);
      if (!granted) {
        Alert.alert(
          "Permissão negada",
          "Precisamos de acesso à câmara para tirar fotos."
        );
      }
    })();
  }, []);

  const takePicture = async () => {
    if (!isCameraReady || !cameraRef.current) return;
    try {
      const photo = await cameraRef.current.takePictureAsync();
      savePhoto(photo.uri);
      navigation.navigate("Preview");
    } catch (error) {
      console.error("Erro ao tirar foto:", error);
    }
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) return;
    const photoUrl = await getPhotoByQuery(searchTerm);
    if (photoUrl) {
      savePhoto(photoUrl);
      navigation.navigate("Preview");
    } else {
      Alert.alert("Erro", "Não foi possível encontrar uma imagem.");
    }
  };

  if (hasPermission === null) {
    return (
      <View style={styles.center}>
        <Text>A pedir permissão da câmara...</Text>
      </View>
    );
  }

  if (!hasPermission) {
    return (
      <View style={styles.center}>
        <Text>Permissão não concedida.</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <StatusBar style="auto" />
      <View style={styles.cameraContainer}>
        <CameraView
          ref={cameraRef}
          style={styles.camera}
          facing="back"
          onCameraReady={() => setIsCameraReady(true)}
        >
          {/* Campo de pesquisa dentro da frame, topo */}
          <View style={styles.searchContainer}>
            <Input
              value={searchTerm}
              onChangeText={setSearchTerm}
              placeholder="Pesquisar animal (ex: dog, cat...)"
              returnKeyType="search"
              onSubmitEditing={handleSearch}
            />
          </View>

          {/* Botão circular */}
          <View style={styles.bottomControls}>
            <TouchableOpacity onPress={takePicture} activeOpacity={0.7}>
              <View style={styles.shutterOuter}>
                <View style={styles.shutterInner} />
              </View>
            </TouchableOpacity>
          </View>
        </CameraView>
      </View>
    </KeyboardAvoidingView>
  );
}
