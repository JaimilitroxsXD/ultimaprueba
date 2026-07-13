function PiezaTable({ piezas, editarPieza, eliminarPieza }) {
  const obtenerColorConservacion = (estado) => {
    switch (estado) {
      case "Excelente": return "text-success fw-bold";
      case "Bueno": return "text-primary fw-bold";
      case "Regular": return "text-warning fw-bold";
      case "Malo": return "text-danger fw-bold";
      default: return "";
    }
  }

  return (
    <div className="card shadow-sm mb-3">
      <div className="card-header bg-dark text-light">
        <h5 className="mb-0"><i className="bi bi-table me-2"></i>Piezas Registradas</h5>
      </div>
      <div className="card-body table-responsive p-0">
        <table className="table table-hover align-middle m-0">
          <thead className="table-light text-secondary">
            <tr>
              <th>Pieza</th>
              <th>Tipo</th>
              <th>País</th>
              <th>Año</th>
              <th>Valor (USD)</th>
              <th>Conservación</th>
              <th className="text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {piezas.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center py-5 text-muted">
                  <i className="bi bi-folder-x fs-2 d-block mb-2"></i>
                  No se existen piezas registradas.
                </td>
              </tr>
            ) : (
              piezas.map((pieza) => (
                <tr key={pieza.id}>
                  <td className="fw-semibold">{pieza.nombre}</td>
                  <td>
                    <span className={`badge ${pieza.tipo === "Moneda" ? "bg-info text-dark" : "bg-success"}`}>
                      {pieza.tipo}
                    </span>
                  </td>
                  <td>{pieza.pais}</td>
                  <td>{pieza.anio}</td>
                  <td className="fw-bold">${pieza.valor.toLocaleString("en-US")}</td>
                  <td className={obtenerColorConservacion(pieza.conservacion)}>{pieza.conservacion}</td>
                  <td>
                    <div className="d-flex gap-2 justify-content-center">
                      <button
                        type="button"
                        className="btn btn-outline-warning btn-sm px-2"
                        onClick={() => editarPieza(pieza)}
                      >
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline-danger btn-sm px-2"
                        onClick={() => eliminarPieza(pieza.id)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
export default PiezaTable