import React, { useEffect, useState } from "react";
import axios from "axios";
import { getAuthHeader } from './utils/auth.jsx';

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
            setFechaNacimiento(
                autorEditando.fechaNacimiento?.substring(0, 10) || ""
            );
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
        if (!nombre.trim()) nuevosErrores.nombre = "El nombre es obligatorio";
        if (!apellido.trim()) nuevosErrores.apellido = "El apellido es obligatorio";
        if (!fechaNacimiento)
            nuevosErrores.fechaNacimiento = "La fecha es obligatoria";
        setErrores(nuevosErrores);
        return Object.keys(nuevosErrores).length === 0;
    };

    const handleGuardar = async () => {
        const nuevoAutor = {
            autorLibroGuid: autorEditando?.autorLibroGuid,
            nombre,
            apellido,
            fechaNacimiento,
        };

        try {
            if (autorEditando) {
                await axios.put(
                    `https://autorespostgre.somee.com/api/Autor/${autorEditando.autorLibroGuid}`,
                    nuevoAutor,
                    {
                        headers: {
                            'Content-Type': 'application/json',
                            ...getAuthHeader()
                        }
                    });
                setMensajeExito("¡Autor actualizado exitosamente!");
            } else {
                await axios.post("https://autorespostgre.somee.com/api/Autor", nuevoAutor, {
                headers: {
                    'Content-Type': 'application/json',
                    ...getAuthHeader()
                }
            });
                setMensajeExito("¡Autor agregado exitosamente!");
            }

            reloadData();
            setTimeout(() => onClose(), 2000);
        } catch (error) {
            console.error("Error al guardar el autor:", error);
        }
    };


    if (!visible) return null;

    return (
        <>
            {/* Backdrop */}
            <div className="modal-backdrop fade show fixed inset-0 bg-black bg-opacity-50 z-40"></div>

            {/* Modal */}
            <div className="modal fade show d-block z-50" tabIndex="-1" role="dialog">
                <div className="modal-dialog modal-dialog-centered" role="document">
                    <div className="modal-content bg-dark text-white border-0 rounded-4 shadow-lg">
                        <div className="modal-header border-bottom border-secondary">
                            <h5 className="modal-title logo text-white mt-3 fs-1">
                                {autorEditando ? "Actualizar Autor" : "Agregar Autor"}
                            </h5>
                        </div>

                        <div className="modal-body">
                            {mensajeExito && (
                                <div className="alert alert-success alert-dismissible fade show">
                                    {mensajeExito}
                                </div>
                            )}

                            <div className="mb-4">
                                <label className="mb-2 fw-semibold">Nombre:</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={nombre}
                                    onChange={(e) => setNombre(e.target.value)}
                                />
                                {errores.nombre && (
                                    <p className="text-danger small mt-1">{errores.nombre}</p>
                                )}
                            </div>

                            <div className="mb-4">
                                <label className="mb-2 fw-semibold">Apellido:</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={apellido}
                                    onChange={(e) => setApellido(e.target.value)}
                                />
                                {errores.apellido && (
                                    <p className="text-danger small mt-1">{errores.apellido}</p>
                                )}
                            </div>

                            <div className="mb-4">
                                <label className="mb-2 fw-semibold">Fecha de nacimiento:</label>
                                <input
                                    type="date"
                                    className="form-control"
                                    value={fechaNacimiento}
                                    onChange={(e) => setFechaNacimiento(e.target.value)}
                                />
                                {errores.fechaNacimiento && (
                                    <p className="text-danger small mt-1">
                                        {errores.fechaNacimiento}
                                    </p>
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
                                {autorEditando ? "Actualizar" : "Guardar"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default FormularioModalAutor;
