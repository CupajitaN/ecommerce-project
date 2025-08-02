import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators, FormGroup } from '@angular/forms';
import { ProductoService } from '../../core/services/producto.service';
import { InventarioService } from '../../core/services/inventario.service';
import { CategoriaService } from '../../core/services/categoria.service';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { TopNavbarComponent } from '../../shared/top-navbar/top-navbar.component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-crear-producto',
  standalone: true,
  imports: [CommonModule, TopNavbarComponent, ReactiveFormsModule, RouterModule],
  templateUrl: './crear-producto.component.html'
})
export class CrearProductoComponent implements OnInit {
    nombreUsuario = localStorage.getItem('nombre') || 'Usuario';
    esEdicion = false;
    productoId: number | null = null;
    form!: FormGroup;
    categorias: any[] = [];
    inventarios: any[] = [];
    selectedFile: File | null = null;
    imagenActual: string | null = null;

    constructor(
      private fb: FormBuilder,
      private productoService: ProductoService,
      private categoriaService: CategoriaService,
      private inventarioService: InventarioService,
      private router: Router,
      private route: ActivatedRoute
    ) {}

    async ngOnInit(): Promise<void> {
        this.form = this.fb.group({
            nombre: ['', Validators.required],
            descripcion: [''],
            precio: [0, [Validators.required, Validators.min(0)]],
            categoriaId: [null, Validators.required],
            inventarioId: [null, Validators.required],
            cantidad: [0, [Validators.required, Validators.min(1)]],
            imagen: [null]
        });

        const idParam = this.route.snapshot.paramMap.get('id');

        try {
            const [categoriasData, inventariosData] = await Promise.all([
            this.categoriaService.obtenerCategorias().toPromise(),
            this.inventarioService.obtenerInventario().toPromise()
            ]);

            this.categorias = categoriasData || [];
            this.inventarios = inventariosData || [];

            if (idParam) {
            this.esEdicion = true;
            this.productoId = +idParam;

            this.productoService.obtenerPorId(this.productoId).subscribe(data => {
                this.form.patchValue({
                  nombre: data.nombre,
                  descripcion: data.descripcion,
                  precio: data.precio,
                  categoriaId: data.categoriaId,
                  inventarioId: data.inventarioId,
                  cantidad: data.cantidad
                });
                this.imagenActual = data.imagen ?? null;
            });
            }
        } catch (error) {
            console.error('Error cargando datos:', error);
            Swal.fire('Error', 'No se pudieron cargar categorías o inventario', 'error');
        }
    }

  guardar() {
    if (this.form.invalid) {
      Swal.fire('Formulario inválido', 'Revisa los campos obligatorios', 'warning');
      return;
    }

    const formData = new FormData();
    formData.append('nombre', this.form.value.nombre || '');
    formData.append('descripcion', this.form.value.descripcion || '');
    formData.append('precio', this.form.value.precio?.toString() || '0');
    formData.append('categoriaId', this.form.value.categoriaId!.toString());
    formData.append('inventarioId', this.form.value.inventarioId!.toString());
    formData.append('cantidad', this.form.value.cantidad?.toString() || '0');

    if (this.selectedFile) {
      formData.append('imagen', this.selectedFile);
    }

    if (this.esEdicion && this.productoId !== null) {
      this.productoService.actualizarProducto(this.productoId, formData).subscribe({
        next: () => {
          Swal.fire('Actualizado', 'Producto actualizado correctamente', 'success');
          this.router.navigate(['/productos']);
        },
        error: err => {
          console.error(err);
          Swal.fire('Error', 'No se pudo actualizar el producto', 'error');
        }
      });
    } else {
      this.productoService.crearProducto(formData).subscribe({
        next: () => {
          Swal.fire('¡Éxito!', 'Producto creado correctamente', 'success');
          this.router.navigate(['/productos']);
        },
        error: err => {
          console.error(err);
          const mensaje = err?.error || 'Ocurrió un error al crear el producto';
          Swal.fire('Error', mensaje, 'error');
        }
      });
    }
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }

  cancelar() {
    this.router.navigate(['/productos']);
  }
}
