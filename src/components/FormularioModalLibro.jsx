import React, { useEffect, useState } from "react";
import { fetchWithAuth } from "./utils/fetchWithAuth.jsx";
import '../App.css'; // o la ruta correcta hacia tu CSS

const FormularioModalLibro = ({
  visible,
  onClose,
  libroEditando,
  reloadData,
}) => {
  const [titulo, setTitulo] = useState("");
  const [fechaPublicacion, setFechaPublicacion] = useState("");
  const [autorLibro, setAutorLibro] = useState("");
  const [errores, setErrores] = useState({});
  const [mensajeExito, setMensajeExito] = useState(null);
  const [listaAutores, setListaAutores] = useState([]);

  useEffect(() => {
    const obtenerAutores = async () => {
      try {
        const response = await fetchWithAuth("https://autorcecisitio.somee.com/api/Autor");
        if (!response.ok) throw new Error("No se pudieron cargar los autores");
        const data = await response.json();
        setListaAutores(data);
      } catch (error) {
        console.error("Error al cargar autores:", error);
      }
    };
    obtenerAutores();
  }, []);

  useEffect(() => {
    if (libroEditando) {
      setTitulo(libroEditando.titulo || "");
      setFechaPublicacion(libroEditando.fechaPublicacion?.substring(0, 10) || "");
      setAutorLibro(libroEditando.autorLibro || "");
    } else {
      setTitulo("");
      setFechaPublicacion("");
      setAutorLibro("");
    }
    setErrores({});
    setMensajeExito(null);
  }, [libroEditando, visible]);

  const validar = () => {
    const nuevosErrores = {};
    if (!titulo.trim()) nuevosErrores.titulo = "El título es requerido";
    if (!fechaPublicacion) nuevosErrores.fechaPublicacion = "Por favor selecciona una fecha";
    if (!autorLibro.trim()) nuevosErrores.autorLibro = "Debes elegir un autor";
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleGuardar = async () => {
    if (!validar()) return;

    const nuevoLibro = { titulo, fechaPublicacion, autorLibro };

    try {
      let response;

      if (libroEditando) {
        response = await fetchWithAuth(
          `https://librocecisitio.somee.com/api/LibroMaterial/${libroEditando.libreriaMaterialId}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(nuevoLibro),
          }
        );
        if (!response.ok) throw new Error("No se pudo actualizar el libro");
        setMensajeExito("¡Libro modificado con éxito!");
      } else {
        response = await fetchWithAuth("https://librocecisitio.somee.com/api/LibroMaterial", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(nuevoLibro),
        });
        if (!response.ok) throw new Error("No se pudo agregar el libro");
        setMensajeExito("¡Libro añadido correctamente!");
      }

      reloadData();
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (error) {
      console.error("Hubo un error al guardar el libro:", error);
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
        onClick={(e) => e.stopPropagation()} // evita cerrar al hacer click dentro del modal
      >
        <div className="modal-formulario-header">
          <h5>{libroEditando ? "Editar Libro" : "Nuevo Libro"}</h5>
        </div>

        <div className="modal-formulario-body">
          {mensajeExito && <div className="modal-formulario-exito">{mensajeExito}</div>}

          <div className="modal-formulario-campo">
            <label>Título:</label>
            <input
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
            />
            {errores.titulo && <p className="modal-formulario-error">{errores.titulo}</p>}
          </div>

          <div className="modal-formulario-campo">
            <label>Fecha de publicación:</label>
            <input
              type="date"
              value={fechaPublicacion}
              onChange={(e) => setFechaPublicacion(e.target.value)}
            />
            {errores.fechaPublicacion && (
              <p className="modal-formulario-error">{errores.fechaPublicacion}</p>
            )}
          </div>

          <div className="modal-formulario-campo">
            <label>Autor:</label>
            <select
              value={autorLibro}
              onChange={(e) => setAutorLibro(e.target.value)}
            >
              <option value="">-- Elige un autor --</option>
              {listaAutores.map((autor) => (
                <option key={autor.autorLibroGuid} value={autor.autorLibroGuid}>
                  {autor.nombre} {autor.apellido}
                </option>
              ))}
            </select>
            {errores.autorLibro && (
              <p className="modal-formulario-error">{errores.autorLibro}</p>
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
            {libroEditando ? "Guardar Cambios" : "Guardar Libro"}
          </button>
        </div>
      </div>
    </>
  );
};

export default FormularioModalLibro;
