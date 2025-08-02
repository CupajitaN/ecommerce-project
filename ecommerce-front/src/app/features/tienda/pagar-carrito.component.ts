import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { TopNavbarComponent } from '../../shared/top-navbar/top-navbar.component';
import { CarritoService } from '../../core/services/carrito.service';
import { Producto } from '../../core/models/producto.model';
import { UsuarioService } from '../../core/services/usuario.service';
import { OrdenesService } from '../../core/services/orden.service';
import Swal from 'sweetalert2';
import { NgxMaskDirective } from 'ngx-mask';

@Component({
  standalone: true,
  selector: 'app-pagar-carrito',
  templateUrl: './pagar-carrito.component.html',
  imports: [CommonModule, FormsModule, RouterModule, TopNavbarComponent, NgxMaskDirective]
})
export class PagarCarritoComponent implements OnInit {
    paso = 1;
    productos: Producto[] = [];
    total = 0;

    // Paso 1
    nombre = '';
    correo = '';
    direccion = '';

    // Paso 2
    tarjeta = {
        nombre: '',
        numero: '',
        vencimiento: '',
        cvv: ''
    };

    tipoDescuentoAplicado: string = '';
    montoDescuento: number = 0;
    pagando = false;
    pedidoAleatorio: boolean = false;

    constructor(
        private carritoService: CarritoService,
        private usuarioService: UsuarioService,
        private ordenesService: OrdenesService,
        private router: Router
    ) {}

    ngOnInit(): void {
        const usuario = this.usuarioService.getUsuarioActual();
        this.nombre = usuario?.nombre || '';
        this.correo = usuario?.correo || '';
        
        this.carritoService.carrito$.subscribe(productos => {
        this.productos = productos;
        this.total = productos.reduce((acc, p) => acc + this.calcularPrecioConDescuento(p.precio, p.descuento?.porcentaje), 0);
        });
    }

    siguientePaso() {
        if (this.paso < 3) this.paso++;
    }

    pasoAnterior() {
        if (this.paso > 1) this.paso--;
    }

    confirmarPago() {
        if (this.pagando) return;

        const usuario = this.usuarioService.getUsuarioActual();
        if (!usuario || !usuario.id) {
            Swal.fire('Error', 'Usuario no autenticado correctamente', 'error');
            return;
        }

        this.pagando = true;

        const orden = {
            usuarioId: usuario.id,
            pedidoAleatorio: this.pedidoAleatorio,
            detalles: this.productos.map(p => ({
            productoId: p.id!,
            cantidad: 1,
            precioUnitario: this.calcularPrecioConDescuento(p.precio, p.descuento?.porcentaje)
            }))
        };

        this.ordenesService.crearOrden(orden).subscribe({
            next: (respuesta) => {
            this.tipoDescuentoAplicado = respuesta.tipoDescuentoAplicado || '';
            this.montoDescuento = respuesta.descuentoAplicado || 0;
            this.carritoService.vaciarCarrito();
            this.paso = 3;

            Swal.fire({
                icon: 'success',
                title: '¡Pago exitoso!',
                text: `Orden creada con ID ${respuesta.id}. Serás redirigido a la tienda en 15 segundos.`,
                timer: 15000,
                timerProgressBar: true,
                position: 'bottom-end',
                showConfirmButton: false
            });

            setTimeout(() => {
                this.router.navigate(['/tienda']);
            }, 15000);
            },
            error: (err) => {
            console.error('Error al crear la orden:', err);
            this.pagando = false;
            Swal.fire('Error', 'No se pudo crear la orden', 'error');
            }
        });
    }


    calcularPrecioConDescuento(precio?: number, porcentaje?: number): number {
        if (!precio || !porcentaje) return precio ?? 0;
        return precio * (1 - porcentaje / 100);
    }

    calcularTotalAhorro(): number {
        return this.productos.reduce((total, p) => {
            if (p.descuento?.porcentaje) {
            const ahorro = p.precio - this.calcularPrecioConDescuento(p.precio, p.descuento.porcentaje);
            return total + ahorro;
            }
            return total;
        }, 0);
    }
}
