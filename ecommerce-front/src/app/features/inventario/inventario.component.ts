import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { IconsModule } from '../../shared/icons.module';
import { TopNavbarComponent } from '../../shared/top-navbar/top-navbar.component';
import { InventarioService, InventarioDto } from '../../core/services/inventario.service';

@Component({
  selector: 'app-inventario',
  standalone: true,
  imports: [CommonModule, RouterModule, IconsModule, TopNavbarComponent],
  templateUrl: './inventario.component.html',
})
export class InventarioComponent implements OnInit {
  nombreUsuario = localStorage.getItem('nombre') || 'Usuario';
  inventario: InventarioDto[] = [];

  constructor(private router: Router, private inventarioService: InventarioService) {}

    ngOnInit(): void {
      this.inventarioService.obtenerInventario().subscribe(data => {
        this.inventario = data;
      });
    }

    crearUsuario() {
        this.router.navigate(['/inventario/crear-inventario']);
    }

    editarInventario(id: number) {
      this.router.navigate(['/inventario/editar', id]);
    }
}
