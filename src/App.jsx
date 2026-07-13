import { useEffect, useState } from "react"
import Navbar from "./componentes/Navbar/Navbar"
import Resumen from "./componentes/Resumen/Resumen"
import PiezaForm from "./componentes/PiezaForm/PiezaForm"
import Search from "./componentes/Search/Search"
import PiezaTable from "./componentes/PiezaTable/PiezaTable"
import Paginacion from "./componentes/Paginacion/Paginacion"

function App() {
  const [formulario, setFormulario] = useState({
    nombre: "",
    tipo: "",
    pais: "",
    anio: "",
    valor: "",
    conservacion: "",
  })
  const [busqueda, setBusqueda] = useState("")
  const [paginaActual, setPaginaActual] = useState(1)
  const [errores, setErrores] = useState({})
  const [editandoId, setEditandoId] = useState(null)

  const [piezas, setPiezas] = useState(() => {
    try {
      const piezasGuardadas = localStorage.getItem("coleccion_numismatica")
      return piezasGuardadas ? JSON.parse(piezasGuardadas) : []
    } catch (error) {
      console.error("Error al recuperar las piezas:", error)
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem("coleccion_numismatica", JSON.stringify(piezas))
  }, [piezas])

  const limpiarFormulario = () => {
    setFormulario({
      nombre: "",
      tipo: "",
      pais: "",
      anio: "",
      valor: "",
      conservacion: "",
    })
    setErrores({})
  }

  const guardarPieza = (e) => {
    e.preventDefault()
    const nuevosErrores = {}

    if (!formulario.nombre.trim()) nuevosErrores.nombre = "Ingrese el nombre de la pieza"
    if (!formulario.tipo) nuevosErrores.tipo = "Seleccione el tipo (Moneda/Billete)"
    if (!formulario.pais.trim()) nuevosErrores.pais = "Ingrese el país de origen"
    
    const anioNum = Number(formulario.anio)
    if (!formulario.anio) {
      nuevosErrores.anio = "Ingrese el año de emisión"
    } else if (anioNum > 2026) { 
      nuevosErrores.anio = "El año no puede ser mayor al año actual (2026)"
    }

    const valorNum = Number(formulario.valor)
    if (!formulario.valor || valorNum <= 0) {
      nuevosErrores.valor = "El valor estimado debe ser mayor que 0"
    }
    if (!formulario.conservacion) nuevosErrores.conservacion = "Seleccione el estado de conservación"

    const piezaRepetida = piezas.some(
      (pieza) =>
        pieza.nombre.trim().toLowerCase() === formulario.nombre.trim().toLowerCase() &&
        Number(pieza.anio) === anioNum &&
        pieza.id !== editandoId
    )
    if (piezaRepetida) {
      nuevosErrores.nombre = "Ya existe una pieza registrada con este mismo nombre y año"
    }

    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores)
      return
    }

    const datosPieza = {
      nombre: formulario.nombre.trim(),
      tipo: formulario.tipo,
      pais: formulario.pais.trim(),
      anio: anioNum,
      valor: valorNum,
      conservacion: formulario.conservacion,
    }

    if (editandoId !== null) {
      setPiezas(piezas.map((p) => (p.id === editandoId ? { id: editandoId, ...datosPieza } : p)))
      setEditandoId(null)
    } else {
      setPiezas([...piezas, { id: Date.now(), ...datosPieza }])
    }
    limpiarFormulario()
  }

  const editarPieza = (pieza) => {
    setFormulario({
      nombre: pieza.nombre,
      tipo: pieza.tipo,
      pais: pieza.pais,
      anio: pieza.anio,
      valor: pieza.valor,
      conservacion: pieza.conservacion,
    })
    setEditandoId(pieza.id)
    setErrores({})
  }

  const cancelarEdicion = () => {
    setEditandoId(null)
    limpiarFormulario()
  }

  const eliminarPieza = (id) => {
    if (window.confirm("¿Está seguro de que desea eliminar esta pieza del catálogo?")) {
      setPiezas(piezas.filter((p) => p.id !== id))
      if (editandoId === id) {
        setEditandoId(null)
        limpiarFormulario()
      }
    }
  }

  const piezasFiltradas = piezas.filter(
    (p) =>
      p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.pais.toLowerCase().includes(busqueda.toLowerCase())
  )

  const registrosPorPagina = 5
  const totalPaginas = Math.ceil(piezasFiltradas.length / registrosPorPagina)
  const indiceInicial = (paginaActual - 1) * registrosPorPagina
  const piezasPaginadas = piezasFiltradas.slice(indiceInicial, indiceInicial + registrosPorPagina)

  return (
    <>
      <Navbar />
      <div className="container my-3">
        <Resumen piezas={piezas} />
        <div className="row">
          <div className="col-lg-4">
            <PiezaForm
              formulario={formulario}
              setFormulario={setFormulario}
              guardarPieza={guardarPieza}
              errores={errores}
              editandoId={editandoId}
              cancelarEdicion={cancelarEdicion}
            />
          </div>
          <div className="col-lg-8">
            <Search
              busqueda={busqueda}
              setBusqueda={(valor) => {
                setBusqueda(valor)
                setPaginaActual(1)
              }}
            />
            <PiezaTable
              piezas={piezasPaginadas}
              editarPieza={editarPieza}
              eliminarPieza={eliminarPieza}
            />
            <Paginacion
              paginaActual={paginaActual}
              totalPaginas={totalPaginas}
              setPaginaActual={setPaginaActual}
            />
          </div>
        </div>
      </div>
    </>
  )
}

export default App