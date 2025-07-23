import React, { useEffect, useState } from "react";
import {
    flexRender,
    getCoreRowModel,
    useReactTable,
} from '@tanstack/react-table';
import axios from "axios";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import ModalConfirmacion from "./ModalConfirmacion.jsx"; // Asegúrate de importar el modal
import FormularioModalAutor from "./FormularioModalAutor.jsx"; // Si aún no lo tenías aquí
import { getAuthHeader } from './utils/auth.jsx';

const ListaAutores = () => {
    const [autores, setAutores] = useState([]);
    const [busqueda, setBusqueda] = useState("");
    const [autoresFiltrados, setAutoresFiltrados] = useState([]);
    const [autorEditando, setAutorEditando] = useState(null);
    const [autorAEliminar, setAutorAEliminar] = useState(null);
    const [modalConfirmacionOpen, setModalConfirmacionOpen] = useState(false);
    const [modalAutorOpen, setModalAutorOpen] = useState(false);
    const [mensajeExito, setMensajeExito] = useState(null);

    const fetchAutores = async () => {
        try {
            const response = await axios.get("https://autorespostgre.somee.com/api/Autor", {headers: getAuthHeader()});
            setAutores(response.data);
            setAutoresFiltrados(response.data);
        } catch (error) {
            console.error("Error al obtener los autores:", error);
            console.error("a lo mejor es el token", error);
        }
    };

    useEffect(() => {
        fetchAutores();
    }, []);

    useEffect(() => {
        const timer = setTimeout(async () => {
            const filtro = busqueda.trim().toLowerCase();

            if (!filtro) {
                setAutoresFiltrados(autores);
                return;
            }

            const esGuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
                filtro
            );

            if (esGuid) {
                try {
                    const response = await axios.get(`https://autorespostgre.somee.com/api/Autor/${filtro}`, {headers: getAuthHeader()});
                    setAutoresFiltrados([response.data]); // Solo un autor
                } catch (error) {
                    console.warn("GUID no encontrado o error en la consulta:", error);
                    setAutoresFiltrados([]); // No mostrar nada si no se encontró
                }
            } else {
                // Búsqueda por nombre
                setAutoresFiltrados(
                    autores.filter((autor) =>
                        autor.nombre.toLowerCase().includes(filtro)
                    )
                );
            }
        }, 300);

        return () => clearTimeout(timer);
    }, [busqueda, autores]);


    const handleEliminarClick = (id) => {
        setAutorAEliminar(id);
        setModalConfirmacionOpen(true);
    };

    const confirmarEliminacionAutor = async () => {
        try {
            await axios.delete(`https://autorespostgre.somee.com/api/Autor/${autorAEliminar}`, {headers: getAuthHeader()});
            setMensajeExito("¡Autor eliminado exitosamente!");
            setModalConfirmacionOpen(false);
            fetchAutores();

            setTimeout(() => {
                setMensajeExito(null);
            }, 3000);
        } catch (error) {
            console.error("Error al eliminar el autor:", error);
        }
    };

    const handleEditarClick = (autor) => {
        setAutorEditando(autor);
        setModalAutorOpen(true);
    };

    const columns = [
        {
            accessorKey: "nombre",
            header: "Nombre",
            cell: (info) => info.getValue(),
        },
        {
            accessorKey: "apellido",
            header: "Apellido",
            cell: (info) => info.getValue(),
        },
        {
            accessorKey: "fechaNacimiento",
            header: "Fecha de nacimiento",
            cell: (info) => new Date(info.getValue()).toLocaleDateString(),
        },
        {
            header: "Acciones",
            cell: ({ row }) => (
                <div className="flex gap-2 justify-center">
                    <button
                        onClick={() => handleEditarClick(row.original)}
                        className="btn btn-warning btn-sm py-1 px-2"
                        title="Editar"
                    >
                        <FiEdit className="mb-1" />
                    </button>
                    <button
                        onClick={() => handleEliminarClick(row.original.autorLibroGuid)}
                        className="btn btn-danger btn-sm py-1 px-2"
                        title="Eliminar"
                    >
                        <FiTrash2 className="mb-1" />
                    </button>
                </div>
            ),
        },
    ];

    const table = useReactTable({
        data: autoresFiltrados,
        columns,
        getCoreRowModel: getCoreRowModel(),
    });

    return (
        <section className="max-w-7xl mx-auto px-4 py-6">
            <div className="glass-container p-6 rounded-3xl shadow-xl">

                {mensajeExito && (
                    <div className="alert alert-success alert-dismissible fade show mb-4 text-black">
                        {mensajeExito}
                    </div>
                )}

                <div className="d-flex flex-column flex-md-row align-items-center gap-3 mb-6">
                    <div className="d-flex align-items-center" style={{ width: "900px" }}>
                        <div className="input-group">
                            <input
                                type="text"
                                value={busqueda}
                                onChange={(e) => setBusqueda(e.target.value)}
                                placeholder="Buscar por nombre..."
                                className="form-control text-black"
                            />
                        </div>
                    </div>

                    <div className="ms-md-4">
                        <button
                            onClick={() => {
                                setAutorEditando(null);
                                setModalAutorOpen(true);
                            }}
                            className="btn btn-success btn-sm"
                        >
                            Nuevo Autor
                        </button>
                    </div>
                </div>

                <div className="table-container">
                    {autoresFiltrados.length === 0 ? (
                        <p className="no-books">
                            {autores.length === 0
                                ? "No hay autores disponibles."
                                : "No se encontraron autores con ese criterio."}
                        </p>
                    ) : (
                        <table className="books-table">
                            <thead>
                                {table.getHeaderGroups().map((headerGroup) => (
                                    <tr key={headerGroup.id}>
                                        {headerGroup.headers.map((header) => (
                                            <th key={header.id}>
                                                {flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )}
                                            </th>
                                        ))}
                                    </tr>
                                ))}
                            </thead>
                            <tbody>
                                {table.getRowModel().rows.map((row) => (
                                    <tr key={row.id}>
                                        {row.getVisibleCells().map((cell) => (
                                            <td key={cell.id}>
                                                {flexRender(
                                                    cell.column.columnDef.cell,
                                                    cell.getContext()
                                                )}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>

            {/* Modal Autor */}
            <div className="modal-container">
                {modalAutorOpen && (
                    <FormularioModalAutor
                        visible={modalAutorOpen}
                        autorEditando={autorEditando}
                        onClose={() => setModalAutorOpen(false)}
                        reloadData={fetchAutores}
                    />
                )}
            </div>

            {/* Modal Confirmación para Eliminar Autor */}
            <div className="modal-container">
                {modalConfirmacionOpen && (
                    <ModalConfirmacion
                        visible={modalConfirmacionOpen}
                        onClose={() => setModalConfirmacionOpen(false)}
                        onConfirm={confirmarEliminacionAutor}
                        mensaje="¿Estás seguro que deseas eliminar este autor? Esta acción no se puede deshacer."
                        titulo="¡¡ALERTA DE AUTOR!!"
                    />
                )}
            </div>
        </section>
    );
};

export default ListaAutores;
