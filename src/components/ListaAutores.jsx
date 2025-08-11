import React, { useEffect, useState } from "react";
import '../App.css'; // o la ruta correcta hacia tu CSS
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { FiEdit, FiTrash2 } from "react-icons/fi";
import ModalConfirmacion from "./ModalConfirmacion.jsx";
import FormularioModalAutor from "./FormularioModalAutor.jsx";
import { fetchWithAuth } from '../components/utils/fetchWithAuth.jsx';

const ListaAutores = () => {
  const [autores, setAutores] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [autoresFiltrados, setAutoresFiltrados] = useState([]);
  const [autorEditando, setAutorEditando] = useState(null);
  const [autorAEliminar, setAutorAEliminar] = useState(null);
  const [modalConfirmacionOpen, setModalConfirmacionOpen] = useState(false);
  const [modalAutorOpen, setModalAutorOpen] = useState(false);
  const [mensajeExito, setMensajeExito] = useState(null);

  // Obtener autores disponibles
  const fetchAutores = async () => {
    try {
      const response = await fetchWithAuth("https://autorcecisitio.somee.com/api/Autor");
      const data = await response.json();
      setAutores(data);
      setAutoresFiltrados(data);
    } catch (error) {
      console.error("No se pudieron cargar los autores:", error);
    }
  };

  useEffect(() => {
    fetchAutores();
  }, []);

  // Filtrar autores por búsqueda (nombre o GUID)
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
          const response = await fetchWithAuth(`https://autorcecisitio.somee.com/api/Autor/${filtro}`);
          const data = await response.json();
          setAutoresFiltrados([data]);
        } catch (error) {
          setAutoresFiltrados([]);
        }
      } else {
        setAutoresFiltrados(
          autores.filter((autor) =>
            autor.nombre.toLowerCase().includes(filtro)
          )
        );
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [busqueda, autores]);

  // Abrir modal para confirmar eliminación
  const handleEliminarClick = (id) => {
    setAutorAEliminar(id);
    setModalConfirmacionOpen(true);
  };

  // Confirmar eliminación de autor
  const confirmarEliminacionAutor = async () => {
    try {
      await fetchWithAuth(`https://autorcecisitio.somee.com/api/Autor/${autorAEliminar}`, {
        method: 'DELETE'
      });
      setMensajeExito("¡Autor borrado correctamente!");
      setModalConfirmacionOpen(false);
      fetchAutores();

      setTimeout(() => {
        setMensajeExito(null);
      }, 3000);
    } catch (error) {
      console.error("Error al borrar el autor:", error);
    }
  };

  // Abrir modal para editar autor
  const handleEditarClick = (autor) => {
    setAutorEditando(autor);
    setModalAutorOpen(true);
  };

  // Columnas para la tabla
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
      header: "Opciones",
      cell: ({ row }) => (
        <div>
          <button
            onClick={() => handleEditarClick(row.original)}
            title="Editar"
          >
            <FiEdit />
          </button>
          <button
            onClick={() => handleEliminarClick(row.original.autorLibroGuid)}
            title="Eliminar"
          >
            <FiTrash2 />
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
    <section>
      <h1 style={{ textAlign: "center", marginBottom: "1rem" }}>
        Lista de Autores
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
          placeholder="Buscar por nombre..."
          style={{ padding: "0.5rem", width: "300px" }}
        />
        <button
          onClick={() => {
            setAutorEditando(null);
            setModalAutorOpen(true);
          }}
          style={{ padding: "0.5rem 1rem", cursor: "pointer" }}
        >
          Añadir Autor
        </button>
      </div>

      <div>
        {autoresFiltrados.length === 0 ? (
          <p style={{ textAlign: "center" }}>
            {autores.length === 0
              ? "No existen autores registrados."
              : "No se hallaron autores con ese criterio."}
          </p>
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

      {/* Modal para crear/editar autor */}
      <div>
        {modalAutorOpen && (
          <FormularioModalAutor
            visible={modalAutorOpen}
            autorEditando={autorEditando}
            onClose={() => setModalAutorOpen(false)}
            reloadData={fetchAutores}
          />
        )}
      </div>

      {/* Modal de confirmación para eliminar autor */}
      <div>
        {modalConfirmacionOpen && (
          <ModalConfirmacion
            visible={modalConfirmacionOpen}
            onClose={() => setModalConfirmacionOpen(false)}
            onConfirm={confirmarEliminacionAutor}
            mensaje="¿Seguro que quieres borrar este autor?"
          />
        )}
      </div>
    </section>
  );
};

export default ListaAutores;
