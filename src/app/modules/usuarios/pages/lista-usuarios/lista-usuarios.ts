import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-usuarios',
  imports: [CommonModule],
  templateUrl: './lista-usuarios.html',
  styleUrl: './lista-usuarios.css'
})
export class ListaUsuarios {
  usuarios = [
    {
      id: 1,
      nombre: 'Ana García',
      email: 'ana@email.com'
    },
    {
      id: 2,
      nombre: 'Carlos Pérez',
      email: 'carlos@email.com'
    },
    {
      id: 3,
      nombre: 'María López',
      email: 'maria@email.com'
    }
  ];
}