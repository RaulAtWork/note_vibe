import './EtiquetaNivel.css'

// Texto de cada nivel de dificultad
const NIVELES = {
  facil: 'Fácil',
  normal: 'Normal',
  avanzado: 'Avanzado',
  experto: 'Experto',
}

/** Etiqueta de dificultad de un ejercicio: 'facil' | 'normal' | 'avanzado' | 'experto'. */
function EtiquetaNivel({ nivel }) {
  if (!NIVELES[nivel]) return null
  return <span className={`etiqueta-nivel etiqueta-nivel-${nivel}`}>{NIVELES[nivel]}</span>
}

export default EtiquetaNivel
