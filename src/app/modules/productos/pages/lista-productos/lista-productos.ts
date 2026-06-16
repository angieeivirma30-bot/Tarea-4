import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-lista-productos',
  imports: [CommonModule, RouterLink],
  templateUrl: './lista-productos.html',
  styleUrl: './lista-productos.css'
})
export class ListaProductos {

  productos = [
    {
      id: 1,
      nombre: 'Notebook Lenovo',
      precio: 850000
    },
    {
      id: 2,
      nombre: 'Mouse Logitech',
      precio: 25000
    },
    {
      id: 3,
      nombre: 'Teclado Redragon',
      precio: 60000
    }
  ];

}