import { Component } from '@angular/core';
import { MenuComponent } from '../../commons/menu/menu.component';
import { FormsModule } from '@angular/forms'; 
import { CommonModule } from '@angular/common';

@Component({
  
  selector: 'app-careers',
   imports:[MenuComponent,FormsModule, CommonModule],
  
  templateUrl: './careers.component.html',
  styleUrls: ['./careers.component.css']
  
})
export class CareersComponent {

  // Formulario inicial
  formData = {
    id: null,
    color: '',
    material: '',
    precio: null,
    imagen: ''
  };

  // Array de sillas
  items: any[] = [];

  // Crear silla
  create() {
    if (!this.formData.color || !this.formData.material || !this.formData.precio) {
      alert('Completa todos los campos');
      return;
    }
    const newItem = { ...this.formData, id: Date.now() }; // id único
    this.items.push(newItem);
    this.clearForm();
  }

  // Editar silla
  edit(item: any) {
    this.formData = { ...item };
  }

  // Actualizar silla
  update() {
    const index = this.items.findIndex(silla => silla.id === this.formData.id);
    if (index !== -1) {
      this.items[index] = { ...this.formData };
      this.clearForm();
    }
  }

  // Eliminar silla
  remove(id: number) {
    this.items = this.items.filter(item => item.id !== id);
  }

  // Limpiar formulario
  clearForm() {
    this.formData = {
      id: null,
      color: '',
      material: '',
      precio: null,
      imagen: ''
    };
  }
}
