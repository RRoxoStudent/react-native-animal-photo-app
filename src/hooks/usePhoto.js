import { useState } from "react";

let globalPhoto = null;
let setGlobalPhoto = () => {};

export function usePhoto() {
  const [photo, setPhoto] = useState(globalPhoto);

  setGlobalPhoto = setPhoto;

  const savePhoto = (uri) => {
    globalPhoto = uri;
    setPhoto(uri);
  };

  const clearPhoto = () => {
    globalPhoto = null;
    setPhoto(null);
  };

  return { photo, savePhoto, clearPhoto };
}
