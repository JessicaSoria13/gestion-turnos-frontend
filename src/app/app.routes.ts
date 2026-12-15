import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { RegistroComponent } from './features/auth/registro/registro.component';
import { RecuperarContrasenaComponent } from './features/auth/recuperar-contrasena/recuperar-contrasena.component';
import { rolGuard } from './core/guards/auth.guard';
import { Agenda } from './features/agenda/agenda/agenda';
import { ReservarTurnoComponent } from './features/turnos/reservar-turno/reservar-turno.component';
import { MisTurnosComponent } from './features/turnos/mis-turnos/mis-turnos.component';
import { PacientesComponent } from './features/pacientes/pacientes.component';
import { HistorialComponent } from './features/historial/historial.component';
import { HistorialListaComponent } from './features/historial/lista/historial-lista.component';
import { TurnosDelDiaComponent } from './features/turnos-del-dia/turnos-del-dia.component';

/**
 * Rutas del Frontend.
 * - Públicas: /login, /registro, /recuperar-contrasena.
 * - /paciente/... solo para PACIENTE y /admin/... solo para ADMINISTRADOR (rolGuard).
 */
export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Públicas
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegistroComponent },
  { path: 'recuperar-contrasena', component: RecuperarContrasenaComponent },

  // Paciente
  {
    path: 'paciente',
    canActivate: [rolGuard('PACIENTE')],
    children: [
      { path: 'reservar', component: ReservarTurnoComponent },
      { path: 'mis-turnos', component: MisTurnosComponent },
    ],
  },

  // Administrador
  {
    path: 'admin',
    canActivate: [rolGuard('ADMINISTRADOR')],
    children: [
      { path: 'turnos', component: TurnosDelDiaComponent },
      { path: 'agenda', component: Agenda },
      { path: 'pacientes', component: PacientesComponent },
      { path: 'historial', component: HistorialListaComponent },
      { path: 'historial/:id', component: HistorialComponent },
    ],
  },

  { path: '**', redirectTo: 'login' },
];
