import {
  collection,
  addDoc,
  Timestamp
} from "firebase/firestore";

import { db } from "../Firebase/config";

const prestamosRef = collection(db, "prestamos");

// Registrar un nuevo préstamo
export const registrarPrestamo = async (prestamo) => {
  try {
    const documento = await addDoc(prestamosRef, {
      ...prestamo,
      fecha: Timestamp.now()
    });

    console.log("Préstamo registrado:", documento.id);

    return documento.id;

  } catch (error) {
    console.error("Error al registrar el préstamo:", error);
    throw error;
  }
};
