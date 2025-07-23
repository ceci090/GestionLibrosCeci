import React, { useEffect, useState } from "react";
import axios from "axios";
import { getAuthHeader } from './utils/auth.jsx';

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

  // Cargar lista de autores
  useEffect(() => {
    const obtenerAutores = async () => {
      try {
        const response = await axios.get("https://autorespostgre.somee.com/api/Autor", {headers: getAuthHeader()});
        setListaAutores(response.data);
      } catch (error) {
        console.error("Error al cargar los autores:", error);
      }
    };
    obtenerAutores();
  }, []);

  // Cargar datos de libro a editar
  useEffect(() => {
    if (libroEditando) {
      setTitulo(libroEditando.titulo || "");
      setFechaPublicacion(
        libroEditando.fechaPublicacion?.substring(0, 10) || ""
      );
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
    if (!titulo.trim()) nuevosErrores.titulo = "El título es obligatorio";
    if (!fechaPublicacion)
      nuevosErrores.fechaPublicacion = "La fecha es obligatoria";
    if (!autorLibro.trim())
      nuevosErrores.autorLibro = "El autor es obligatorio";
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleGuardar = async () => {
    if (!validar()) return;

    const nuevoLibro = { titulo, fechaPublicacion, autorLibro };

    try {
      if (libroEditando) {
        await axios.put(
          `https://libreriamysql.somee.com/api/LibroMaterial/${libroEditando.libreriaMaterialId}`,
          nuevoLibro,
          {
          headers: {
            'Content-Type': 'application/json',
            ...getAuthHeader()
          }
        });
        setMensajeExito("¡Libro actualizado exitosamente!");
      } else {
        await axios.post("https://libreriamysql.somee.com/api/LibroMaterial", nuevoLibro, {
          headers: {
            'Content-Type': 'application/json',
            ...getAuthHeader()
          }
        });
        setMensajeExito("¡Libro agregado exitosamente!");
      }

      reloadData();
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (error) {
      console.error("Error al guardar el libro:", error);
    }
  };

  if (!visible) return null;

  return (
    <>
      <div className="modal-backdrop fade show fixed inset-0 bg-black bg-opacity-50 z-40"></div>

      <div className="modal fade show d-block z-50" tabIndex="-1" role="dialog">
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content bg-dark text-white border-0 rounded-4 shadow-lg">
            <div className="modal-header border-bottom border-secondary">
              <h5 className="modal-title logo text-white mt-3 fs-1">
                {libroEditando ? "Actualizar Libro" : "Agregar Libro"}
              </h5>
            </div>

            <div className="modal-body">
              {mensajeExito && (
                <div className="alert alert-success alert-dismissible fade show">
                  {mensajeExito}
                </div>
              )}

              <div className="mb-4">
                <label className="mb-2 fw-semibold">Título:</label>
                <input
                  type="text"
                  className="form-control"
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                />
                {errores.titulo && (
                  <p className="text-danger small mt-1">{errores.titulo}</p>
                )}
              </div>

              <div className="mb-4">
                <label className="mb-2 fw-semibold">Fecha de Publicación:</label>
                <input
                  type="date"
                  className="form-control"
                  value={fechaPublicacion}
                  onChange={(e) => setFechaPublicacion(e.target.value)}
                />
                {errores.fechaPublicacion && (
                  <p className="text-danger small mt-1">
                    {errores.fechaPublicacion}
                  </p>
                )}
              </div>

              <div className="mb-4">
                <label className="mb-2 fw-semibold">Autor:</label>
                <select
                  className={`form-select ${errores.autorLibro ? "is-invalid" : ""}`}
                  value={autorLibro}
                  onChange={(e) => setAutorLibro(e.target.value)}
                >
                  <option value="">-- Selecciona un autor --</option>
                  {listaAutores.map((autor) => (
                    <option key={autor.autorLibroGuid} value={autor.autorLibroGuid}>
                      {autor.nombre} {autor.apellido}
                    </option>
                  ))}
                </select>
                {errores.autorLibro && (
                  <p className="text-danger small mt-1">{errores.autorLibro}</p>
                )}
              </div>
            </div>

            <div className="modal-footer border-top border-secondary">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
                disabled={mensajeExito}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleGuardar}
                disabled={mensajeExito}
              >
                {libroEditando ? "Actualizar" : "Guardar"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FormularioModalLibro;
