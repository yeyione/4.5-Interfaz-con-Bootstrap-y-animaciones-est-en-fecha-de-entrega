import { CanDeactivateFn } from '@angular/router';
import type { Admin } from '../pages/admin/admin';

export const cambiosGuard: CanDeactivateFn<Admin> = (comp) =>
  comp.hayCambios ? confirm('¿Deseas salir sin guardar?') : true;
