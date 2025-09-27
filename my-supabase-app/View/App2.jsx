import React, { useEffect, useState } from 'react';
import { getAllIngresos, crearIngreso, getSumaTotalIngresos, getDiferenciaIngresosSaldo } from '../Model/src/ingresosService.js';

function App() {
  const [Ingresos, setIngresos] = useState([]);
  const [sumaTotal, setSumaTotal] = useState(0); // 1. Estado para la suma total
  const [isOpen, setIsOpen] = useState(false);
  const [diferencia, setDiferencia] = useState(0);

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

  // 2. useEffect para calcular la suma total cuando los ingresos cambian
  useEffect(() => {
    async function calcularSuma() {
      const total = await getSumaTotalIngresos();
      setSumaTotal(total || 0); // Si el total es null, lo dejamos en 0
    }
    calcularSuma();
    async function calcularDiferencia() {
      const dif = await getDiferenciaIngresosSaldo();
      setDiferencia(dif || 0);
    }
    calcularDiferencia();
  }, [Ingresos]); // La dependencia [Ingresos] hace que se recalcule al añadir uno nuevo

  // --- PASO 1: Estado para el formulario ---
  // Usamos 'valor' que es el nombre correcto de la columna en tu BD.
  const [nuevoIngreso, setNuevoIngreso] = useState({ id_factura: '', tipo: '', descripcion: '', valor: '', fecha: '', id_usuario: '', medio_pago: '' });

  // --- PASO 3: Manejar cambios en los inputs ---
  const handleChange = (e) => {
    const { name, value } = e.target; // name será 'descripcion' o 'valor'
    setNuevoIngreso(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  // --- PASO 4: Manejar el envío del formulario ---
  const handleSubmit = async (e) => {
    e.preventDefault(); // Evita que la página se recargue
    if (!nuevoIngreso.descripcion || !nuevoIngreso.valor || !nuevoIngreso.id_factura || !nuevoIngreso.tipo || !nuevoIngreso.fecha || !nuevoIngreso.id_usuario || !nuevoIngreso.medio_pago) {
      alert('Por favor, completa todos los campos.');
      return;
    }
    try {
      // Llamamos a la función del servicio para crear el registro
      const [ingresoCreado] = await crearIngreso({
        ...nuevoIngreso,
        valor: parseFloat(nuevoIngreso.valor) // Convertimos el valor a número
      });
      // Actualizamos el estado local para que se vea el nuevo ingreso al instante
      setIngresos(prevIngresos => [...prevIngresos, ingresoCreado]);
      // Limpiamos el formulario
      setNuevoIngreso({ id_factura: '', tipo: '', descripcion: '', valor: '', fecha: '', id_usuario: '', medio_pago: '' });
    } catch (error) {
      alert('Error al guardar el ingreso. Revisa la consola para más detalles.');
      console.error('Error al crear el ingreso:', error);
    }
  };

  // --- PASO ADICIONAL: Manejar clic en los botones de tipo ---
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
     
      <h1>Lista de Ingresos</h1>
      {/* --- PASO 2: Formulario para añadir ingresos --- */}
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
              <button type="button" onClick={() => handleTipoClick('ingreso')}>Ingreso</button>
              <button type="button" onClick={() => handleTipoClick('egreso')}>Egreso</button>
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

      {/* 3. Mostramos la suma total en pantalla */}
      <h2>Suma Total de Ingresos: ${sumaTotal.toFixed(2)}</h2>
      

      {/* --- PASO 5: Mostrar la lista de ingresos --- */}
      <ul>
        {Ingresos.map(ingreso => (
          <li key={ingreso.id}>
            {ingreso.descripcion} - ${ingreso.valor}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
