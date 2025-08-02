import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductoService } from '../../core/services/producto.service';
import { Producto } from '../../core/models/producto.model';
import { TopNavbarComponent } from '../../shared/top-navbar/top-navbar.component';
import { IconsModule } from '../../shared/icons.module';
import Swal from 'sweetalert2';
import { CarritoComponent } from '../../shared/carrito.component';
import { CarritoService } from '../../core/services/carrito.service';

@Component({
  standalone: true,
  selector: 'app-detalle-producto',
  templateUrl: './detalle-producto.component.html',
  imports: [CommonModule, TopNavbarComponent, IconsModule, CarritoComponent],
})
export class DetalleProductoComponent implements OnInit {
    nombreUsuario = localStorage.getItem('nombre') || 'Usuario';
    producto: Producto | null = null;

    constructor(
        private route: ActivatedRoute,
        private productoService: ProductoService,
        private router: Router,
        private carritoService: CarritoService,
    ) {}

    ngOnInit(): void {
        const id = Number(this.route.snapshot.paramMap.get('id'));
        this.productoService.obtenerPorId(id).subscribe(p => this.producto = p);
    }

    volverATienda(): void {
        this.router.navigate(['/tienda']);
    }

    agregarAlCarrito(): void {
        if (this.producto) {
            this.carritoService.agregarAlCarrito(this.producto);
            Swal.fire('¡Añadido!', 'El producto fue añadido al carrito', 'success');
        }
    }

    calcularPrecioConDescuento(precio?: number, porcentaje?: number): number {
        if (!precio || !porcentaje) return precio ?? 0;
        return precio * (1 - porcentaje / 100);
    }
}
