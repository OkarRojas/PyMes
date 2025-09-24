import React, { useEffect, useState } from 'react';
import { getAllIngresos, crearIngreso, getSumaTotalIngresos, getDiferenciaIngresosSaldo, getSaldo, getProductos, setMateriasPrimas } from './ingresosService.js';

function App() {
  const [ingresos, setIngresos] = useState([]);
  const [sumaTotal, setSumaTotal] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [diferencia, setDiferencia] = useState(0);
  const [egresos, setEgresos] = useState(0);
  const [productos, setProductos] = useState([]);
  const [materiasPrimas, setMateriasPrimasState] = useState([]);
  const [nuevoIngreso, setNuevoIngreso] = useState({ id_factura: '', tipo: '', descripcion: '', valor: '', fecha: '', id_usuario: '', medio_pago: '' });

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    async function cargarIngresos() {
      try {
        const datos = await getAllIngresos();
        setIngresos(datos);
      } catch (error) {
        console.error('Error al cargar ingresos:', error);
      }
    }
    cargarIngresos();
  }, []);

  useEffect(() => {
    async function calcularSuma() {
      const total = await getSumaTotalIngresos();
      setSumaTotal(total || 0);
    }
    async function calcularDiferencia() {
      const dif = await getDiferenciaIngresosSaldo();
      setDiferencia(dif || 0);
    }
    async function calcularEgresos() {
      const totalEgresos = await getSaldo();
      setEgresos(totalEgresos || 0);
    }
    calcularSuma();
    calcularDiferencia();
    calcularEgresos();
  }, [ingresos]);

  useEffect(() => {
    async function cargarProductos() {
      const productosData = await getProductos();
      setProductos(productosData || []);
    }
    cargarProductos();
  }, []);

  useEffect(() => {
    async function cargarMateriasPrimas() {
      const materiasData = await setMateriasPrimas();
      setMateriasPrimasState(materiasData || []);
    }
    cargarMateriasPrimas();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNuevoIngreso(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!nuevoIngreso.descripcion || !nuevoIngreso.valor || !nuevoIngreso.id_factura || !nuevoIngreso.tipo || !nuevoIngreso.fecha || !nuevoIngreso.id_usuario || !nuevoIngreso.medio_pago) {
      alert('Por favor, completa todos los campos.');
      return;
    }
    try {
      const [ingresoCreado] = await crearIngreso({
        ...nuevoIngreso,
        valor: parseFloat(nuevoIngreso.valor)
      });
      setIngresos(prevIngresos => [...prevIngresos, ingresoCreado]);
      setNuevoIngreso({ id_factura: '', tipo: '', descripcion: '', valor: '', fecha: '', id_usuario: '', medio_pago: '' });
    } catch (error) {
      alert('Error al guardar el ingreso. Revisa la consola para más detalles.');
      console.error('Error al crear el ingreso:', error);
    }
  };

  const handleTipoClick = (tipoSeleccionado) => {
    setNuevoIngreso(prevState => ({
      ...prevState,
      tipo: tipoSeleccionado
    }));
  };

  return (
    <div>
      <h2>Suma Total de Ingresos: ${sumaTotal.toFixed(2)}</h2>
      <h2>Diferencia Ingresos - Saldo: ${diferencia.toFixed(2)}</h2>
      <h2>Total Egresos: ${egresos.toFixed(2)}</h2>
      <h1>Lista de Ingresos</h1>
      <h2>Lista de Productos</h2>
      <ul>
        {productos.map(producto => (
          <li key={producto.id || producto.descripcion}>
            {producto.id} {producto.nombre} {producto.cantidad} {producto.precio}
          </li>
        ))}
      </ul>
      <h2>Lista de Materias Primas</h2>
      <ul>        
        {materiasPrimas.map(materia => (
          <li key={materia.id || materia.Nombre}>
            {materia.id} {materia.Nombre} {materia.cantidad} {materia.precio}
          </li>
        ))}
      </ul>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="id_factura"
          placeholder="ID de la factura"
          value={nuevoIngreso.id_factura}
          onChange={handleChange}
        />
        <button type="button" onClick={toggleDropdown}>
          Menú {isOpen ? "▲" : "▼"}
        </button>
        {isOpen && (
          <ul>
            <li>
              <button type="button" onClick={() => handleTipoClick('ingreso')}>Ingreso</button>
            </li>
            <li>
              <button type="button" onClick={() => handleTipoClick('egreso')}>Egreso</button>
            </li>
          </ul>
        )}
        <input
          type="number"
          name="valor"
          placeholder="Valor"
          value={nuevoIngreso.valor}
          onChange={handleChange}
        />
        <input
          type="text"
          name="fecha"
          placeholder="Fecha"
          value={nuevoIngreso.fecha}
          onChange={handleChange}
        />
        <input
          type="text"
          name="descripcion"
          placeholder="Descripción del ingreso"
          value={nuevoIngreso.descripcion}
          onChange={handleChange}
        />
        <input
          type="text"
          name="id_usuario"
          placeholder="ID de usuario"
          value={nuevoIngreso.id_usuario}
          onChange={handleChange}
        />
        <input
          type="text"
          name="medio_pago"
          placeholder="Medio de pago"
          value={nuevoIngreso.medio_pago}
          onChange={handleChange}
        />
        <button type="submit">Añadir Ingreso</button>
      </form>
      <hr />
      <ul>
        {ingresos.map(ingreso => (
          <li key={ingreso.id}>
            {ingreso.descripcion} - ${ingreso.valor}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
