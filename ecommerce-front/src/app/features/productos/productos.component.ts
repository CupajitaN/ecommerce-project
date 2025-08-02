import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { TopNavbarComponent } from '../../shared/top-navbar/top-navbar.component';
import { IconsModule } from '../../shared/icons.module';
import { ProductoService} from '../../core/services/producto.service';
import { Producto } from '../../core/models/producto.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, TopNavbarComponent, RouterModule, IconsModule],
  templateUrl: './productos.component.html',
})
export class ProductosComponent implements OnInit {
  nombreUsuario = localStorage.getItem('nombre') || 'Usuario';
  productos: Producto[] = [];

  constructor(private router: Router, private productoService: ProductoService) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos() {
    this.productoService.listarActivos().subscribe(data => {
      this.productos = data;
    });
  }

  crearProducto() {
    this.router.navigate(['/productos/crear-inventario']);
  }

  editarProducto(id: number) {
    this.router.navigate(['/productos/editar', id]);
  }

  eliminarProducto(id: number) {
    Swal.fire({
      title: '¿Estás seguro?',
      text: 'Este producto será desactivado.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, desactivar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.productoService.desactivarProducto(id).subscribe(() => {
          Swal.fire('Desactivado', 'El producto ha sido desactivado.', 'success');
          this.cargarProductos();
        }, () => {
          Swal.fire('Error', 'No se pudo desactivar el producto', 'error');
        });
      }
    });
  }
}
