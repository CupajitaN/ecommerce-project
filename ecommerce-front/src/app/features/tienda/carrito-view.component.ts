import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { CarritoService } from '../../core/services/carrito.service';
import { Producto } from '../../core/models/producto.model';
import { IconsModule } from '../../shared/icons.module';
import { TopNavbarComponent } from '../../shared/top-navbar/top-navbar.component';
import Swal from 'sweetalert2';

@Component({
  standalone: true,
  selector: 'app-carrito-view',
  templateUrl: './carrito-view.component.html',
  imports: [CommonModule, RouterModule, IconsModule, TopNavbarComponent]
})
export class CarritoViewComponent implements OnInit {
    nombreUsuario = localStorage.getItem('nombre') || 'Usuario';
    productos: Producto[] = [];

    constructor(private carritoService: CarritoService,  private router: Router,) {}

    ngOnInit(): void {
        this.carritoService.carrito$.subscribe(data => {
            console.log('Productos en carrito (CarritoViewComponent):', data);
        this.productos = data;
        });
    }

    eliminarProducto(producto: Producto): void {
        Swal.fire({
        title: '¿Estás seguro?',
        text: `¿Deseas eliminar "${producto.nombre}" del carrito?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Sí, eliminar',
        cancelButtonText: 'Cancelar'
        }).then(result => {
        if (result.isConfirmed) {
            this.carritoService.eliminarDelCarrito(producto);
            Swal.fire('Eliminado', 'El producto fue eliminado del carrito', 'success');
        }
        });
    }

    obtenerTotal(): number {
        return this.productos.reduce((total, p) => {
            const precioFinal = p.descuento
            ? this.calcularPrecioConDescuento(p.precio, p.descuento.porcentaje)
            : p.precio;
            return total + precioFinal;
        }, 0);
    }

    pagarAhora(): void {
        this.router.navigate(['/tienda/pagar-carrito']);
    }

    volverATienda(): void {
        this.router.navigate(['/tienda']);
    }

    calcularPrecioConDescuento(precio?: number, porcentaje?: number): number {
        if (!precio || !porcentaje) return precio ?? 0;
        return precio * (1 - porcentaje / 100);
    }

}
