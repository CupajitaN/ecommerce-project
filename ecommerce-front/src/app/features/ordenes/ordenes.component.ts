import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TopNavbarComponent } from '../../shared/top-navbar/top-navbar.component';
import { IconsModule } from '../../shared/icons.module';
import { OrdenesService } from '../../core/services/orden.service';

@Component({
  selector: 'app-ordenes',
  standalone: true,
  imports: [CommonModule, RouterModule, DecimalPipe, DatePipe, TopNavbarComponent, IconsModule],
  templateUrl: './ordenes.component.html',
})
export class OrdenesComponent implements OnInit {
  nombreUsuario = localStorage.getItem('nombre') || 'Usuario';
  rolUsuario = localStorage.getItem('role') || 'cliente';

  ordenes: any[] = [];
  mostrarModal = false;
  productosModal: any[] = [];

  constructor(private ordenesService: OrdenesService) {}

  ngOnInit(): void {
    this.ordenesService.getOrdenes().subscribe({
      next: (data) => this.ordenes = data,
      error: (err) => console.error('Error al cargar órdenes', err)
    });
  }

  get ordenesFiltradas() {
    return this.rolUsuario === 'admin'
      ? this.ordenes 
      : this.ordenes.filter(o => o.cliente === this.nombreUsuario);
  }

  getNombresProductos(detalles: any[]): string[] {
    return detalles.map(d => d.nombreProducto || `Producto #${d.productoId}`);
  }

  verProductos(detalles: any[]) {
    this.productosModal = detalles;
    this.mostrarModal = true;
  }

  cerrarModal() {
    this.mostrarModal = false;
  }
}