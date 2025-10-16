import { Camera } from "expo-camera";

// Permissão de acesso à câmara

export async function requestCameraPermission() {
  const { status } = await Camera.requestCameraPermissionsAsync();
  return status === "granted";
}
