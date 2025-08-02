import { Component, OnInit } from '@angular/core';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { TopNavbarComponent } from '../../shared/top-navbar/top-navbar.component';
import { UsuarioService } from '../../core/services/usuario.service';
import { RoleFormatPipe } from '../../shared/pipes/role-format.pipe';

@Component({
  selector: 'app-crear-usuario',
  standalone: true,
  templateUrl: './crear-usuario.component.html',
  imports: [CommonModule, FormsModule, RouterModule, TopNavbarComponent, RoleFormatPipe],
})
export class CrearUsuarioComponent implements OnInit {
    nombreUsuario = localStorage.getItem('nombre') || 'Usuario';
    roles: any[] = [];

    nuevoUsuario = {
        nombre: '',
        correo: '',
        rol: 'cliente',
        contrasena: ''
    };

    esEdicion = false;
    usuarioId: number | null = null;

    constructor(
        private usuarioService: UsuarioService,
        private router: Router,
        private route: ActivatedRoute
    ) {}

    ngOnInit(): void {
        this.usuarioService.obtenerRoles().subscribe(data => {
        this.roles = data;
        });

        const idParam = this.route.snapshot.paramMap.get('id');
        if (idParam) {
        this.esEdicion = true;
        this.usuarioId = +idParam;

        this.usuarioService.obtenerUsuarioPorId(this.usuarioId).subscribe(usuario => {
            this.nuevoUsuario = {
            nombre: usuario.nombre,
            correo: usuario.correo,
            rol: usuario.rol,
            contrasena: ''
            };
        });
        }
    }

    crearUsuario() {
        if (this.esEdicion && this.usuarioId) {
            this.usuarioService.actualizarUsuario(this.usuarioId, this.nuevoUsuario).subscribe(() => {
            Swal.fire({
                icon: 'success',
                title: 'Usuario actualizado',
                timer: 1500,
                showConfirmButton: false
            });
            this.router.navigate(['/usuarios']);
            }, err => {
            Swal.fire('Error', 'No se pudo actualizar el usuario', 'error');
            });
        } else {
            this.usuarioService.crearUsuario(this.nuevoUsuario).subscribe({
            next: (resp) => {
                Swal.fire({
                icon: 'success',
                title: 'Usuario creado',
                timer: 1500,
                showConfirmButton: false
                });
                this.router.navigate(['/usuarios']);
            },
            error: (err) => {
                Swal.fire('Error', 'No se pudo crear el usuario. Verifica los datos.', 'error');
            }
            });
        }
    }

    cancelar() {
        this.router.navigate(['/usuarios']);
    }
}