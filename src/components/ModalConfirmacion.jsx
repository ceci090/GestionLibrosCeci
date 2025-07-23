import React from "react";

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
      {/* Backdrop estilo Bootstrap */}
      <div className="modal-backdrop fade show fixed inset-0 bg-black bg-opacity-50 z-40"></div>

      {/* Modal principal */}
      <div className="modal fade show d-block z-50" tabIndex="-1" role="dialog">
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content bg-dark text-white border-0 rounded-4 shadow-lg">
            {/* Header */}
            <div className="modal-header logo">
              <h5 className="modal-title mt-3 fs-1">{titulo}</h5>
            </div>

            {/* Body */}
            <div className="modal-body">
              <p>{mensaje}</p>
            </div>

            {/* Footer */}
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={onConfirm}
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ModalConfirmacion;