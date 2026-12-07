import { useEffect, useState } from "react";
import { obtenerEquipos } from "../../services/equipoService";
import "./ListaEquipos.css";

const ListaEquipos = ({ seleccionarEquipo }) => {

  const [equipos, setEquipos] = useState([]);

  useEffect(() => {
    const cargarEquipos = async () => {
      try {
        const datos = await obtenerEquipos();
        setEquipos(datos);
      } catch (error) {
        console.error("Error al cargar los equipos:", error);
      }
    };

    cargarEquipos();
  }, []);

  return (
    <section className="contenedor-equipos">
      <h2>Catálogo de equipos</h2>

      {equipos.length > 0 ? (
        <div className="lista-tarjetas">
          {equipos.map((equipo) => (
            <article className="tarjeta-equipo" key={equipo.id}>
              <h3>{equipo.nombre}</h3>
              <p><strong>Categoría:</strong> {equipo.categoria}</p>
              <p><strong>Estado:</strong> {equipo.estado}</p>

              <button
                onClick={() => seleccionarEquipo(equipo)}
                disabled={equipo.estado !== "Disponible"}
              >
                Seleccionar para préstamo
              </button>
            </article>
          ))}
        </div>
      ) : (
        <p>No hay equipos registrados.</p>
      )}
    </section>
  );
};

export default ListaEquipos;
