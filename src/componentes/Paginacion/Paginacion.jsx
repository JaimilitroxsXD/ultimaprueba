function Paginacion({ paginaActual, totalPaginas, setPaginaActual }) {
  if (totalPaginas <= 1) return null

  return (
    <nav className="mt-3">
      <ul className="pagination justify-content-center">
        {Array.from({ length: totalPaginas }, (_, index) => (
          <li
            key={index + 1}
            className={`page-item ${paginaActual === index + 1 ? "active" : ""}`}
          >
            <button className="page-link" onClick={() => setPaginaActual(index + 1)}>
              {index + 1}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
export default Paginacion