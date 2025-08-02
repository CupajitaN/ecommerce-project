import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TopNavbarComponent } from '../../shared/top-navbar/top-navbar.component';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { ReportesService } from '../../core/services/reportes.service';

@Component({
  selector: 'app-reportes',
  standalone: true,
  imports: [CommonModule, RouterModule, TopNavbarComponent, NgxChartsModule],
  templateUrl: './reportes.component.html',
})
export class ReportesComponent implements OnInit {
  nombreUsuario = localStorage.getItem('nombre') || 'Usuario';

  productosActivos: any[] = [];
  productosMasVendidos: any[] = [];
  clientesFrecuentes: any[] = [];

  view: [number, number] = [700, 300];

  constructor(private reportesService: ReportesService) {}

  ngOnInit(): void {
    this.cargarProductosActivos();
    this.reportesService.obtenerTopProductos().subscribe(data => {
      this.productosMasVendidos = data.map(p => ({
        name: p.nombreProducto,
        value: p.cantidadVendida
      }));
    });

    this.reportesService.obtenerTopClientes().subscribe(data => {
      this.clientesFrecuentes = data.map(c => ({
        name: c.nombreCliente,
        value: c.ordenesRealizadas
      }));
    });
  }

  cargarProductosActivos() {
    this.reportesService.obtenerProductosActivos().subscribe(data => {
      this.productosActivos = data;
    });
  }
}