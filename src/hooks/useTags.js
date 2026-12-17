import { useCallback, useEffect, useState } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../firebase";
import { DEFAULT_TAGS } from "../utils/constants";

const CACHE_PREFIX = "finanzas_tags_";

function leerCache(uid) {
  if (!uid) return null;
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + uid);
    if (!raw) return null;
    const tags = JSON.parse(raw);
    return Array.isArray(tags) && tags.length > 0 ? tags : null;
  } catch {
    return null;
  }
}

function guardarCache(uid, tags) {
  if (!uid) return;
  try {
    localStorage.setItem(CACHE_PREFIX + uid, JSON.stringify(tags));
  } catch {
    // Sin espacio o almacenamiento bloqueado: la app sigue funcionando.
  }
}

export function useTags(user, showToast) {
  const uid = user?.uid || null;
  const [tags, setTags] = useState(() =>
    uid ? leerCache(uid) : DEFAULT_TAGS,
  );
  const [tagsReady, setTagsReady] = useState(() => {
    if (!uid) return true;
    return !!leerCache(uid);
  });
  const [prevUid, setPrevUid] = useState(uid);

  if (uid !== prevUid) {
    const cached = uid ? leerCache(uid) : null;
    setPrevUid(uid);
    setTags(uid ? cached : DEFAULT_TAGS);
    setTagsReady(!uid || !!cached);
  }

  useEffect(() => {
    if (!user) return undefined;

    let activo = true;
    (async () => {
      try {
        const ref = doc(db, "config_usuarios", user.uid);
        const snap = await getDoc(ref);
        if (!activo) return;

        const guardados =
          snap.exists() && snap.data().tags?.length
            ? snap.data().tags
            : DEFAULT_TAGS;

        setTags(guardados);
        guardarCache(user.uid, guardados);
        setTagsReady(true);
      } catch (err) {
        console.error("Error al cargar tags:", err);
        if (!activo) return;
        setTags(DEFAULT_TAGS);
        setTagsReady(true);
        showToast("No se pudieron cargar tus favoritos", "info");
      }
    })();

    return () => {
      activo = false;
    };
  }, [user, showToast]);

  const guardarTags = useCallback(
    async (lista) => {
      setTags(lista);
      setTagsReady(true);
      if (user) {
        guardarCache(user.uid, lista);
        try {
          await setDoc(doc(db, "config_usuarios", user.uid), { tags: lista });
          showToast("Favoritos actualizados", "success");
        } catch (err) {
          console.error("Error al guardar tags:", err);
          showToast("Error al guardar favoritos", "error");
        }
      }
    },
    [user, showToast],
  );

  return { tags, tagsReady, guardarTags };
}
