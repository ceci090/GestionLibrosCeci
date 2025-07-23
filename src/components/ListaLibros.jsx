import React, { useEffect, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { obtenerLibros } from "../services/libroService.jsx";
import axios from "axios";
import { FiEdit, FiTrash2, FiSearch } from "react-icons/fi";
import FormularioModalLibro from "./FormularioModalLibro.jsx";
import ModalConfirmacion from "./ModalConfirmacion.jsx";
import { getAuthHeader } from './utils/auth.jsx';

const ListaLibrosTanstack = () => {
  const [libros, setLibros] = useState([]); 
  const [busqueda, setBusqueda] = useState("");
  const [librosFiltrados, setLibrosFiltrados] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalConfirmacionOpen, setModalConfirmacionOpen] = useState(false);
  const [libroEditando, setLibroEditando] = useState(null);
  const [libroAEliminar, setLibroAEliminar] = useState(null);
  const [mensajeExito, setMensajeExito] = useState(null);

  const fetchLibros = async () => {
    try {
      const data = await obtenerLibros();
      setLibros(data);
      setLibrosFiltrados(data);
    } catch (error) {
      console.error("Error al obtener los libros:", error);
    }
  };

  useEffect(() => {
    fetchLibros();
  }, []);

  // Búsqueda automática con debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      const filtro = busqueda.trim().toLowerCase();
      if (!filtro) {
        setLibrosFiltrados(libros);
      } else {
        setLibrosFiltrados(
          libros.filter((libro) =>
            libro.libreriaMaterialId.toString().toLowerCase().includes(filtro)
          )
        );
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [busqueda, libros]);

  const handleBuscar = () => {
    const filtro = busqueda.trim().toLowerCase();
    if (!filtro) {
      setLibrosFiltrados(libros);
    } else {
      setLibrosFiltrados(
        libros.filter((libro) =>
          libro.libreriaMaterialId.toString().toLowerCase().includes(filtro)
        )
      );
    }
  };

  const handleEliminarClick = (id) => {
    setLibroAEliminar(id);
    setModalConfirmacionOpen(true);
  };

  const confirmarEliminacion = async () => {
    try {
      await axios.delete(`https://libreriamysql.somee.com//api/LibroMaterial/${libroAEliminar}`, {headers: getAuthHeader()});
      setMensajeExito("¡Libro eliminado exitosamente!");
      setModalConfirmacionOpen(false);
      fetchLibros();
      
      // Ocultar mensaje después de 3 segundos
      setTimeout(() => {
        setMensajeExito(null);
      }, 3000);
    } catch (error) {
      console.error("Error al eliminar el libro:", error);
    }
  };

  const columns = [
    {
      accessorKey: "titulo",
      header: "Título",
      cell: (info) => info.getValue(),
    },
    {
      accessorKey: "fechaPublicacion",
      header: "Fecha",
      cell: (info) => new Date(info.getValue()).toLocaleDateString(),
    },
    {
      accessorKey: "autorLibro",
      header: "Autor",
      cell: (info) => info.getValue(),
    },
    {
      header: "Acciones",
      cell: ({ row }) => (
        <div className="flex gap-2 justify-center">
          <button
            onClick={() => {
              setLibroEditando(row.original);
              setModalOpen(true);
            }}
            className="btn btn-warning btn-sm py-1 px-2"
            title="Editar"
          >
            <FiEdit className="mb-1" />
          </button>
          <button
            onClick={() => handleEliminarClick(row.original.libreriaMaterialId)}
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
    data: librosFiltrados,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <section className="max-w-7xl mx-auto px-4 py-6">
      <div className="glass-container p-6 rounded-3xl shadow-xl ">
        <h1 className="logo">
          Sack's Library
        </h1>

        {/* Mensaje de éxito al eliminar */}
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
                placeholder="Buscar por ID de libro..."
                className="form-control form-control text-black font-size-small"
              />
            </div>
          </div>

          <div className="ms-md-4">
            <button
              onClick={() => {
                setLibroEditando(null);
                setModalOpen(true);
              }}
              className="btn btn-success btn-sm"
            >
              Nuevo Libro
            </button>
          </div>
        </div>

        <div className="table-container">
          {librosFiltrados.length === 0 ? (
            <p className="no-books">No hay libros disponibles.</p>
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

      {/* Modal para formulario de libros */}
      <div className="modal-container">
        {modalOpen && (
          <FormularioModalLibro
            visible={modalOpen}
            libroEditando={libroEditando}
            onClose={() => setModalOpen(false)}
            reloadData={fetchLibros}
          />
        )}
      </div>

      {/* Modal de confirmación para eliminar */}
      <div className="modal-container">
        {modalConfirmacionOpen && (
          <ModalConfirmacion
            visible={modalConfirmacionOpen}
            onClose={() => setModalConfirmacionOpen(false)}
            onConfirm={confirmarEliminacion}
            mensaje="¿Estás seguro que deseas eliminar este libro? Esta acción no se puede deshacer."
            titulo="¡¡ALERTA!!"
          />
        )}
      </div>
    </section>
  );
};

export default ListaLibrosTanstack;
