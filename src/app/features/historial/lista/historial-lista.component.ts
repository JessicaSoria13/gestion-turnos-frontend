import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { HistorialService } from '../../../core/services/historial.service';
import { ToastService } from '../../../core/services/toast.service';
import { Paciente } from '../../../core/models/turno.model';
import { mensajeDeError } from '../../../core/utils/errores';
import { formatearFecha } from '../../turnos/fechas';
import { Paginador, filasDePagina } from '../../../shared/paginador/paginador';
import { buscarPacientes } from '../../../core/utils/busqueda';

/**
 * Historial clínico: lista de pacientes (solo ADMINISTRADOR, /admin/historial).
 * Igual que la pantalla Pacientes: buscador por nombre o DNI y lista de a 10.
 * "Ver historial" abre los datos y el historial del paciente (/admin/historial/{id}).
 */
@Component({
  selector: 'app-historial-lista',
  standalone: true,
  imports: [FormsModule, Paginador, RouterLink],
  templateUrl: './historial-lista.component.html',
  styleUrl: './historial-lista.component.css',
})
export class HistorialListaComponent implements OnInit {
  private readonly historialService = inject(HistorialService);
  private readonly toast = inject(ToastService);

  readonly formatearFecha = formatearFecha;

  pacientes = signal<Paciente[]>([]);
  cargando = signal<boolean>(true);
  pagina = signal<number>(1);
  // Texto del buscador: filtra por nombre y apellido o DNI
  busqueda = signal<string>('');
  readonly pacientesFiltrados = computed(() => buscarPacientes(this.pacientes(), this.busqueda()));
  // Solo los pacientes de la página actual (los que se dibujan en la tabla)
  readonly pacientesDePagina = computed(() => filasDePagina(this.pacientesFiltrados(), this.pagina()));

  ngOnInit(): void {
    this.historialService.listarPacientes().subscribe({
      next: (lista) => {
        this.pacientes.set(
          [...lista].sort((a, b) => a.nombreApellido.localeCompare(b.nombreApellido)),
        );
        this.cargando.set(false);
      },
      error: (err) => {
        this.cargando.set(false);
        this.toast.error(mensajeDeError(err));
      },
    });
  }

  /** Al escribir en el buscador se vuelve a la página 1 del resultado. */
  buscar(texto: string): void {
    this.busqueda.set(texto);
    this.pagina.set(1);
  }
}
