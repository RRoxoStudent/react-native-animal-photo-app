import { useState } from "react";
import { fetchRandomAnimalPhoto } from "../services/unsplash";

export function useUnsplash() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getPhotoByQuery = async (query) => {
    if (!query) return null;
    try {
      setLoading(true);
      setError(null);
      const photoUrl = await fetchRandomAnimalPhoto(query);
      return photoUrl;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { getPhotoByQuery, loading, error };
}
