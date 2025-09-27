import React, { useEffect, useState } from 'react';
import { getAllIngresos, getSumaTotalIngresos, getDiferenciaIngresosSaldo } from '../Model/ingresosService.js';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function Dashboard() {
  const [Ingresos, setIngresos] = useState([]);
  const [sumaTotal, setSumaTotal] = useState(0);
  const [diferencia, setDiferencia] = useState(0);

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
      setSumaTotal(total || 0); // Si el total es null, lo dejamos en 0
    }
    calcularSuma();
    async function calcularDiferencia() {
      const dif = await getDiferenciaIngresosSaldo();
      setDiferencia(dif || 0);
    }
    calcularDiferencia();
  }, [Ingresos]);

  // Preparar los datos para el gráfico
  const datosGrafico = Ingresos.map((ingreso) => ({
    fecha: ingreso.fecha, // Usamos la fecha como el nombre del eje X
    valor: ingreso.valor,  // Valor de ingreso para el eje Y
  }));

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2>Suma Total de Ingresos: ${sumaTotal.toFixed(2)}</h2>
      <h2>Diferencia Ingresos - Saldo: ${diferencia.toFixed(2)}</h2>

      {/* --- Gráfico de Ingresos --- */}
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={datosGrafico}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="fecha" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="valor" fill="#8884d8" />
        </BarChart>
      </ResponsiveContainer>

      <h1>Lista de Ingresos</h1>

      {/* --- Tabla para mostrar los ingresos --- */}
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead>
          <tr>
            <th style={{ padding: '10px', border: '1px solid #ddd', backgroundColor: '#f4f4f4' }}>Fecha</th>
            <th style={{ padding: '10px', border: '1px solid #ddd', backgroundColor: '#f4f4f4' }}>Descripción</th>
            <th style={{ padding: '10px', border: '1px solid #ddd', backgroundColor: '#f4f4f4' }}>Valor</th>
            <th style={{ padding: '10px', border: '1px solid #ddd', backgroundColor: '#f4f4f4' }}>Tipo</th>
          </tr>
        </thead>
        <tbody>
          {Ingresos.map((ingreso) => (
            <tr key={ingreso.id}>
              <td style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>{ingreso.fecha}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{ingreso.descripcion}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'right' }}>${ingreso.valor.toFixed(2)}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>{ingreso.tipo}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;
