import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../core/services/producto.service';
import { Producto } from '../../core/models/producto.model';
import { CategoriaService, Categoria } from '../../core/services/categoria.service';
import { InventarioService, InventarioDto } from '../../core/services/inventario.service';
import { TopNavbarComponent } from '../../shared/top-navbar/top-navbar.component';
import { CarritoComponent } from '../../shared/carrito.component'; 
import { CarritoService } from '../../core/services/carrito.service';

@Component({
  standalone: true,
  selector: 'app-tienda',
  templateUrl: './tienda.component.html',
  imports: [CommonModule, RouterModule, FormsModule, TopNavbarComponent, CarritoComponent],
})
export class TiendaComponent implements OnInit {
    nombreUsuario = localStorage.getItem('nombre') || 'Usuario';
    productos: Producto[] = [];
    productosFiltrados: Producto[] = [];
    categorias: Categoria[] = [];
    inventarios: InventarioDto[] = [];

    productoSeleccionado: Producto | null = null;
    modalAbierto: boolean = false;

    filtroNombre: string = '';
    filtroCategoria: number | null = null;
    filtroInventario: number | null = null;

    constructor(
        private productoService: ProductoService,
        private categoriaService: CategoriaService,
        private inventarioService: InventarioService,
        private router: Router,
        private carritoService: CarritoService
    ) {}

    ngOnInit(): void {
        this.productoService.listarActivos().subscribe(data => {
        this.productos = data;
        this.aplicarFiltros();
        });

        this.categoriaService.obtenerCategorias().subscribe(data => {
        this.categorias = data;
        });

        this.inventarioService.obtenerInventario().subscribe(data => {
        this.inventarios = data;
        });
    }

    aplicarFiltros(): void {
        this.productosFiltrados = this.productos.filter(p => {
        return (
            (!this.filtroNombre || p.nombre.toLowerCase().includes(this.filtroNombre.toLowerCase())) &&
            (!this.filtroCategoria || p.categoriaId === this.filtroCategoria) &&
            (!this.filtroInventario || p.inventarioId === this.filtroInventario)
        );
        });
    }

    abrirProducto(id: number): void {
        this.router.navigate(['/tienda', id]);
    }

    calcularPrecioConDescuento(precio?: number, porcentaje?: number): number {
        if (!precio || !porcentaje) return precio ?? 0;
        return precio * (1 - porcentaje / 100);
    }
}