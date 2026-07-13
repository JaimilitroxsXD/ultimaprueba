function Search({ busqueda, setBusqueda }) {
  return (
    <div className="card shadow-sm mb-3">
      <div className="card-body">
        <label className="form-label fw-semibold text-muted">Buscar Pieza</label>
        <div className="input-group">
          <span className="input-group-text bg-white border-end-0">
            <i className="bi bi-search text-muted"></i>
          </span>
          <input
            type="text"
            className="form-control border-start-0 ps-0"
            placeholder="Buscar por nombre o país de origen..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
      </div>
    </div>
  )
}
export default Search