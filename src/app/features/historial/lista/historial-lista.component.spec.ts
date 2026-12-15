import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { HistorialListaComponent } from './historial-lista.component';
import { HistorialService } from '../../../core/services/historial.service';
import { Paciente } from '../../../core/models/turno.model';

function paciente(id: number, nombreApellido: string): Paciente {
  return {
    id, idUsuario: id, nombreApellido, dni: String(30000000 + id),
    fechaNacimiento: '1990-01-01', email: null, celular: null, domicilio: null, activo: true,
  };
}

describe('HistorialListaComponent', () => {
  // 12 pacientes: la lista se ve de a 10
  const lista = [
    paciente(1, 'María Gómez'),
    ...Array.from({ length: 11 }, (_, i) => paciente(i + 2, `Paciente ${String(i + 2).padStart(2, '0')}`)),
  ];

  async function crear() {
    await TestBed.configureTestingModule({
      imports: [HistorialListaComponent],
      providers: [provideRouter([]), { provide: HistorialService, useValue: { listarPacientes: () => of(lista) } }],
    }).compileComponents();
    const fixture = TestBed.createComponent(HistorialListaComponent);
    fixture.detectChanges();
    return fixture;
  }

  it('muestra los pacientes de a 10, cada uno con su link al historial', async () => {
    const fixture = await crear();
    const links = fixture.nativeElement.querySelectorAll('a.btn') as NodeListOf<HTMLAnchorElement>;
    expect(links.length).toBe(10);
    expect(links[0].getAttribute('href')).toMatch(/\/admin\/historial\/\d+$/);
  });

  it('el buscador filtra sin tildes y vuelve a la página 1', async () => {
    const fixture = await crear();
    fixture.componentInstance.pagina.set(2);
    fixture.componentInstance.buscar('gomez');
    fixture.detectChanges();
    expect(fixture.componentInstance.pagina()).toBe(1);
    const filas = fixture.nativeElement.querySelectorAll('tbody tr');
    expect(filas.length).toBe(1);
    expect(filas[0].textContent).toContain('María Gómez');
  });
});
