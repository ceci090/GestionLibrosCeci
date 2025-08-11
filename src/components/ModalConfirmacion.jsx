import React from "react";
import '../App.css'; // o la ruta correcta hacia tu CSS

const ModalConfirmacion = ({
  visible,
  onClose,
  onConfirm,
  mensaje,
  titulo = "Confirmar acción",
}) => {
  if (!visible) return null;

  return (
    <>
      {/* Fondo de pantalla */}
      <div className="modal-backdrop" onClick={onClose}></div>

      {/* Modal */}
      <div
        tabIndex="-1"
        role="dialog"
        aria-modal="true"
        className="modal-container"
      >
        <div role="document" className="modal-content">
          {/* Header */}
          <div className="modal-header">
            <h5>{titulo}</h5>
          </div>

          {/* Body */}
          <div className="modal-body">
            <p>{mensaje}</p>
          </div>

          {/* Footer */}
          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn-cancelar">
              Cancelar
            </button>
            <button type="button" onClick={onConfirm} className="btn-confirmar">
              Confirmar
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ModalConfirmacion;
