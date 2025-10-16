import { UNSPLASH_ACCESS_KEY } from "@env";

const BASE_URL = "https://api.unsplash.com";

// Serviço dedicado (unsplash.js) que encapsula toda a lógica da API. Procura uma foto aleatória do Unsplash com base no termo (query)

export async function fetchRandomAnimalPhoto(query) {
  try {
    const response = await fetch(
      `${BASE_URL}/photos/random?query=${query}&client_id=${UNSPLASH_ACCESS_KEY}`
    );

    if (!response.ok) {
      throw new Error("Erro ao buscar imagem no Unsplash");
    }

    const data = await response.json();
    return data.urls?.regular; // retorna URL da imagem
  } catch (error) {
    console.error("Unsplash API error:", error);
    return null;
  }
}
