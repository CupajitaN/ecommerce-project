import { Injectable } from '@angular/core';
import { BehaviorSubject, forkJoin, of } from 'rxjs';
import { ProductoService } from './producto.service';
import { Producto } from '../models/producto.model';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class CarritoService {
  private carrito: Producto[] = [];
  private carritoSubject = new BehaviorSubject<Producto[]>([]);
  carrito$ = this.carritoSubject.asObservable();

  constructor(private productoService: ProductoService) {
    const guardado = localStorage.getItem('carrito');
    const ids: number[] = guardado ? JSON.parse(guardado) : [];

    if (ids.length > 0) {
      const observables = ids.map(id =>
        this.productoService.obtenerPorId(id).pipe(
          catchError(() => of(null))
        )
      );

      forkJoin(observables).subscribe(productos => {
        this.carrito = productos.filter(p => p !== null) as Producto[];
        this.carritoSubject.next([...this.carrito]);
      });
    }
  }

  private actualizarStorage() {
    const ids = this.carrito.map(p => p.id);
    localStorage.setItem('carrito', JSON.stringify(ids));
  }

  agregarAlCarrito(producto: Producto) {
    if (!producto.id) return;

    const existe = this.carrito.find(p => p.id === producto.id);
    if (!existe) {
      this.carrito.push(producto);
      this.carritoSubject.next([...this.carrito]);
      this.actualizarStorage();
    }
  }

  eliminarDelCarrito(producto: Producto) {
    this.carrito = this.carrito.filter(p => p.id !== producto.id);
    this.carritoSubject.next([...this.carrito]);
    this.actualizarStorage();
  }

  vaciarCarrito() {
    this.carrito = [];
    this.carritoSubject.next([]);
    localStorage.removeItem('carrito');
  }
}
