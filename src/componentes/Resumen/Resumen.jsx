import ResumenCard from "../ResumenCard/ResumenCard"

function Resumen({ piezas }) {
  const total = piezas.length
  const monedas = piezas.filter((p) => p.tipo === "Moneda").length
  const billetes = piezas.filter((p) => p.tipo === "Billete").length

  return (
    <div className="container p-0 mb-4">
      <div className="row g-3">
        <ResumenCard titulo="Total Piezas" cantidad={total} color="dark" icono="bi-collection" />
        <ResumenCard titulo="Monedas" cantidad={monedas} color="info text-dark" icono="bi-coin" />
        <ResumenCard titulo="Billetes" cantidad={billetes} color="success" icono="bi-cash-stack" />
      </div>
    </div>
  )
}
export default Resumen