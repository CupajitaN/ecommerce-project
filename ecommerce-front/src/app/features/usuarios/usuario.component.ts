import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { TopNavbarComponent } from '../../shared/top-navbar/top-navbar.component';
import { IconsModule } from '../../shared/icons.module';
import { UsuarioService } from '../../core/services/usuario.service';
import { RoleFormatPipe } from '../../shared/pipes/role-format.pipe';

@Component({
  selector: 'app-usuario',
  standalone: true,
  imports: [CommonModule, RouterModule, TopNavbarComponent, IconsModule, RoleFormatPipe],
  templateUrl: './usuario.component.html',
})
export class UsuarioComponent {
    nombreUsuario = localStorage.getItem('nombre') || 'Usuario';
    usuarios: any[] = [];

    constructor(private router: Router, private usuarioService: UsuarioService) {}

    crearUsuario() {
        this.router.navigate(['/usuarios/crear-usuarios']);
    }

    ngOnInit(): void {
        this.usuarioService.obtenerUsuarios().subscribe(data => {
        this.usuarios = data;
        });
    }

    editarUsuario(id: number) {
    this.router.navigate(['/usuarios/editar/', id]);
    }

    desactivarUsuario(id: number) {
        Swal.fire({
            title: '¿Estás seguro?',
            text: 'El usuario será desactivado',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Sí, desactivar',
            cancelButtonText: 'Cancelar'
        }).then((result) => {
            if (result.isConfirmed) {
            this.usuarioService.eliminarUsuario(id).subscribe(() => {
                this.usuarios = this.usuarios.filter(u => u.id !== id);
                Swal.fire('Desactivado', 'El usuario ha sido desactivado.', 'success');
            }, () => {
                Swal.fire('Error', 'No se pudo desactivar el usuario.', 'error');
            });
            }
        });
    }
}
