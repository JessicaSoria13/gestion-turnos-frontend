import { Component, computed, input, output } from '@angular/core';

/** Cuántas filas se muestran por página en las tablas con paginado. */
export const FILAS_POR_PAGINA = 10;

/**
 * Corta una lista y devuelve solo las filas de esa página (las páginas empiezan en 1).
 * Ej.: con 23 pacientes, la página 3 devuelve del 21 al 23.
 */
export function filasDePagina<T>(lista: T[], pagina: number): T[] {
  const desde = (pagina - 1) * FILAS_POR_PAGINA;
  return lista.slice(desde, desde + FILAS_POR_PAGINA);
}

/** En qué página cae la fila número `indice` (empezando en 0). */
export function paginaDeIndice(indice: number): number {
  return Math.floor(indice / FILAS_POR_PAGINA) + 1;
}

/**
 * Botones "Anterior" y "Siguiente" con el texto "Página 2 de 5 · 43 resultados".
 * El paginado se hace en el front: la lista completa ya llegó del backend y cada pantalla
 * muestra solo el pedazo de la página actual (con filasDePagina).
 * Si todo entra en una sola página, no se muestra nada.
 *
 * Uso: <app-paginador [pagina]="pagina()" [total]="lista().length" (cambiar)="pagina.set($event)" />
 */
@Component({
  selector: 'app-paginador',
  standalone: true,
  templateUrl: './paginador.html',
  styleUrl: './paginador.css',
})
export class Paginador {
  pagina = input.required<number>();
  total = input.required<number>();
  cambiar = output<number>();

  readonly totalPaginas = computed(() => Math.max(1, Math.ceil(this.total() / FILAS_POR_PAGINA)));

  irA(pagina: number): void {
    if (pagina >= 1 && pagina <= this.totalPaginas()) {
      this.cambiar.emit(pagina);
    }
  }
}
