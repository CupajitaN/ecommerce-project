import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TopNavbarComponent } from '../../shared/top-navbar/top-navbar.component';
import { DecimalPipe, DatePipe, CommonModule } from '@angular/common';
import { IconsModule } from '../../shared/icons.module';
import { DashboardService } from '../../core/services/dashboard.service';
import { DescuentosService } from '../../core/services/descuentos.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  standalone: true,
  imports: [
    TopNavbarComponent,
    RouterModule,
    DecimalPipe,
    DatePipe,
    CommonModule,
    IconsModule
  ],
})
export class DashboardComponent implements OnInit {
  nombreUsuario = localStorage.getItem('nombre') || 'Usuario';
  rolUsuario = localStorage.getItem('role')?.toLowerCase() || 'cliente';
  descuentosActivos: any[] = [];

  totalProductos = 0;
  totalOrdenes = 0;
  clientesFrecuentes = 0;

  ordenesRecientes: any[] = [];
  ordenesCliente: any[] = [];

  constructor(private dashboardService: DashboardService, private descuentosService: DescuentosService) {}

  ngOnInit(): void {
    this.descuentosService.obtenerDescuentosActivos().subscribe({
      next: (data) => {
        this.descuentosActivos = data;
      },
      error: (err) => {
        console.error('Error al cargar descuentos:', err);
      },
    });

    this.dashboardService.obtenerOrdenes().subscribe(data => {
      if (this.rolUsuario === 'admin') {
        this.ordenesRecientes = data.slice(-5).reverse();
        this.totalOrdenes = data.length;
      } else {
        const ordenesDelCliente = data.filter(o => o.cliente === this.nombreUsuario);
        this.ordenesCliente = ordenesDelCliente.slice(-5).reverse();
        this.totalOrdenes = ordenesDelCliente.length;
      }
    });

    this.dashboardService.obtenerProductosActivos().subscribe(data => {
      this.totalProductos = data.length;
    });

    if (this.rolUsuario === 'admin') {
      this.dashboardService.obtenerClientesFrecuentes().subscribe(data => {
        this.clientesFrecuentes = data.length;
      });
    }
  }
}
