import {
  collection,
  getDocs
} from "firebase/firestore";

import { db } from "../Firebase/config";

// Referencia a la colección equipos
const equiposRef = collection(db, "equipos");

// Consultar todos los equipos
export const obtenerEquipos = async () => {
  try {
    const consulta = await getDocs(equiposRef);

    const equipos = consulta.docs.map((documento) => ({
      id: documento.id,
      ...documento.data()
    }));

    return equipos;

  } catch (error) {
    console.error("Error al consultar los equipos:", error);
    throw error;
  }
};