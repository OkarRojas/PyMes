import { supabase } from './supabaseClient';

/**
 * Obtiene todos los registros de la tabla 'Ingresos'.
 * @returns {Promise<Array>} Una promesa que resuelve a un array con los datos.
 * @throws {Error} Lanza un error si la consulta a la base de datos falla.
 */
export const getAllIngresos = async () => {
  const { data, error } = await supabase
    .from('Ingresos')
    .select('*');

  if (error) {
    console.error('Error al obtener los ingresos:', error);
    throw error; // Lanzamos el error para que el componente que llama lo pueda manejar.
  }

  return data;
};

export const getProductos = async () => {
  const { data, error } = await supabase
    .from('Productos')
    .select('*');

  if (error) {
    console.error('Error al obtener los ingresos:', error);
    throw error; // Lanzamos el error para que el componente que llama lo pueda manejar.
  }

  return data;
};

export const setMateriasPrimas = async () => {
  const { data, error } = await supabase
    .from('Materias_primas')
    .select('*');

  if (error) {
    console.error('Error al obtener las materias primas:', error);
    throw error; // Lanzamos el error para que el componente que llama lo pueda manejar.
  }

  return data;
};

export const getAllValores = async () => {
  const { data, error } = await supabase
    .from('Ingresos')
    .select('valor');

  if (error) {
    console.error('Error al obtener los ingresos:', error);
    throw error; // Lanzamos el error para que el componente que llama lo pueda manejar.
  }

  return data;

};

/**
 * Crea un nuevo registro en la tabla 'Ingresos'.
 * @param {object} nuevoIngreso - El objeto con los datos a insertar.
 * @returns {Promise<Array>} Una promesa que resuelve al registro creado.
 * @throws {Error} Lanza un error si la inserción falla.
 */
export const crearIngreso = async (nuevoIngreso) => {
  const { data, error } = await supabase.from('Ingresos').insert([nuevoIngreso]).select();
  if (error) {
    console.error('Error al crear el ingreso:', error);
    throw error;
  }
  return data;
};

/**
 * Calcula la suma total de la columna 'valor' usando una función de base de datos.
 * @returns {Promise<number>} Una promesa que resuelve al valor total.
 */
export const getSumaTotalIngresos = async () => {
  // .rpc() se usa para llamar a funciones de PostgreSQL
  const { data, error } = await supabase.rpc('ingresos');

  if (error) {
    console.error('Error al obtener la suma total:', error);
    throw error;
  }
  return data;
};


export const getSaldo = async () => {
  const { data, error } = await supabase.rpc('egresos');

  if (error) {
    console.error('Error al obtener el saldo:', error);
    throw error;
  }
  return data;
};

 /**
  * @returns {Promise<number>}
  */
export const getDiferenciaIngresosSaldo = async () => {
  const sumaTotal = await getSumaTotalIngresos();
  const saldo = await getSaldo();
  return sumaTotal - saldo;
};