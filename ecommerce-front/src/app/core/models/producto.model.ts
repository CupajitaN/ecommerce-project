export interface Producto {
  id: number;
  nombre: string;
  descripcion?: string;
  precio: number;
  cantidad: number;
  categoriaId: number;
  inventarioId: number;
  stock?: number;
  activo?: boolean;
  imagen?: string;

  descuento?: {
    id: number;
    nombre: string;
    tipo: string;
    porcentaje: number;
    fechaInicio: string;
    fechaFin: string;
    condicion: string;
  };
}