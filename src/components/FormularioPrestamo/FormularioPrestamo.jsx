import { registrarPrestamo } from "../../services/prestamoService";
import "./FormularioPrestamo.css";

const FormularioPrestamo = ({ equipo }) => {

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const prestamo = {
      equipoId: equipo.id,
      equipoNombre: equipo.nombre,
      nombreEstudiante: formData.get("nombreEstudiante").trim(),
      codigoEstudiante: formData.get("codigoEstudiante").trim()
    };

    try {
      await registrarPrestamo(prestamo);

      alert("¡Solicitud de préstamo registrada correctamente!");

      e.target.reset();

    } catch (error) {
      alert("No se pudo registrar la solicitud de préstamo.");
    }
  };

  if (!equipo) {
    return (
      <section className="contenedor-prestamo">
        <p>Selecciona un equipo para solicitar el préstamo.</p>
      </section>
    );
  }

  return (
    <section className="contenedor-prestamo">
      <h2>Formulario de préstamo</h2>

      <p>
        <strong>Equipo seleccionado:</strong> {equipo.nombre}
      </p>

      <form onSubmit={handleSubmit}>
        <label>Nombre del estudiante</label>
        <input
          type="text"
          name="nombreEstudiante"
          placeholder="Ingrese su nombre completo"
          required
        />

        <label>Código del estudiante</label>
        <input
          type="text"
          name="codigoEstudiante"
          placeholder="Ingrese su código"
          required
        />

        <button type="submit">
          Registrar préstamo
        </button>
      </form>
    </section>
  );
};

export default FormularioPrestamo;
