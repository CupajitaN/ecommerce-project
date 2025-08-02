import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TopNavbarComponent } from '../../shared/top-navbar/top-navbar.component';
import { DescuentosService, DescuentoCreateDto } from '../../core/services/descuentos.service';
import { ProductoService } from '../../core/services/producto.service';
import { IconsModule } from '../../shared/icons.module';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-crear-descuento',
  standalone: true,
  imports: [CommonModule, FormsModule, TopNavbarComponent, IconsModule],
  templateUrl: './crear-descuento.component.html',
})
export class CrearDescuentoComponent {
  nombreUsuario = localStorage.getItem('nombre') || 'Usuario';

  descuento: DescuentoCreateDto = {
    nombre: '',
    tipo: 'HORA',
    porcentaje: 0,
    fechaInicio: '',
    fechaFin: '',
    condicion: '',
    productoId: null
  };

  productos: any[] = [];

  constructor(
    private descuentosService: DescuentosService,
    private productosService: ProductoService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.productosService.listarActivos().subscribe(data => {
      this.productos = data;
    });
  }

  crear() {
    if (this.descuento.porcentaje <= 0 || this.descuento.porcentaje > 100) {
      Swal.fire('Error', 'Porcentaje debe estar entre 1 y 100', 'error');
      return;
    }

    this.descuentosService.crear(this.descuento).subscribe({
      next: () => {
        Swal.fire('Éxito', 'Descuento creado correctamente', 'success');
        this.router.navigate(['/descuentos']);
      },
      error: () => {
        Swal.fire('Error', 'No se pudo crear el descuento', 'error');
      }
    });
  }

  volver() {
    this.router.navigate(['/descuentos']);
  }
}
