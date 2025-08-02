import { Component, Input } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-top-navbar',
  templateUrl: './top-navbar.component.html',
  styleUrls: ['./top-navbar.component.css'],
  standalone: true,
  imports: [RouterModule, CommonModule]
})
export class TopNavbarComponent {
  @Input() nombreUsuario: string = 'Usuario';
  rolUsuario: string | null = null;
  mostrarMenu = false;
  
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.rolUsuario = localStorage.getItem('role');
  }

  cerrarSesion() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}