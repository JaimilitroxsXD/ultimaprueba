function ResumenCard({ titulo, cantidad, color, icono }) {
  return (
    <div className="col-md-4">
      <div className="card shadow-sm border-0 h-100 text-center">
        <div className={`card-body d-flex flex-column align-items-center justify-content-center p-4`}>
          <i className={`bi ${icono} fs-1 text-${color.split(" ")[0]} mb-2`}></i>
          <h6 className="text-muted mb-1">{titulo}</h6>
          <h2 className="display-6 fw-bold m-0">{cantidad}</h2>
        </div>
      </div>
    </div>
  )
}
export default ResumenCard