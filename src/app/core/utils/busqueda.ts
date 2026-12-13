import { Paciente } from '../models/turno.model';

/** Pasa a minúsculas y saca las tildes: así "Gómez", "gomez" y "GOMEZ" se encuentran igual. */
function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Filtra los pacientes cuyo nombre y apellido o DNI contiene el texto buscado.
 * Con el texto vacío devuelve la lista completa. La búsqueda es en el front:
 * la lista ya llegó entera del backend (igual que el paginado).
 */
export function buscarPacientes(pacientes: Paciente[], texto: string): Paciente[] {
  const buscado = normalizar(texto);
  if (buscado === '') return pacientes;
  return pacientes.filter(
    (p) => normalizar(p.nombreApellido).includes(buscado) || p.dni.includes(buscado),
  );
}
