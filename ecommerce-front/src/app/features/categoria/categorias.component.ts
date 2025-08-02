import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { IconsModule } from '../../shared/icons.module';
import { TopNavbarComponent } from '../../shared/top-navbar/top-navbar.component';
import { CategoriaService, Categoria } from '../../core/services/categoria.service';

@Component({
  selector: 'app-categorias',
  standalone: true,
  imports: [CommonModule, RouterModule, IconsModule, TopNavbarComponent],
  templateUrl: './categorias.component.html',
})
export class CategoriasComponent implements OnInit {
  nombreUsuario = localStorage.getItem('nombre') || 'Usuario';
  categorias: Categoria[] = [];

  constructor(
    private router: Router,
    private categoriaService: CategoriaService
  ) {}

  ngOnInit(): void {
    this.categoriaService.obtenerCategorias().subscribe(data => {
      this.categorias = data;
    });
  }

  crearCategoria() {
    this.router.navigate(['/categorias/crear-categoria']);
  }

  editarCategoria(id: number) {
    console.log('Editando categoría:', id);
    this.router.navigate(['/categorias/editar', id]);
  }
}
