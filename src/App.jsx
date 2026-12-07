import { useState } from "react";
import ListaEquipos from "./components/ListaEquipos/ListaEquipos";
import FormularioPrestamo from "./components/FormularioPrestamo/FormularioPrestamo";
import "./App.css";

function App() {
  const [equipoSeleccionado, setEquipoSeleccionado] = useState(null);

  return (
    <main>
      <header>
        <h1>Sistema de Préstamo de Equipos</h1>
        <p>Laboratorio de Redes y Hardware</p>
      </header>

      <ListaEquipos
        seleccionarEquipo={setEquipoSeleccionado}
      />

      <FormularioPrestamo
        equipo={equipoSeleccionado}
      />
    </main>
  );
}

export default App;