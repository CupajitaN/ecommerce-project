import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { TopNavbarComponent } from '../../shared/top-navbar/top-navbar.component';
import { InventarioService } from '../../core/services/inventario.service';

@Component({
  selector: 'app-crear-inventario',
  standalone: true,
  templateUrl: './crear-inventario.component.html',
  imports: [CommonModule, FormsModule, RouterModule, TopNavbarComponent]
})
export class CrearInventarioComponent implements OnInit {
  nombreUsuario = localStorage.getItem('nombre') || 'Usuario';
  esEdicion = false;
  inventarioId: number | null = null;

  inventario = {
    nombre: '',
    cantidadDisponible: 0
  };

  constructor(
    private inventarioService: InventarioService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.esEdicion = true;
      this.inventarioId = +idParam;

      this.inventarioService.obtenerPorId(this.inventarioId).subscribe(data => {
        this.inventario = {
          nombre: data.nombre,
          cantidadDisponible: data.cantidadDisponible
        };
      });
    }
  }

  guardarInventario() {
    if (this.esEdicion && this.inventarioId !== null) {
      this.inventarioService.actualizarInventario(this.inventarioId, this.inventario).subscribe(() => {
        Swal.fire('Actualizado', 'Inventario actualizado correctamente', 'success');
        this.router.navigate(['/inventario']);
      }, () => {
        Swal.fire('Error', 'No se pudo actualizar', 'error');
      });
    } else {
      this.inventarioService.crearInventario(this.inventario).subscribe(() => {
        Swal.fire('Creado', 'Inventario creado correctamente', 'success');
        this.router.navigate(['/inventario']);
      }, () => {
        Swal.fire('Error', 'No se pudo crear el inventario', 'error');
      });
    }
  }

  cancelar() {
    this.router.navigate(['/inventario']);
  }
}
