import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarritoService } from '../core/services/carrito.service';
import { Producto } from '../core/models/producto.model';
import { IconsModule } from './icons.module';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-carrito',
  imports: [CommonModule, IconsModule],
  templateUrl: './carrito.component.html',
})
export class CarritoComponent implements OnInit {
  productos: Producto[] = [];
  mostrarLista = false;

  constructor(
    private carritoService: CarritoService,
    private router: Router
  ) {}

  ngOnInit() {
    this.carritoService.carrito$.subscribe(data => {
      this.productos = data;
    });
  }

  toggleLista() {
    this.mostrarLista = !this.mostrarLista;
  }

  obtenerTotal(): number {
    return this.productos.reduce((total, producto) => {
      const precioFinal = producto.descuento
        ? this.calcularPrecioConDescuento(producto.precio, producto.descuento.porcentaje)
        : producto.precio;
      return total + precioFinal;
    }, 0);
  }

  irAlCarrito() {
    this.mostrarLista = false;
    this.router.navigate(['/tienda/carrito']);
  }

  calcularPrecioConDescuento(precio?: number, porcentaje?: number): number {
    if (!precio || !porcentaje) return precio ?? 0;
    return precio * (1 - porcentaje / 100);
  }
}
