import { Routes } from '@angular/router';
import { LoginComponent } from './features/login/login.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { CategoriasComponent } from './features/categoria/categorias.component';
import { CrearCategoriaComponent } from './features/categoria/crear-categoria.component';
import { ProductosComponent } from './features/productos/productos.component';
import { CrearProductoComponent } from './features/productos/crear-producto.component';
import { InventarioComponent } from './features/inventario/inventario.component';
import { CrearInventarioComponent } from './features/inventario/crear-inventario.component';
import { OrdenesComponent } from './features/ordenes/ordenes.component';
import { ReportesComponent } from './features/reportes/reportes.component';
import { UsuarioComponent } from './features/usuarios/usuario.component';
import { CrearUsuarioComponent } from './features/usuarios/crear-usuario.component';
import { TiendaComponent } from './features/tienda/tienda.component';
import { DetalleProductoComponent } from './features/tienda/detalle-producto.component';
import { CarritoViewComponent } from './features/tienda/carrito-view.component';
import { PagarCarritoComponent } from './features/tienda/pagar-carrito.component';
import { DescuentosComponent } from './features/descuentos/descuentos.component';
import { CrearDescuentoComponent } from './features/descuentos/crear-descuento.component';

import { AuthGuard } from './core/guards/auth.guard';
import { RoleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', redirectTo: '/login', pathMatch: 'full' },

  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'categorias',component: CategoriasComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['admin'] }},
  { path: 'categorias/crear-categoria', component: CrearCategoriaComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['admin'] }},
  { path: 'categorias/editar/:id', component: CrearCategoriaComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['admin'] }},
  { path: 'productos', component: ProductosComponent, canActivate: [AuthGuard] },
  { path: 'productos/crear-inventario',component: CrearProductoComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['admin'] }},
  { path: 'productos/editar/:id', component: CrearProductoComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['admin'] }},
  { path: 'inventario', component: InventarioComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['admin'] }},
  { path: 'inventario/crear-inventario', component: CrearInventarioComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['admin'] }},
  { path: 'inventario/editar/:id', component: CrearInventarioComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['admin'] }},
  { path: 'ordenes', component: OrdenesComponent, canActivate: [AuthGuard]},
  { path: 'reportes', component: ReportesComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['admin'] }},
  { path: 'usuarios', component: UsuarioComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['admin'] }},
  { path: 'usuarios/crear-usuarios', component: CrearUsuarioComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['admin'] }},
  { path: 'usuarios/editar/:id', component: CrearUsuarioComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['admin'] }},
  { path: 'tienda', component: TiendaComponent, canActivate: [AuthGuard] },
  { path: 'tienda/carrito', component: CarritoViewComponent, canActivate: [AuthGuard]},
  { path: 'tienda/pagar-carrito', component: PagarCarritoComponent, canActivate: [AuthGuard]},
  { path: 'tienda/:id', component: DetalleProductoComponent, canActivate: [AuthGuard]},
  { path: 'descuentos', component: DescuentosComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['admin'] }},
  { path: 'descuentos/crear', component: CrearDescuentoComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['admin'] }}


];
