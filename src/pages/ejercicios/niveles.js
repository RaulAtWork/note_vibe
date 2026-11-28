/*
 * Niveles de dificultad de los ejercicios (ver EtiquetaNivel).
 */

// Orden en que se muestran los grupos de dificultad en las listas
export const ORDEN_NIVELES = ['facil', 'normal', 'avanzado', 'experto']

// Número de preguntas por serie según el nivel, salvo que el ejercicio indique otro
export const INTENTOS_POR_NIVEL = {
  facil: 10,
  normal: 20,
  avanzado: 20,
  experto: 20,
}
