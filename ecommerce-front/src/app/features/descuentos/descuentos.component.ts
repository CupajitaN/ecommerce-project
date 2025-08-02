import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { TopNavbarComponent } from '../../shared/top-navbar/top-navbar.component';
import { IconsModule } from '../../shared/icons.module';
import { DescuentosService } from '../../core/services/descuentos.service';

@Component({
  selector: 'app-descuentos',
  standalone: true,
  imports: [CommonModule, RouterModule, TopNavbarComponent, IconsModule],
  templateUrl: './descuentos.component.html',
})
export class DescuentosComponent implements OnInit {
  nombreUsuario = localStorage.getItem('nombre') || 'Usuario';
  descuentos: any[] = [];

  constructor(
    private descuentosService: DescuentosService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.descuentosService.listar().subscribe(data => {
      this.descuentos = data;
    });
  }

  crearDescuento() {
    this.router.navigate(['/descuentos/crear']);
  }
}