import React, { useEffect, useState } from "react";
import { fetchWithAuth } from "./utils/fetchWithAuth.jsx";
import '../App.css'; // o la ruta correcta hacia tu CSS

const FormularioModalAutor = ({
  visible,
  onClose,
  autorEditando,
  reloadData,
}) => {
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [fechaNacimiento, setFechaNacimiento] = useState("");
  const [errores, setErrores] = useState({});
  const [mensajeExito, setMensajeExito] = useState(null);

  useEffect(() => {
    if (autorEditando) {
      setNombre(autorEditando.nombre || "");
      setApellido(autorEditando.apellido || "");
      setFechaNacimiento(autorEditando.fechaNacimiento?.substring(0, 10) || "");
    } else {
      setNombre("");
      setApellido("");
      setFechaNacimiento("");
    }
    setErrores({});
    setMensajeExito(null);
  }, [autorEditando, visible]);

  const validar = () => {
    const nuevosErrores = {};
    if (!nombre.trim()) nuevosErrores.nombre = "Por favor, ingresa el nombre";
    if (!apellido.trim()) nuevosErrores.apellido = "Por favor, ingresa el apellido";
    if (!fechaNacimiento) nuevosErrores.fechaNacimiento = "La fecha es requerida";
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleGuardar = async () => {
    if (!validar()) return;

    const nuevoAutor = autorEditando
      ? {
          autorLibroGuid: autorEditando.autorLibroGuid,
          nombre,
          apellido,
          fechaNacimiento: new Date(fechaNacimiento).toISOString(),
        }
      : {
          nombre,
          apellido,
          fechaNacimiento: new Date(fechaNacimiento).toISOString(),
        };

    try {
      const url = autorEditando
        ? `https://autorcecisitio.somee.com/api/Autor/${autorEditando.autorLibroGuid}`
        : `https://autorcecisitio.somee.com/api/Autor`;

      const method = autorEditando ? "PUT" : "POST";

      const response = await fetchWithAuth(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevoAutor),
      });

      if (!response.ok) throw new Error("Hubo un problema al guardar la información del autor");

      setMensajeExito(
        autorEditando
          ? "¡Datos del autor actualizados con éxito!"
          : "¡Autor registrado correctamente!"
      );

      reloadData();
      setTimeout(() => onClose(), 2000);
    } catch (error) {
      console.error("Error guardando al autor:", error);
    }
  };

  if (!visible) return null;

  return (
    <>
      <div className="modal-formulario-backdrop" onClick={onClose}></div>

      <div
        tabIndex="-1"
        role="dialog"
        aria-modal="true"
        className="modal-formulario-container"
        onClick={(e) => e.stopPropagation()} // Evita cerrar modal al click dentro
      >
        <div className="modal-formulario-header">
          <h5>{autorEditando ? "Editar Autor" : "Nuevo Autor"}</h5>
        </div>

        <div className="modal-formulario-body">
          {mensajeExito && <div className="modal-formulario-exito">{mensajeExito}</div>}

          <div className="modal-formulario-campo">
            <label>Nombre:</label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
            {errores.nombre && <p className="modal-formulario-error">{errores.nombre}</p>}
          </div>

          <div className="modal-formulario-campo">
            <label>Apellido:</label>
            <input
              type="text"
              value={apellido}
              onChange={(e) => setApellido(e.target.value)}
            />
            {errores.apellido && <p className="modal-formulario-error">{errores.apellido}</p>}
          </div>

          <div className="modal-formulario-campo">
            <label>Fecha de nacimiento:</label>
            <input
              type="date"
              value={fechaNacimiento}
              onChange={(e) => setFechaNacimiento(e.target.value)}
            />
            {errores.fechaNacimiento && (
              <p className="modal-formulario-error">{errores.fechaNacimiento}</p>
            )}
          </div>
        </div>

        <div className="modal-formulario-footer">
          <button
            type="button"
            onClick={onClose}
            disabled={!!mensajeExito}
            className="modal-formulario-btn-cerrar"
          >
            Cerrar
          </button>
          <button
            type="button"
            onClick={handleGuardar}
            disabled={!!mensajeExito}
            className="modal-formulario-btn-guardar"
          >
            {autorEditando ? "Guardar Cambios" : "Agregar Autor"}
          </button>
        </div>
      </div>
    </>
  );
};

export default FormularioModalAutor;
