function PiezaForm({ formulario, setFormulario, guardarPieza, errores, editandoId, cancelarEdicion }) {
  
  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setFormulario({
      ...formulario,
      [name]: value,
    });
  };

  return (
    <div className="card shadow-sm mb-3">
      <div className="card-header bg-primary text-light">
        <h5 className="mb-0">
          <i className={`bi ${editandoId !== null ? "bi-pencil-square" : "bi-plus-circle-fill"} me-2`}></i>
          {editandoId !== null ? "Editar Pieza" : "Nueva Pieza"}
        </h5>
      </div>
      <div className="card-body">
        <form onSubmit={guardarPieza}>
          
          <div className="mb-3">
            <label className="form-label fw-semibold">Nombre de la pieza</label>
            <input
              type="text"
              name="nombre"
              className={`form-control ${errores.nombre ? "is-invalid" : ""}`}
              value={formulario.nombre}
              onChange={manejarCambio}
              placeholder="Ej: Sota o Diablo"
            />
            <div className="invalid-feedback">{errores.nombre}</div>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Tipo</label>
            <select
              name="tipo"
              className={`form-control ${errores.tipo ? "is-invalid" : ""}`}
              value={formulario.tipo}
              onChange={manejarCambio}
            >
              <option value="">Seleccione...</option>
              <option value="Moneda">Moneda</option>
              <option value="Billete">Billete</option>
            </select>
            <div className="invalid-feedback">{errores.tipo}</div>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">País de origen</label>
            <input
              type="text"
              name="pais"
              className={`form-control ${errores.pais ? "is-invalid" : ""}`}
              value={formulario.pais}
              onChange={manejarCambio}
              placeholder="Ej: Chile"
            />
            <div className="invalid-feedback">{errores.pais}</div>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Año de emisión</label>
            <input
              type="number"
              name="anio"
              className={`form-control ${errores.anio ? "is-invalid" : ""}`}
              value={formulario.anio}
              onChange={manejarCambio}
              placeholder="Ej: 1960"
            />
            <div className="invalid-feedback">{errores.anio}</div>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Valor estimado (USD)</label>
            <input
              type="number"
              step="0.01"
              name="valor"
              className={`form-control ${errores.valor ? "is-invalid" : ""}`}
              value={formulario.valor}
              onChange={manejarCambio}
              placeholder="Ej: 1500"
            />
            <div className="invalid-feedback">{errores.valor}</div>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Estado de conservación</label>
            <select
              name="conservacion"
              className={`form-control ${errores.conservacion ? "is-invalid" : ""}`}
              value={formulario.conservacion}
              onChange={manejarCambio}
            >
              <option value="">Seleccione...</option>
              <option value="Malo">Malo</option>
              <option value="Regular">Regular</option>
              <option value="Bueno">Bueno</option>
              <option value="Excelente">Excelente</option>
            </select>
            <div className="invalid-feedback">{errores.conservacion}</div>
          </div>

          <div className="d-flex gap-2 mt-4">
            <button type="submit" className="btn btn-success flex-grow-1">             
              {editandoId !== null ? "Guardar cambios" : "Guardar Pieza"}
            </button>
            {editandoId !== null && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={cancelarEdicion}
              >
                Cancelar
              </button>
            )}
          </div>

        </form>
      </div>
    </div>
  );
}

export default PiezaForm;