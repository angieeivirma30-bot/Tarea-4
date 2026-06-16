import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-detalle-producto',
  imports: [CommonModule, RouterLink],
  templateUrl: './detalle-producto.html',
  styleUrl: './detalle-producto.css'
})
export class DetalleProducto {
  private route = inject(ActivatedRoute);

  productos = [
    { id: 1, nombre: 'Notebook Lenovo', descripcion: 'Notebook para trabajo y estudio.', precio: 850000 },
    { id: 2, nombre: 'Mouse Logitech', descripcion: 'Mouse inalámbrico ergonómico.', precio: 25000 },
    { id: 3, nombre: 'Teclado Redragon', descripcion: 'Teclado mecánico gamer.', precio: 60000 }
  ];

  idProducto = Number(this.route.snapshot.paramMap.get('id'));

  producto = this.productos.find(
    producto => producto.id === this.idProducto
  );
}
