import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { TopNavbarComponent } from '../../shared/top-navbar/top-navbar.component';
import { CategoriaService, Categoria } from '../../core/services/categoria.service';

@Component({
  selector: 'app-crear-categoria',
  standalone: true,
  templateUrl: './crear-categoria.component.html',
  imports: [CommonModule, FormsModule, RouterModule, TopNavbarComponent]
})
export class CrearCategoriaComponent implements OnInit {
  nombreUsuario = localStorage.getItem('nombre') || 'Usuario';
  esEdicion = false;
  categoriaId: number | null = null;

  categoria: Partial<Categoria> = {
    nombre: '',
    descripcion: ''
  };

  constructor(
    private categoriaService: CategoriaService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.esEdicion = true;
      this.categoriaId = +idParam;

      this.categoriaService.obtenerPorId(this.categoriaId).subscribe(data => {
        this.categoria = {
          nombre: data.nombre,
          descripcion: data.descripcion
        };
      });
    }
  }

  guardarCategoria() {
    if (!this.categoria.nombre) {
      Swal.fire('Advertencia', 'El nombre es obligatorio', 'warning');
      return;
    }

    if (this.esEdicion && this.categoriaId !== null) {
      this.categoriaService.actualizarCategoria(this.categoriaId, this.categoria).subscribe(() => {
        Swal.fire('Actualizado', 'Categoría actualizada correctamente', 'success');
        this.router.navigate(['/categorias']);
      }, () => {
        Swal.fire('Error', 'No se pudo actualizar la categoría', 'error');
      });
    } else {
      this.categoriaService.crearCategoria(this.categoria).subscribe(() => {
        Swal.fire('Creado', 'Categoría creada correctamente', 'success');
        this.router.navigate(['/categorias']);
      }, () => {
        Swal.fire('Error', 'No se pudo crear la categoría', 'error');
      });
    }
  }

  cancelar() {
    this.router.navigate(['/categorias']);
  }
}
