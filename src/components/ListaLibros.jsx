import React, { useEffect, useState } from "react";
import '../App.css'; // o la ruta correcta hacia tu CSS
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { obtenerLibros } from "../services/libroService.jsx";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import FormularioModalLibro from "./FormularioModalLibro.jsx";
import ModalConfirmacion from "./ModalConfirmacion.jsx";
import { fetchWithAuth } from "./utils/fetchWithAuth.jsx";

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
      console.error("No se pudo cargar la lista de libros:", error);
    }
  };

  useEffect(() => {
    fetchLibros();
  }, []);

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

  const handleEliminarClick = (id) => {
    setLibroAEliminar(id);
    setModalConfirmacionOpen(true);
  };

  const confirmarEliminacion = async () => {
    try {
      await fetchWithAuth(`https://librocecisitio.somee.com/api/LibroMaterial/${libroAEliminar}`, {
        method: 'DELETE'
      });
      setMensajeExito("¡El libro fue eliminado correctamente!");
      setModalConfirmacionOpen(false);
      fetchLibros();

      setTimeout(() => {
        setMensajeExito(null);
      }, 3000);
    } catch (error) {
      console.error("No se pudo eliminar el libro:", error);
    }
  };

  const columns = [
    {
      accessorKey: "titulo",
      header: "Nombre del Libro",
      cell: (info) => info.getValue(),
    },
    {
      accessorKey: "fechaPublicacion",
      header: "Fecha de Publicación",
      cell: (info) => new Date(info.getValue()).toLocaleDateString(),
    },
    {
      accessorKey: "autorLibro",
      header: "Nombre del Autor",
      cell: (info) => info.getValue(),
    },
    {
      header: "Opciones",
      cell: ({ row }) => (
        <div>
          <button
            onClick={() => {
              setLibroEditando(row.original);
              setModalOpen(true);
            }}
            title="Modificar"
          >
            <FiEdit />
          </button>
          <button
            onClick={() => handleEliminarClick(row.original.libreriaMaterialId)}
            title="Borrar"
          >
            <FiTrash2 />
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
    <section>
      <h1 style={{ textAlign: "center", marginBottom: "1rem" }}>
        Lista de Libros
      </h1>

      {mensajeExito && (
        <div style={{ color: "green", textAlign: "center", marginBottom: "1rem" }}>
          {mensajeExito}
        </div>
      )}

      <div style={{ marginBottom: "1rem", display: "flex", gap: "1rem", justifyContent: "center" }}>
        <input
          type="text"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar por ID del libro..."
          style={{ padding: "0.5rem", width: "300px" }}
        />
        <button
          onClick={() => {
            setLibroEditando(null);
            setModalOpen(true);
          }}
          style={{ padding: "0.5rem 1rem", cursor: "pointer" }}
        >
          Agregar Libro
        </button>
      </div>

      <div>
        {librosFiltrados.length === 0 ? (
          <p style={{ textAlign: "center" }}>No hay libros para mostrar.</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      style={{ borderBottom: "1px solid #ddd", padding: "0.75rem", textAlign: "left" }}
                    >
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
                <tr key={row.id} style={{ borderBottom: "1px solid #eee" }}>
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} style={{ padding: "0.5rem" }}>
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

      <div>
        {modalOpen && (
          <FormularioModalLibro
            visible={modalOpen}
            libroEditando={libroEditando}
            onClose={() => setModalOpen(false)}
            reloadData={fetchLibros}
          />
        )}
      </div>

      <div>
        {modalConfirmacionOpen && (
          <ModalConfirmacion
            visible={modalConfirmacionOpen}
            onClose={() => setModalConfirmacionOpen(false)}
            onConfirm={confirmarEliminacion}
            mensaje="¿Realmente deseas borrar este libro? Esta acción es irreversible."
            titulo="¡Atención!"
          />
        )}
      </div>
    </section>
  );
};

export default ListaLibrosTanstack;
