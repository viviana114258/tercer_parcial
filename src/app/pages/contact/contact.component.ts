import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MenuComponent } from '../../commons/menu/menu.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, MenuComponent],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit {

  cocinas: any[] = [];

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Inicialmente la lista queda vacía; si hay un servicio disponible
    // se puede inyectar y cargar los datos aquí.
  }

  verEstufas(id: number): void {
    this.router.navigate(['/cocina', id, 'estufas']);
  }

  nuevaCocina(): void {
    this.router.navigate(['/cocina/nueva']);
  }

  editarCocina(id: number) {
    this.router.navigate(['cocina/editar', id]);
  }

  eliminarCocina(id: number): void {
    if (confirm('¿Seguro que deseas eliminar esta cocina?')) {
      // Si existiera un servicio, llamar aquí para eliminar en backend.
      this.cocinas = this.cocinas.filter(c => c.id !== id);
    }
  }
}
